<?php
/**
 * Admin Login Page — Government Polytechnic College, Seoni
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

gpc_start_session();

if (gpc_current_user() !== null) {
    header('Location: adpanel.php');
    exit;
}

$error = trim((string)($_GET['err'] ?? ''));
$notice = trim((string)($_GET['msg'] ?? ''));
$configured = gpc_is_configured();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    gpc_verify_csrf();

    if (!$configured) {
        $error = 'Database is not configured yet. Copy admin/config.example.php to admin/config.php on Hostinger.';
    } else {
        $username = trim((string)($_POST['username'] ?? ''));
        $password = (string)($_POST['password'] ?? '');

        if ($username === '' || $password === '') {
            $error = 'Please enter both username and password.';
        } else {
            try {
                $pdo = gpc_pdo();
                gpc_ensure_schema($pdo);

                $stmt = $pdo->prepare('SELECT id, username, password FROM `user` WHERE username = ? LIMIT 1');
                $stmt->execute([$username]);
                $user = $stmt->fetch();

                if ($user && password_verify($password, (string)$user['password'])) {
                    session_regenerate_id(true);
                    $_SESSION['user'] = [
                        'id' => (int)$user['id'],
                        'username' => (string)$user['username'],
                    ];
                    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
                    header('Location: adpanel.php');
                    exit;
                }

                $error = 'Invalid username or password.';
            } catch (Throwable $e) {
                $error = 'Unable to connect to the database. Please check admin/config.php.';
            }
        }
    }
}

$csrf = gpc_csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Login — GPC Seoni</title>
  <link rel="icon" type="image/png" href="../assets/opt/crest.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="admin.css" />
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="../index.html" class="brand">
        <img src="../assets/opt/crest-light.png" alt="GPC Seoni Crest" />
        <div>
          <div class="brand-title">GPC Seoni Admin</div>
          <div class="brand-sub">Notice &amp; Event Board Portal</div>
        </div>
      </a>
      <div class="topbar-actions">
        <a href="../index.html" class="btn btn-outline-light">← Back to Website</a>
      </div>
    </div>
  </header>

  <main class="login-shell">
    <section class="login-card">
      <div class="eyebrow">Authorized Staff Only</div>
      <h1>Administrator Login</h1>
      <p class="muted" style="margin: 0 0 22px;">
        Sign in to publish or delete live Notice Board circulars and Event Board announcements on gpcseoni.in.
      </p>

      <?php if (!$configured): ?>
        <div class="alert alert-warn">
          <strong>Setup Required:</strong> Copy <code>admin/config.example.php</code> to <code>admin/config.php</code> and add your Hostinger MySQL credentials.
        </div>
      <?php endif; ?>

      <?php if ($error !== ''): ?>
        <div class="alert alert-err" role="alert"><?= gpc_e($error) ?></div>
      <?php endif; ?>

      <?php if ($notice !== ''): ?>
        <div class="alert alert-ok" role="status"><?= gpc_e($notice) ?></div>
      <?php endif; ?>

      <form method="post" action="hom.php" autocomplete="off">
        <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />

        <div class="field">
          <label for="username">Username</label>
          <input type="text" id="username" name="username" required autofocus />
        </div>

        <div class="field" style="margin-bottom: 20px;">
          <label for="password">Password</label>
          <input type="password" id="password" name="password" required />
        </div>

        <button type="submit" class="btn btn-dark" style="width: 100%;">Sign In to Admin Panel</button>
      </form>
    </section>
  </main>
</body>
</html>
