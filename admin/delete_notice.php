<?php
/**
 * Deletes a Notice Board entry and safely removes its uploaded file if present.
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

gpc_require_auth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'POST method required.'], 405);
    }
    gpc_redirect_panel('notices', 'error', 'Invalid request method.');
}

gpc_verify_csrf();

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
if (!$id || $id <= 0) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Invalid notice ID.'], 400);
    }
    gpc_redirect_panel('notices', 'error', 'Invalid notice ID.');
}

try {
    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    $find = $pdo->prepare('SELECT file_path FROM notices WHERE id = ?');
    $find->execute([$id]);
    $row = $find->fetch();

    if (!$row) {
        if (gpc_wants_json()) {
            gpc_json_response(['ok' => false, 'error' => 'Notice not found.'], 404);
        }
        gpc_redirect_panel('notices', 'error', 'Notice was already deleted or not found.');
    }

    $del = $pdo->prepare('DELETE FROM notices WHERE id = ?');
    $del->execute([$id]);

    if (!empty($row['file_path'])) {
        gpc_safe_delete_file((string)$row['file_path']);
    }

    if (gpc_wants_json()) {
        gpc_json_response(['ok' => true, 'message' => 'Notice deleted successfully.']);
    }
    gpc_redirect_panel('notices', 'ok', 'Notice deleted.');
} catch (Throwable $e) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Could not delete notice.'], 500);
    }
    gpc_redirect_panel('notices', 'error', 'Could not delete notice. Please try again.');
}
