<?php
/**
 * Handles creating a new Notice Board entry (auth + CSRF + safe upload).
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

$username = gpc_require_auth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'POST method required.'], 405);
    }
    gpc_redirect_panel('notices', 'error', 'Invalid request method.');
}

gpc_verify_csrf();

$title = trim((string)($_POST['title'] ?? $_POST['message'] ?? ''));
$category = trim((string)($_POST['category'] ?? 'General'));
$noticeDate = trim((string)($_POST['notice_date'] ?? ''));
$summary = trim((string)($_POST['summary'] ?? ''));
$externalUrlRaw = trim((string)($_POST['external_url'] ?? ''));

if ($title === '') {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Please enter a notice title.'], 400);
    }
    gpc_redirect_panel('notices', 'error', 'Please enter a notice title.');
}

$allowedCategories = [
    'Admissions',
    'Academics',
    'Examinations',
    'Placements',
    'Campus Life',
    'Tender',
    'Scholarship',
    'General',
];
if (!in_array($category, $allowedCategories, true)) {
    $category = 'General';
}

if ($noticeDate === '') {
    $noticeDate = date('M Y');
}

$title = mb_substr($title, 0, 255);
$noticeDate = mb_substr($noticeDate, 0, 60);
$summary = mb_substr($summary, 0, 2000);

$externalUrl = null;
if ($externalUrlRaw !== '') {
    $externalUrl = gpc_sanitize_url($externalUrlRaw);
    if ($externalUrl === null) {
        if (gpc_wants_json()) {
            gpc_json_response(['ok' => false, 'error' => 'Invalid external link URL.'], 400);
        }
        gpc_redirect_panel('notices', 'error', 'Invalid external link URL. Use https:// or a relative path.');
    }
}

try {
    $upload = gpc_handle_upload('file', 'notices');
    $filePath = $upload['path'] ?? null;
    $fileType = $upload['type'] ?? ($externalUrl !== null ? 'link' : 'none');

    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    $stmt = $pdo->prepare(
        'INSERT INTO notices (category, notice_date, title, summary, file_path, file_type, external_url, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $category,
        $noticeDate,
        $title,
        $summary,
        $filePath,
        $fileType,
        $externalUrl,
        $username,
    ]);

    if (gpc_wants_json()) {
        gpc_json_response([
            'ok' => true,
            'id' => (int)$pdo->lastInsertId(),
            'message' => 'Notice published successfully.',
        ]);
    }
    gpc_redirect_panel('notices', 'ok', 'Notice published to the live Notice Board.');
} catch (RuntimeException $e) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => $e->getMessage()], 400);
    }
    gpc_redirect_panel('notices', 'error', $e->getMessage());
} catch (Throwable $e) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Could not save notice due to a database error.'], 500);
    }
    gpc_redirect_panel('notices', 'error', 'Could not save notice. Please check database configuration.');
}
