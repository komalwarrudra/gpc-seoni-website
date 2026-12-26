<?php
/**
 * Shared database, session, CSRF, and file-upload helpers for GPC Seoni Admin.
 */

declare(strict_types=1);

function gpc_config(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $defaults = [
        'db_host' => getenv('DB_HOST') ?: 'localhost',
        'db_name' => getenv('DB_NAME') ?: '',
        'db_user' => getenv('DB_USER') ?: '',
        'db_pass' => getenv('DB_PASS') ?: '',
        'upload_max_bytes' => 10 * 1024 * 1024,
        'allowed_extensions' => ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'doc', 'docx', 'xls', 'xlsx'],
    ];

    $localConfigPath = __DIR__ . '/config.php';
    if (is_file($localConfigPath)) {
        $loaded = require $localConfigPath;
        if (is_array($loaded)) {
            $config = array_merge($defaults, $loaded);
            return $config;
        }
    }

    $config = $defaults;
    return $config;
}

function gpc_is_configured(): bool
{
    $cfg = gpc_config();
    return $cfg['db_name'] !== '' && $cfg['db_user'] !== ''
        && $cfg['db_name'] !== 'YOUR_DATABASE_NAME'
        && $cfg['db_user'] !== 'YOUR_DATABASE_USERNAME';
}

