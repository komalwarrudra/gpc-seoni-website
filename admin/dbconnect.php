<?php
/**
 * Backward-compatible database connection wrapper.
 * Does not expose connection details to unauthenticated visitors.
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

gpc_require_auth();

try {
    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);
    echo 'Database connection OK.';
} catch (Throwable $e) {
    http_response_code(500);
    echo 'Database connection failed. Check admin/config.php.';
}
