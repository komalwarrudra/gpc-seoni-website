<?php
/**
 * Non-destructive one-click importer that copies rows from the legacy `events`
 * table into `notices` (and `event_description` rows into `college_events`).
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

$username = gpc_require_auth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    gpc_redirect_panel('notices', 'error', 'Invalid request method.');
}

gpc_verify_csrf();

try {
    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    if (!gpc_table_exists($pdo, 'events')) {
        gpc_redirect_panel('notices', 'error', 'Legacy `events` table was not found.');
    }

    $rows = $pdo->query('SELECT * FROM `events`')->fetchAll();
    $importedNotices = 0;
    $importedEvents = 0;

    $checkNotice = $pdo->prepare('SELECT COUNT(*) FROM notices WHERE title = ? AND COALESCE(file_path, "") = ?');
    $insertNotice = $pdo->prepare(
        'INSERT INTO notices (category, notice_date, title, summary, file_path, file_type, external_url, created_by)
         VALUES (?, ?, ?, ?, ?, ?, NULL, ?)'
    );

    $checkEvent = $pdo->prepare('SELECT COUNT(*) FROM college_events WHERE title = ?');
    $insertEvent = $pdo->prepare(
        'INSERT INTO college_events (category, event_date, title, summary, file_path, file_type, external_url, created_by)
         VALUES (?, ?, ?, ?, NULL, "none", NULL, ?)'
    );

    foreach ($rows as $row) {
        $msg = trim((string)($row['message'] ?? ''));
        $rawPath = trim((string)($row['file_path'] ?? ''));
        $eventDesc = trim((string)($row['event_description'] ?? ''));

        if ($msg !== '' || $rawPath !== '') {
            $normalizedPath = $rawPath !== '' ? ltrim(str_replace('\\', '/', $rawPath), '/') : '';
            $title = $msg !== '' ? mb_substr($msg, 0, 255) : basename($normalizedPath);
            $ext = strtolower(pathinfo($normalizedPath, PATHINFO_EXTENSION));
            $fileType = $normalizedPath !== '' ? gpc_detect_file_type($ext) : 'none';

            $checkNotice->execute([$title, $normalizedPath]);
            if ((int)$checkNotice->fetchColumn() === 0) {
                $insertNotice->execute([
                    'General',
                    'Legacy Notice',
                    $title,
                    '',
                    $normalizedPath !== '' ? $normalizedPath : null,
                    $fileType,
                    $username,
                ]);
                $importedNotices++;
            }
        }

        if ($eventDesc !== '') {
            $evTitle = mb_substr($eventDesc, 0, 255);
            $checkEvent->execute([$evTitle]);
            if ((int)$checkEvent->fetchColumn() === 0) {
                $insertEvent->execute([
                    'General',
                    'Legacy Event',
                    $evTitle,
                    '',
                    $username,
                ]);
                $importedEvents++;
            }
        }
    }

    $msg = sprintf(
        'Legacy import complete: %d notice(s) and %d event(s) added.',
        $importedNotices,
        $importedEvents
    );
    gpc_redirect_panel('notices', 'ok', $msg);
} catch (Throwable $e) {
    gpc_redirect_panel('notices', 'error', 'Failed to import legacy rows. Please check the database schema.');
}
