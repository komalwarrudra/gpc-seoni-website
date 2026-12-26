<?php
/**
 * GPC Seoni Admin Panel — Live Notice Board & Event Board Manager
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

$username = gpc_require_auth();
$csrf = gpc_csrf_token();

$activeTab = ($_GET['tab'] ?? 'notices') === 'events' ? 'events' : 'notices';
$flashMsg = trim((string)($_GET['msg'] ?? ''));
$flashErr = trim((string)($_GET['err'] ?? ''));

$notices = [];
$events = [];
$legacyCount = 0;
$dbError = '';

try {
    $pdo = gpc_pdo();
    gpc_ensure_schema($pdo);

    $notices = $pdo->query('SELECT * FROM notices ORDER BY id DESC')->fetchAll();
    $events = $pdo->query('SELECT * FROM college_events ORDER BY id DESC')->fetchAll();

    if (gpc_table_exists($pdo, 'events')) {
        $legacyCount = (int)$pdo->query('SELECT COUNT(*) FROM `events`')->fetchColumn();
    }
} catch (Throwable $e) {
    $dbError = 'Database error: ensure admin/config.php has valid Hostinger MySQL credentials.';
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Panel — GPC Seoni</title>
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
          <div class="brand-title">GPC Seoni Admin Panel</div>
          <div class="brand-sub">Live Notice Board &amp; Event Board Management</div>
        </div>
      </a>
      <div class="topbar-actions">
        <span class="user-pill">Signed in: <?= gpc_e($username) ?></span>
        <a href="../index.html#notices" target="_blank" rel="noopener" class="btn btn-outline-light">View Live Site ↗</a>
        <a href="reg.php" class="btn btn-outline-light">Add User</a>
        <form method="post" action="logout.php" class="inline-form">
          <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />
          <button type="submit" class="btn btn-outline-light">Logout</button>
        </form>
      </div>
    </div>
  </header>

  <main class="container">
    <?php if ($dbError !== ''): ?>
      <div class="alert alert-err" role="alert"><?= gpc_e($dbError) ?></div>
    <?php endif; ?>

    <?php if ($flashMsg !== ''): ?>
      <div class="alert alert-ok" role="status"><?= gpc_e($flashMsg) ?></div>
    <?php endif; ?>

    <?php if ($flashErr !== ''): ?>
      <div class="alert alert-err" role="alert"><?= gpc_e($flashErr) ?></div>
    <?php endif; ?>

    <section class="stats-row" aria-label="Board counts">
      <div class="stat-card">
        <div class="stat-num"><?= count($notices) ?></div>
        <div class="stat-label">Live Notice Board Entries</div>
      </div>
      <div class="stat-card">
        <div class="stat-num"><?= count($events) ?></div>
        <div class="stat-label">Live Event Board Entries</div>
      </div>
      <?php if ($legacyCount > 0): ?>
        <div class="stat-card">
          <div class="stat-num"><?= $legacyCount ?></div>
          <div class="stat-label">Legacy <code>events</code> Rows Found</div>
        </div>
      <?php endif; ?>
    </section>

    <?php if ($legacyCount > 0): ?>
      <div class="legacy-banner">
        <div>
          <strong>Found <?= $legacyCount ?> row(s) in the legacy <code>events</code> table.</strong>
          <div class="muted">You can safely copy old notices and events into the new tables without duplicates. The original table is never deleted.</div>
        </div>
        <form method="post" action="import_legacy.php" class="inline-form">
          <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />
          <button type="submit" class="btn btn-outline">Import Legacy Rows</button>
        </form>
      </div>
    <?php endif; ?>

    <nav class="tabs" aria-label="Admin sections">
      <a href="adpanel.php?tab=notices" class="tab-btn <?= $activeTab === 'notices' ? 'active' : '' ?>">
        Notice Board <span class="tab-count"><?= count($notices) ?></span>
      </a>
      <a href="adpanel.php?tab=events" class="tab-btn <?= $activeTab === 'events' ? 'active' : '' ?>">
        Event Board <span class="tab-count"><?= count($events) ?></span>
      </a>
    </nav>

    <?php if ($activeTab === 'notices'): ?>
      <section class="panel-grid">
        <div class="card">
          <div class="eyebrow">Publish Notice</div>
          <h2>Upload New Notice</h2>
          <p class="muted" style="margin: 0 0 18px;">Appears immediately in the homepage highlights and Notice Board section.</p>

          <form method="post" action="upload.php" enctype="multipart/form-data">
            <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />

            <div class="field">
              <label for="notice-title">Notice Title *</label>
              <input type="text" id="notice-title" name="title" maxlength="255" placeholder="e.g., Diploma Exam Form Schedule (Dec 2026)" required />
            </div>

            <div class="field-row">
              <div class="field">
                <label for="notice-category">Category</label>
                <select id="notice-category" name="category">
                  <option>Admissions</option>
                  <option>Academics</option>
                  <option>Examinations</option>
                  <option>Placements</option>
                  <option>Campus Life</option>
                  <option>Scholarship</option>
                  <option>Tender</option>
                  <option selected>General</option>
                </select>
              </div>
              <div class="field">
                <label for="notice-date">Display Date</label>
                <input type="text" id="notice-date" name="notice_date" maxlength="60" value="<?= gpc_e(date('M Y')) ?>" placeholder="e.g., Dec 2026" />
              </div>
            </div>

            <div class="field">
              <label for="notice-summary">Summary / Details</label>
              <textarea id="notice-summary" name="summary" maxlength="2000" placeholder="Short description shown on the notice card..."></textarea>
            </div>

            <div class="field">
              <label for="notice-file">Attachment (PDF, Image, DOC, XLS — optional)</label>
              <input type="file" id="notice-file" name="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx" />
              <div class="helper-text">Max 10 MB. Stored safely inside <code>admin/uploads/notices/</code>.</div>
            </div>

            <div class="field" style="margin-bottom: 18px;">
              <label for="notice-url">Or External Link URL (optional)</label>
              <input type="url" id="notice-url" name="external_url" maxlength="500" placeholder="https://www.rgpvdiploma.in/..." />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%;">Publish Notice</button>
          </form>
        </div>

        <div class="card">
          <div class="eyebrow">Live Entries</div>
          <h2>Published Notices (<?= count($notices) ?>)</h2>
          <p class="muted" style="margin: 0 0 18px;">Newest notices appear first on gpcseoni.in.</p>

          <?php if (empty($notices)): ?>
            <div class="empty-state">
              No live notices in the database yet. Publish one using the form on the left.<br />
              <span class="muted">Until a live notice is added, visitors see the default institutional notices from <code>data.js</code>.</span>
            </div>
          <?php else: ?>
            <div class="item-list">
              <?php foreach ($notices as $n): ?>
                <?php
                  $fileUrl = !empty($n['file_path']) ? '../' . ltrim(str_replace('\\', '/', (string)$n['file_path']), '/') : '';
                  $extUrl = gpc_sanitize_url($n['external_url'] ?? null);
                ?>
                <article class="item-row">
                  <div style="min-width: 0;">
                    <div class="item-meta">
                      <span class="badge"><?= gpc_e((string)$n['category']) ?></span>
                      <span style="color: var(--line-strong);">|</span>
                      <span class="item-date"><?= gpc_e((string)$n['notice_date']) ?></span>
                    </div>
                    <h3 class="item-title"><?= gpc_e((string)$n['title']) ?></h3>
                    <?php if (!empty($n['summary'])): ?>
                      <p class="item-summary"><?= gpc_e((string)$n['summary']) ?></p>
                    <?php endif; ?>
                    <div class="item-links">
                      <?php if ($fileUrl !== ''): ?>
                        <a href="<?= gpc_e($fileUrl) ?>" target="_blank" rel="noopener">View Attachment (<?= gpc_e(strtoupper((string)$n['file_type'])) ?>) ↗</a>
                      <?php endif; ?>
                      <?php if ($extUrl !== null): ?>
                        <a href="<?= gpc_e($extUrl) ?>" target="_blank" rel="noopener">External Link ↗</a>
                      <?php endif; ?>
                      <span class="muted">Added <?= gpc_e(substr((string)$n['created_at'], 0, 10)) ?></span>
                    </div>
                  </div>
                  <form method="post" action="delete_notice.php" class="inline-form" onsubmit="return confirm('Delete this notice permanently? Any attached file will also be removed.');">
                    <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />
                    <input type="hidden" name="id" value="<?= (int)$n['id'] ?>" />
                    <button type="submit" class="btn btn-danger">Delete</button>
                  </form>
                </article>
              <?php endforeach; ?>
            </div>
          <?php endif; ?>
        </div>
      </section>
    <?php else: ?>
      <section class="panel-grid">
        <div class="card">
          <div class="eyebrow">Publish Event</div>
          <h2>Add New Event</h2>
          <p class="muted" style="margin: 0 0 18px;">Appears immediately in the Event Board section on the homepage.</p>

          <form method="post" action="add_event.php" enctype="multipart/form-data">
            <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />

            <div class="field">
              <label for="event-title">Event Title *</label>
              <input type="text" id="event-title" name="title" maxlength="255" placeholder="e.g., Republic Day Celebration 2027" required />
            </div>

            <div class="field-row">
              <div class="field">
                <label for="event-category">Category</label>
                <select id="event-category" name="category">
                  <option>Annual Event</option>
                  <option>Celebration</option>
                  <option>Sports</option>
                  <option>Technical</option>
                  <option>Cultural</option>
                  <option>Workshop</option>
                  <option>Placement Drive</option>
                  <option selected>General</option>
                </select>
              </div>
              <div class="field">
                <label for="event-date">Event Date / Schedule</label>
                <input type="text" id="event-date" name="event_date" maxlength="80" value="<?= gpc_e(date('d M Y')) ?>" placeholder="e.g., 26 Jan 2027" />
              </div>
            </div>

            <div class="field">
              <label for="event-summary">Description / Details</label>
              <textarea id="event-summary" name="summary" maxlength="2000" placeholder="Short description, venue, or coordinators..."></textarea>
            </div>

            <div class="field">
              <label for="event-file">Poster / Photo / Brochure (optional)</label>
              <input type="file" id="event-file" name="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx" />
              <div class="helper-text">Max 10 MB. Stored safely inside <code>admin/uploads/events/</code>.</div>
            </div>

            <div class="field" style="margin-bottom: 18px;">
              <label for="event-url">Or External Link URL (optional)</label>
              <input type="url" id="event-url" name="external_url" maxlength="500" placeholder="https://..." />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%;">Publish Event</button>
          </form>
        </div>

        <div class="card">
          <div class="eyebrow">Live Entries</div>
          <h2>Published Events (<?= count($events) ?>)</h2>
          <p class="muted" style="margin: 0 0 18px;">Newest events appear first on gpcseoni.in.</p>

          <?php if (empty($events)): ?>
            <div class="empty-state">
              No live events in the database yet. Add one using the form on the left.<br />
              <span class="muted">Until a live event is added, visitors see the default campus events from <code>data.js</code>.</span>
            </div>
          <?php else: ?>
            <div class="item-list">
              <?php foreach ($events as $ev): ?>
                <?php
                  $fileUrl = !empty($ev['file_path']) ? '../' . ltrim(str_replace('\\', '/', (string)$ev['file_path']), '/') : '';
                  $extUrl = gpc_sanitize_url($ev['external_url'] ?? null);
                ?>
                <article class="item-row">
                  <div style="min-width: 0;">
                    <div class="item-meta">
                      <span class="badge"><?= gpc_e((string)$ev['category']) ?></span>
                      <span style="color: var(--line-strong);">|</span>
                      <span class="item-date"><?= gpc_e((string)$ev['event_date']) ?></span>
                    </div>
                    <h3 class="item-title"><?= gpc_e((string)$ev['title']) ?></h3>
                    <?php if (!empty($ev['summary'])): ?>
                      <p class="item-summary"><?= gpc_e((string)$ev['summary']) ?></p>
                    <?php endif; ?>
                    <div class="item-links">
                      <?php if ($fileUrl !== ''): ?>
                        <a href="<?= gpc_e($fileUrl) ?>" target="_blank" rel="noopener">View Attachment (<?= gpc_e(strtoupper((string)$ev['file_type'])) ?>) ↗</a>
                      <?php endif; ?>
                      <?php if ($extUrl !== null): ?>
                        <a href="<?= gpc_e($extUrl) ?>" target="_blank" rel="noopener">External Link ↗</a>
                      <?php endif; ?>
                      <span class="muted">Added <?= gpc_e(substr((string)$ev['created_at'], 0, 10)) ?></span>
                    </div>
                  </div>
                  <form method="post" action="delete_event.php" class="inline-form" onsubmit="return confirm('Delete this event permanently? Any attached file will also be removed.');">
                    <input type="hidden" name="csrf_token" value="<?= gpc_e($csrf) ?>" />
                    <input type="hidden" name="id" value="<?= (int)$ev['id'] ?>" />
                    <button type="submit" class="btn btn-danger">Delete</button>
                  </form>
                </article>
              <?php endforeach; ?>
            </div>
          <?php endif; ?>
        </div>
      </section>
    <?php endif; ?>
  </main>
</body>
</html>
