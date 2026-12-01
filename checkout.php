<?php
session_start();
ini_set('display_errors', '0');
error_reporting(E_ALL);
header('Content-Type: application/json; charset=utf-8');

$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    echo json_encode(['ok' => false, 'error' => 'config.php not found at: ' . $configPath]);
    exit;
}
require $configPath;

if (!function_exists('db')) {
    echo json_encode(['ok' => false, 'error' => 'Function db() is missing in config.php']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$input = json_decode($raw, true);
if (!is_array($input)) {
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON request']);
    exit;
}

$firstName = trim($input['first_name'] ?? '');
$lastName  = trim($input['last_name'] ?? '');
$email     = strtolower(trim($input['email'] ?? ''));
$phone     = trim($input['phone'] ?? '');
$country   = trim($input['country'] ?? 'Tunisia');
$address   = trim($input['address'] ?? '');
$useLoyalty30 = !empty($input['use_loyalty_30']) || !empty($input['use_loyalty_40']);
$cartItems = $input['items'] ?? [];

if ($firstName === '' || $lastName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $phone === '' || $address === '') {
    echo json_encode(['ok' => false, 'error' => 'Please fill all required fields.']);
    exit;
}

if (!is_array($cartItems) || count($cartItems) === 0) {
    echo json_encode(['ok' => false, 'error' => 'Your bag is empty.']);
    exit;
}

$subtotal = 0.0;
$cleanItems = [];
foreach ($cartItems as $it) {
    $qty = max(1, (int)($it['qty'] ?? 1));
    $price = max(0, (float)($it['price'] ?? 0));
    $subtotal += $qty * $price;
    $cleanItems[] = [
        'id'    => (string)($it['id'] ?? ''),
        'name'  => (string)($it['name'] ?? 'Item'),
        'size'  => (string)($it['size'] ?? ''),
        'price' => $price,
        'qty'   => $qty,
    ];
}

try {
    $pdo = db();
    $pdo->beginTransaction();

    $userId = $_SESSION['user_id'] ?? null;
    $loyaltyDiscountPct = 0;
    $wheelDiscountPct = 0;
    $currentPoints = 0;

    if ($userId) {
        $uStmt = $pdo->prepare('SELECT loyalty_points, pending_wheel_discount FROM users WHERE id = ? FOR UPDATE');
        $uStmt->execute([$userId]);
        $uRow = $uStmt->fetch(PDO::FETCH_ASSOC);

        if ($uRow) {
            $currentPoints = (int)$uRow['loyalty_points'];

            if ($useLoyalty30 && $currentPoints >= 100) {
                $loyaltyDiscountPct = 30;
                $currentPoints -= 100;
            }

            $wheelDiscountPct = min(15, max(0, (int)$uRow['pending_wheel_discount']));
        }
    } elseif (!empty($_SESSION['guest_wheel_discount'])) {
        $wheelDiscountPct = min(15, max(0, (int)$_SESSION['guest_wheel_discount']));
    }

    $afterLoyalty = $subtotal * (1 - ($loyaltyDiscountPct / 100));
    $totalPaid = round($afterLoyalty * (1 - ($wheelDiscountPct / 100)), 2);

    $pointsEarned = (int)floor($totalPaid / 10);
    $newPoints = $currentPoints + $pointsEarned;

    $orderCode = 'ORD-' . strtoupper(bin2hex(random_bytes(4)));

    $ins = $pdo->prepare(
        'INSERT INTO orders (
            order_code, user_id, customer_first_name, customer_last_name, customer_email,
            customer_phone, customer_country, customer_address,
            subtotal, loyalty_discount_pct, wheel_discount_pct, total_paid,
            points_earned, wheel_spun, items_json
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)'
    );
    $ins->execute([
        $orderCode,
        $userId,
        $firstName,
        $lastName,
        $email,
        $phone,
        $country,
        $address,
        round($subtotal, 2),
        $loyaltyDiscountPct,
        $wheelDiscountPct,
        $totalPaid,
        $pointsEarned,
        json_encode($cleanItems, JSON_UNESCAPED_UNICODE),
    ]);

    $orderId = (int)$pdo->lastInsertId();

    if ($userId) {
        $upd = $pdo->prepare('UPDATE users SET loyalty_points = ?, pending_wheel_discount = 0, phone = ?, address = ? WHERE id = ?');
        $upd->execute([$newPoints, $phone, $address, $userId]);
    } else {
        unset($_SESSION['guest_wheel_discount']);
    }

    $_SESSION['last_order_id'] = $orderId;
    $pdo->commit();

    echo json_encode([
        'ok' => true,
        'order_id' => $orderId,
        'order_code' => $orderCode,
        'subtotal' => round($subtotal, 2),
        'loyalty_discount_pct' => $loyaltyDiscountPct,
        'wheel_discount_pct' => $wheelDiscountPct,
        'total_paid' => $totalPaid,
        'points_earned' => $pointsEarned,
        'loyalty_points' => $newPoints,
        'can_spin_wheel' => true,
    ]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    echo json_encode(['ok' => false, 'error' => 'Server error: ' . $e->getMessage()]);
}
