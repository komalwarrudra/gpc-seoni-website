<?php
/**
 * Handles creating a new Event Board entry (auth + CSRF + safe upload).
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

$username = gpc_require_auth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'POST method required.'], 405);
    }
    gpc_redirect_panel('events', 'error', 'Invalid request method.');
}

gpc_verify_csrf();

$title = trim((string)($_POST['title'] ?? $_POST['newEvent'] ?? ''));
$category = trim((string)($_POST['category'] ?? 'General'));
$eventDate = trim((string)($_POST['event_date'] ?? ''));
$summary = trim((string)($_POST['summary'] ?? ''));
$externalUrlRaw = trim((string)($_POST['external_url'] ?? ''));

if ($title === '') {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Please enter an event title.'], 400);
    }
    gpc_redirect_panel('events', 'error', 'Please enter an event title.');
}

$allowedCategories = [
    'Annual Event',
    'Celebration',
    'Sports',
    'Technical',
    'Cultural',
    'Workshop',
    'Placement Drive',
    'General',
];
if (!in_array($category, $allowedCategories, true)) {
    $category = 'General';
}

if ($eventDate === '') {
    $eventDate = date('d M Y');
}

$title = mb_substr($title, 0, 255);
$eventDate = mb_substr($eventDate, 0, 80);
$summary = mb_substr($summary, 0, 2000);

$externalUrl = null;
if ($externalUrlRaw !== '') {
    $externalUrl = gpc_sanitize_url($externalUrlRaw);
    if ($externalUrl === null) {
        if (gpc_wants_json()) {
            gpc_json_response(['ok' => false, 'error' => 'Invalid external link URL.'], 400);
        }
        gpc_redirect_panel('events', 'error', 'Invalid external link URL. Use https:// or a relative path.');
    }
}

try {
    $upload = gpc_handle_upload('file', 'events');
    $filePath = $upload['path'] ?? null;
    $fileType = $upload['type'] ?? ($externalUrl !== null ? 'link' : 'none');

    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    $stmt = $pdo->prepare(
        'INSERT INTO college_events (category, event_date, title, summary, file_path, file_type, external_url, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $category,
        $eventDate,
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
            'message' => 'Event published successfully.',
        ]);
    }
    gpc_redirect_panel('events', 'ok', 'Event published to the live Event Board.');
} catch (RuntimeException $e) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => $e->getMessage()], 400);
    }
    gpc_redirect_panel('events', 'error', $e->getMessage());
} catch (Throwable $e) {
    if (gpc_wants_json()) {
        gpc_json_response(['ok' => false, 'error' => 'Could not save event due to a database error.'], 500);
    }
    gpc_redirect_panel('events', 'error', 'Could not save event. Please check database configuration.');
}
