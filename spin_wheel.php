<?php
session_start();
ini_set('display_errors', '0');
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');

$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    echo json_encode(['ok' => false, 'error' => 'config.php not found']);
    exit;
}
require $configPath;

if (!function_exists('db')) {
    echo json_encode(['ok' => false, 'error' => 'db() missing in config.php']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$orderId = (int)($input['order_id'] ?? ($_SESSION['last_order_id'] ?? 0));

if ($orderId <= 0) {
    echo json_encode(['ok' => false, 'error' => 'Order not found']);
    exit;
}

$slices = [
    ['label' => '15%', 'discount' => 15, 'weight' => 10],
    ['label' => '10%', 'discount' => 10, 'weight' => 20],
    ['label' => '0%',  'discount' => 0,  'weight' => 15],
    ['label' => '10%', 'discount' => 10, 'weight' => 15],
    ['label' => '0%',  'discount' => 0,  'weight' => 10],
    ['label' => '10%', 'discount' => 10, 'weight' => 10],
    ['label' => '0%',  'discount' => 0,  'weight' => 10],
    ['label' => '10%', 'discount' => 10, 'weight' => 5],
];

$totalWeight = array_sum(array_column($slices, 'weight'));
$rand = random_int(1, $totalWeight);
$acc = 0;
$wonIndex = 0;

foreach ($slices as $idx => $slice) {
    $acc += $slice['weight'];
    if ($rand <= $acc) {
        $wonIndex = $idx;
        break;
    }
}

$won = $slices[$wonIndex];

try {
    $pdo = db();
    $stmt = $pdo->prepare('SELECT id, user_id, wheel_spun FROM orders WHERE id = ? LIMIT 1');
    $stmt->execute([$orderId]);
    $order = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$order) {
        echo json_encode(['ok' => false, 'error' => 'Order not found']);
        exit;
    }

    if ((int)$order['wheel_spun'] === 1) {
        echo json_encode(['ok' => false, 'error' => 'Wheel already spun for this order.']);
        exit;
    }

    $pdo->prepare('UPDATE orders SET wheel_spun = 1 WHERE id = ?')->execute([$orderId]);

    if (!empty($order['user_id'])) {
        $pdo->prepare('UPDATE users SET pending_wheel_discount = ? WHERE id = ?')
            ->execute([$won['discount'], $order['user_id']]);
    } else {
        $_SESSION['guest_wheel_discount'] = $won['discount'];
    }

    echo json_encode([
        'ok' => true,
        'slice_index' => $wonIndex,
        'slices_count' => count($slices),
        'slices' => array_column($slices, 'label'),
        'discount_pct' => $won['discount'],
    ]);
} catch (Throwable $e) {
    echo json_encode(['ok' => false, 'error' => 'Server error: ' . $e->getMessage()]);
}
