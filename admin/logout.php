<?php
/**
 * Logs out the current admin user securely.
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

gpc_start_session();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    gpc_verify_csrf();
}

$_SESSION = [];
if (ini_get('session.use_cookies')) {
    $params = session_get_cookie_params();
    setcookie(
        session_name(),
        '',
        time() - 42000,
        $params['path'],
        $params['domain'],
        (bool)$params['secure'],
        (bool)$params['httponly']
    );
}
session_destroy();

header('Location: hom.php?msg=' . urlencode('You have been logged out.'));
exit;
