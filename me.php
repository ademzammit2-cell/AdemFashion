<?php
session_start();
ini_set('display_errors', '0');
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');

$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    echo json_encode(['logged_in' => false, 'error' => 'config.php not found']);
    exit;
}
require $configPath;

if (!function_exists('db')) {
    echo json_encode(['logged_in' => false, 'error' => 'db() missing in config.php']);
    exit;
}

$userId = $_SESSION['user_id'] ?? null;
if (!$userId) {
    echo json_encode(['logged_in' => false]);
    exit;
}

try {
    $pdo = db();
    $stmt = $pdo->prepare(
        'SELECT id, first_name, last_name, email, country, phone, address, loyalty_points, pending_wheel_discount
         FROM users WHERE id = ? LIMIT 1'
    );
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(['logged_in' => false]);
        exit;
    }

    echo json_encode([
        'logged_in' => true,
        'user' => [
            'first_name' => $user['first_name'],
            'last_name'  => $user['last_name'],
            'email'      => $user['email'],
            'country'    => $user['country'],
            'phone'      => $user['phone'] ?? '',
            'address'    => $user['address'] ?? '',
            'loyalty_points' => (int)$user['loyalty_points'],
            'pending_wheel_discount' => (int)$user['pending_wheel_discount'],
        ]
    ]);
} catch (Throwable $e) {
    echo json_encode(['logged_in' => false, 'error' => $e->getMessage()]);
}
