<?php
/**
 * Public JSON API returning live Notice Board entries for the frontend.
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

if (!gpc_is_configured()) {
    gpc_json_response([
        'ok' => false,
        'source' => 'unconfigured',
        'error' => 'Database is not configured.',
        'items' => [],
    ], 503);
}

try {
    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    $stmt = $pdo->query(
        'SELECT id, category, notice_date, title, summary, file_path, file_type, external_url, created_at
         FROM notices
         ORDER BY id DESC
         LIMIT 50'
    );
    $rows = $stmt->fetchAll();

    $items = [];
    foreach ($rows as $row) {
        $filePath = trim((string)($row['file_path'] ?? ''));
        $extUrl = gpc_sanitize_url($row['external_url'] ?? null);
        $fileType = (string)($row['file_type'] ?? 'none');

        $docUrl = '';
        $docType = 'none';
        $docLabel = '';

        if ($filePath !== '') {
            $docUrl = ltrim(str_replace('\\', '/', $filePath), '/');
            $docType = in_array($fileType, ['pdf', 'image', 'file'], true) ? $fileType : 'file';
            $docLabel = $docType === 'pdf'
                ? 'Open PDF Notice'
                : ($docType === 'image' ? 'View Notice Image' : 'Download Attachment');
        } elseif ($extUrl !== null) {
            $docUrl = $extUrl;
            $docType = 'link';
            $docLabel = 'Open Notice Link';
        }

        $items[] = [
            'id' => (int)$row['id'],
            'category' => (string)$row['category'],
            'date' => (string)$row['notice_date'],
            'title' => (string)$row['title'],
            'summary' => (string)($row['summary'] ?? ''),
            'docUrl' => $docUrl,
            'docLabel' => $docLabel,
            'type' => $docType,
            'externalUrl' => $extUrl,
            'createdAt' => (string)$row['created_at'],
        ];
    }

    gpc_json_response([
        'ok' => true,
        'source' => 'db',
        'items' => $items,
    ]);
} catch (Throwable $e) {
    gpc_json_response([
        'ok' => false,
        'source' => 'error',
        'error' => 'Unable to load notices right now.',
        'items' => [],
    ], 500);
}
