<?php
/**
 * Add Admin User Page — protected by session auth + CSRF.
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

$currentUser = gpc_require_auth();
$csrf = gpc_csrf_token();
$msg = trim((string)($_GET['msg'] ?? ''));
$err = trim((string)($_GET['err'] ?? ''));
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Add Admin User — GPC Seoni</title>
  <link rel="icon" type="image/png" href="../assets/opt/crest.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="admin.css" />
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="adpanel.php" class="brand">
        <img src="../assets/opt/crest-light.png" alt="GPC Seoni Crest" />
        <div>
          <div class="brand-title">GPC Seoni Admin</div>
          <div class="brand-sub">User Management</div>
        </div>
      </a>
      <div class="topbar-actions">
        <span class="user-pill">Signed in: <?= gpc_e($currentUser) ?></span>
        <a href="adpanel.php" class="btn btn-outline-light">← Back to Dashboard</a>
      </div>
    </div>
  </header>

  <main class="login-shell">
    <section class="login-card">
      <div class="eyebrow">Account Administration</div>
      <h1>Add Admin User</h1>
      <p class="muted" style="margin: 0 0 22px;">
        Create a new staff account with access to upload and delete notices and events.
      </p>

      <?php if ($msg !== ''): ?>
        <div class="alert alert-ok" role="status"><?= gpc_e($msg) ?></div>
      <?php endif; ?>

      <?php if ($err !== ''): ?>
        <div class="alert alert-err" role="alert"><?= gpc_e($err) ?></div>
      <?php endif; ?>

      <form action="insert.php" method="post" autocomplete="off">
        <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />

        <div class="field">
          <label for="username">Username</label>
          <input type="text" id="username" name="username" minlength="3" maxlength="100" required />
        </div>

        <div class="field" style="margin-bottom: 20px;">
          <label for="password">Password (min 8 characters)</label>
          <input type="password" id="password" name="password" minlength="8" required />
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%;">Create User</button>
      </form>
    </section>
  </main>
</body>
</html>