function gpc_pdo(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $cfg = gpc_config();
    if (!gpc_is_configured()) {
        throw new RuntimeException('Database is not configured. Copy admin/config.example.php to admin/config.php and add your Hostinger MySQL credentials.');
    }

    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=utf8mb4',
        $cfg['db_host'],
        $cfg['db_name']
    );

    $pdo = new PDO($dsn, $cfg['db_user'], $cfg['db_pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    return $pdo;
}

function gpc_ensure_schema(PDO $pdo): void
{
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `user` (
            `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
            `username` VARCHAR(100) NOT NULL,
            `password` VARCHAR(255) NOT NULL,
            PRIMARY KEY (`id`),
            UNIQUE KEY `uq_user_username` (`username`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `notices` (
            `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
            `category` VARCHAR(60) NOT NULL DEFAULT 'General',
            `notice_date` VARCHAR(60) NOT NULL DEFAULT '',
            `title` VARCHAR(255) NOT NULL,
            `summary` TEXT NULL,
            `file_path` VARCHAR(500) NULL,
            `file_type` VARCHAR(20) NOT NULL DEFAULT 'none',
            `external_url` VARCHAR(500) NULL,
            `created_by` VARCHAR(100) NULL,
            `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`),
            KEY `idx_notices_created_at` (`created_at`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `college_events` (
            `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
            `category` VARCHAR(60) NOT NULL DEFAULT 'General',
            `event_date` VARCHAR(80) NOT NULL DEFAULT '',
            `title` VARCHAR(255) NOT NULL,
            `summary` TEXT NULL,
            `file_path` VARCHAR(500) NULL,
            `file_type` VARCHAR(20) NOT NULL DEFAULT 'none',
            `external_url` VARCHAR(500) NULL,
            `created_by` VARCHAR(100) NULL,
            `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`),
            KEY `idx_college_events_created_at` (`created_at`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");
}

function gpc_start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['SERVER_PORT'] ?? null) == 443);

    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'domain' => '',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    session_start();
}

function gpc_current_user(): ?string
{
    gpc_start_session();
    if (!empty($_SESSION['user']['username']) && is_string($_SESSION['user']['username'])) {
        return $_SESSION['user']['username'];
    }
    return null;
}

function gpc_wants_json(): bool
{
    $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
    return strpos($accept, 'application/json') !== false;
}

function gpc_json_response(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function gpc_require_auth(): string
{
    $user = gpc_current_user();
    if ($user !== null) {
        return $user;
    }

    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Authentication required.'], 401);
    }

    header('Location: hom.php?err=' . urlencode('Please log in to continue.'));
    exit;
}

function gpc_csrf_token(): string
{
    gpc_start_session();
    if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function gpc_verify_csrf(): void
{
    gpc_start_session();
    $submitted = $_POST['csrf_token'] ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    $expected = $_SESSION['csrf_token'] ?? '';
    if (!is_string($submitted) || !is_string($expected) || $expected === '' || !hash_equals($expected, $submitted)) {
        if (gpc_wants_json()) {
            gpc_json_response(['ok' => false, 'error' => 'Invalid security token. Please refresh and try again.'], 403);
        }
        gpc_redirect_panel('notices', 'error', 'Security token expired. Please try again.');
    }
}

function gpc_redirect_panel(string $tab, string $type, string $message): void
{
    $tab = in_array($tab, ['notices', 'events'], true) ? $tab : 'notices';
    $param = $type === 'error' ? 'err' : 'msg';
    header('Location: adpanel.php?tab=' . urlencode($tab) . '&' . $param . '=' . urlencode($message));
    exit;
}

function gpc_e(?string $value): string
{
    return htmlspecialchars((string)$value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function gpc_sanitize_url(?string $url): ?string
{
    $url = trim((string)$url);
    if ($url === '') {
        return null;
    }

    // Block protocol-relative or dangerous schemes
    if (preg_match('/^\s*(javascript|data|vbscript):/i', $url)) {
        return null;
    }
    if (preg_match('#^https?://#i', $url)) {
        return filter_var($url, FILTER_VALIDATE_URL) ? $url : null;
    }
    if (str_starts_with($url, '/')) {
        return str_starts_with($url, '//') ? null : $url;
    }
    // Allow safe relative paths (e.g. assets/docs/file.pdf)
    if (preg_match('#^[a-zA-Z0-9._/\-%]+$#', $url) && !str_contains($url, '..')) {
        return $url;
    }

    return null;
}

function gpc_detect_file_type(string $ext): string
{
    $ext = strtolower($ext);
    if ($ext === 'pdf') {
        return 'pdf';
    }
    if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true)) {
        return 'image';
    }
    if ($ext !== '') {
        return 'file';
    }
    return 'none';
}

/**
 * Safely validates and moves an uploaded file into admin/uploads/<subdir>/.
 * Returns ['path' => 'admin/uploads/...', 'type' => 'pdf|image|file'] or null if no file uploaded.
 * Throws RuntimeException on validation/upload failure.
 */
function gpc_handle_upload(string $fieldName, string $subdir): ?array
{
    if (!isset($_FILES[$fieldName]) || !is_array($_FILES[$fieldName])) {
        return null;
    }

    $file = $_FILES[$fieldName];
    $errCode = (int)($file['error'] ?? UPLOAD_ERR_NO_FILE);

    if ($errCode === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    if ($errCode === UPLOAD_ERR_INI_SIZE || $errCode === UPLOAD_ERR_FORM_SIZE) {
        throw new RuntimeException('Uploaded file exceeds the maximum allowed size.');
    }
    if ($errCode !== UPLOAD_ERR_OK) {
        throw new RuntimeException('File upload failed (error code ' . $errCode . ').');
    }

    $cfg = gpc_config();
    $maxBytes = (int)$cfg['upload_max_bytes'];
    $allowed = array_map('strtolower', (array)$cfg['allowed_extensions']);

    $size = (int)($file['size'] ?? 0);
    if ($size <= 0 || $size > $maxBytes) {
        $mb = round($maxBytes / (1024 * 1024));
        throw new RuntimeException("File size must be between 1 byte and {$mb} MB.");
    }

    $originalName = basename((string)($file['name'] ?? ''));
    $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
    if ($ext === '' || !in_array($ext, $allowed, true)) {
        throw new RuntimeException('Unsupported file type. Allowed: ' . implode(', ', array_map('strtoupper', $allowed)) . '.');
    }

    $tmpPath = (string)($file['tmp_name'] ?? '');
    if ($tmpPath === '' || !is_uploaded_file($tmpPath)) {
        throw new RuntimeException('Invalid upload source.');
    }

    // Verify MIME type using finfo when available
    if (class_exists('finfo')) {
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = strtolower((string)$finfo->file($tmpPath));
        $mimeAllow = [
            'pdf' => ['application/pdf', 'application/x-pdf', 'application/octet-stream'],
            'jpg' => ['image/jpeg'],
            'jpeg' => ['image/jpeg'],
            'png' => ['image/png'],
            'webp' => ['image/webp'],
            'doc' => ['application/msword', 'application/octet-stream', 'application/vnd.ms-office'],
            'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/octet-stream'],
            'xls' => ['application/vnd.ms-excel', 'application/octet-stream', 'application/vnd.ms-office'],
            'xlsx' => ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip', 'application/octet-stream'],
        ];
        if (isset($mimeAllow[$ext]) && !in_array($mime, $mimeAllow[$ext], true)) {
            throw new RuntimeException('File content does not match its extension.');
        }
    }

    $cleanSubdir = preg_replace('/[^a-z0-9_-]/i', '', $subdir) ?: 'general';
    $targetDir = __DIR__ . '/uploads/' . $cleanSubdir;
    if (!is_dir($targetDir) && !mkdir($targetDir, 0755, true) && !is_dir($targetDir)) {
        throw new RuntimeException('Could not create upload directory on the server.');
    }

    $baseSlug = strtolower((string)pathinfo($originalName, PATHINFO_FILENAME));
    $baseSlug = preg_replace('/[^a-z0-9]+/', '-', $baseSlug);
    $baseSlug = trim((string)$baseSlug, '-');
    $baseSlug = $baseSlug !== '' ? substr($baseSlug, 0, 40) : 'document';

    $filename = date('Ymd') . '-' . $baseSlug . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
    $destPath = $targetDir . '/' . $filename;

    if (!move_uploaded_file($tmpPath, $destPath)) {
        throw new RuntimeException('Failed to save uploaded file on the server.');
    }

    @chmod($destPath, 0644);

    return [
        'path' => 'admin/uploads/' . $cleanSubdir . '/' . $filename,
        'type' => gpc_detect_file_type($ext),
    ];
}

/**
 * Safely deletes an uploaded file ONLY if it resides inside admin/uploads/.
 */
function gpc_safe_delete_file(?string $storedPath): void
{
    $storedPath = trim((string)$storedPath);
    if ($storedPath === '') {
        return;
    }

    // Normalize legacy paths like "/admin/uploads/file.pdf" or "admin/uploads/notices/file.pdf"
    $normalized = ltrim(str_replace('\\', '/', $storedPath), '/');
    if (!str_starts_with($normalized, 'admin/uploads/')) {
        return;
    }

    $relativeInsideUploads = substr($normalized, strlen('admin/uploads/'));
    if ($relativeInsideUploads === '' || str_contains($relativeInsideUploads, '..')) {
        return;
    }

    $uploadsRoot = realpath(__DIR__ . '/uploads');
    if ($uploadsRoot === false) {
        return;
    }

    $candidate = realpath($uploadsRoot . DIRECTORY_SEPARATOR . $relativeInsideUploads);
    if ($candidate === false || !is_file($candidate)) {
        return;
    }

    $rootWithSep = rtrim($uploadsRoot, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;
    if (str_starts_with($candidate, $rootWithSep)) {
        @unlink($candidate);
    }
}

function gpc_table_exists(PDO $pdo, string $tableName): bool
{
    $stmt = $pdo->prepare(
        'SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = ?'
    );
    $stmt->execute([$tableName]);
    return (int)$stmt->fetchColumn() > 0;
}
