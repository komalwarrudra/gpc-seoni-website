<?php
/**
 * Copy this file to admin/config.php on your Hostinger server and fill in
 * your MySQL credentials from Hostinger hPanel -> Databases.
 *
 * IMPORTANT: Never commit admin/config.php to Git. It is listed in .gitignore.
 */
return [
    'db_host' => 'localhost',
    'db_name' => 'YOUR_DATABASE_NAME',
    'db_user' => 'YOUR_DATABASE_USERNAME',
    'db_pass' => 'YOUR_DATABASE_PASSWORD',

    // Max upload size per notice/event attachment (10 MB)
    'upload_max_bytes' => 10 * 1024 * 1024,

    // Permitted file extensions for uploaded documents and images
    'allowed_extensions' => ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'doc', 'docx', 'xls', 'xlsx'],
];
