<?php
/**
 * Creates a new admin user (protected by session auth + CSRF + password_hash).
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

gpc_require_auth();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: reg.php');
    exit;
}

gpc_verify_csrf();

$username = trim((string)($_POST['username'] ?? ''));
$password = (string)($_POST['password'] ?? '');

if ($username === '' || mb_strlen($username) < 3 || mb_strlen($username) > 100) {
    header('Location: reg.php?err=' . urlencode('Username must be between 3 and 100 characters.'));
    exit;
}

if (mb_strlen($password) < 8) {
    header('Location: reg.php?err=' . urlencode('Password must be at least 8 characters long.'));
    exit;
}

try {
    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    $exists = $pdo->prepare('SELECT COUNT(*) FROM `user` WHERE username = ?');
    $exists->execute([$username]);
    if ((int)$exists->fetchColumn() > 0) {
        header('Location: reg.php?err=' . urlencode('That username already exists.'));
        exit;
    }

    $hashed = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare('INSERT INTO `user` (username, password) VALUES (?, ?)');
    $stmt->execute([$username, $hashed]);

    header('Location: reg.php?msg=' . urlencode('Admin user "' . $username . '" created successfully.'));
    exit;
} catch (Throwable $e) {
    header('Location: reg.php?err=' . urlencode('Could not create user. Please check database configuration.'));
    exit;
}
