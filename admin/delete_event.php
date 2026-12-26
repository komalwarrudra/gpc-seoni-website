<?php
/**
 * Deletes an Event Board entry and safely removes its uploaded file if present.
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

gpc_require_auth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'POST method required.'], 405);
    }
    gpc_redirect_panel('events', 'error', 'Invalid request method.');
}

gpc_verify_csrf();

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
if (!$id || $id <= 0) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Invalid event ID.'], 400);
    }
    gpc_redirect_panel('events', 'error', 'Invalid event ID.');
}

try {
    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    $find = $pdo->prepare('SELECT file_path FROM college_events WHERE id = ?');
    $find->execute([$id]);
    $row = $find->fetch();

    if (!$row) {
        if (gpc_wants_json()) {
            gpc_json_response(['ok' => false, 'error' => 'Event not found.'], 404);
        }
        gpc_redirect_panel('events', 'error', 'Event was already deleted or not found.');
    }

    $del = $pdo->prepare('DELETE FROM college_events WHERE id = ?');
    $del->execute([$id]);

    if (!empty($row['file_path'])) {
        gpc_safe_delete_file((string)$row['file_path']);
    }

    if (gpc_wants_json()) {
        gpc_json_response(['ok' => true, 'message' => 'Event deleted successfully.']);
    }
    gpc_redirect_panel('events', 'ok', 'Event deleted.');
} catch (Throwable $e) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Could not delete event.'], 500);
    }
    gpc_redirect_panel('events', 'error', 'Could not delete event. Please try again.');
}
