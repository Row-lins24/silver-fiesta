<?php
session_start();

// -----------------------------------------------
// Load environment variables from .env file
// -----------------------------------------------
// This keeps sensitive credentials OUT of source code.
// Make sure .env is in your .gitignore and never committed.
// -----------------------------------------------

function loadEnv($path) {
    if (!file_exists($path)) {
        die("❌ Configuration error: .env file not found at: $path");
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

    foreach ($lines as $line) {
        // Skip comment lines starting with #
        if (str_starts_with(trim($line), '#')) {
            continue;
        }

        // Only process lines that contain '='
        if (strpos($line, '=') !== false) {
            [$key, $value] = explode('=', $line, 2);
            $key   = trim($key);
            $value = trim($value);

            // Set into environment and $_ENV superglobal
            if (!empty($key)) {
                putenv("$key=$value");
                $_ENV[$key] = $value;
            }
        }
    }
}

// Load the .env file — adjust path if config.php is in a subdirectory
loadEnv(__DIR__ . '/.env');

// -----------------------------------------------
// Database connection using env variables
// -----------------------------------------------

define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_NAME', getenv('DB_NAME') ?: '');
define('DB_USER', getenv('DB_USER') ?: '');
define('DB_PASS', getenv('DB_PASS') ?: '');

if (!DB_NAME || !DB_USER) {
    die("❌ Configuration error: Database credentials missing in .env file.");
}

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS
    );
    $pdo->setAttribute(PDO::ATTR_ERRMODE,        PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $pdo->setAttribute(PDO::ATTR_EMULATE_PREPARES,   false);
} catch (PDOException $e) {
    // Log the real error privately — never expose it to the browser
    error_log("DB Connection failed: " . $e->getMessage());
    die("❌ Database connection failed. Please contact the system administrator.");
}

// -----------------------------------------------
// Application constants
// -----------------------------------------------

// Certificate is awarded when student scores >= this percentage
define('CERTIFICATE_THRESHOLD', (int)(getenv('CERTIFICATE_THRESHOLD') ?: 50));

// -----------------------------------------------
// Helper functions
// -----------------------------------------------

function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

function isAdmin() {
    return isset($_SESSION['role']) && $_SESSION['role'] === 'admin';
}

function redirect($url) {
    header("Location: $url");
    exit();
}

function sanitize($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}
?>
