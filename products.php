<?php
// =====================================================
// products.php : envoie les produits d'une categorie en JSON
// Utilise par category.html:   products.php?cat=men
// =====================================================
require __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');

$slug = $_GET['cat'] ?? 'women';

try {
    $pdo = db();

    // toutes les categories (pour les boutons Women / Men / Girls / Boys)
    $categories = $pdo->query('SELECT slug, name FROM categories ORDER BY id')->fetchAll();

    // la categorie demandee (si elle n'existe pas, on prend la premiere)
    $stmt = $pdo->prepare('SELECT id, slug, name, description FROM categories WHERE slug = ?');
    $stmt->execute([$slug]);
    $category = $stmt->fetch();
    if (!$category) {
        $category = $pdo->query('SELECT id, slug, name, description FROM categories ORDER BY id LIMIT 1')->fetch();
    }
    if (!$category) {
        echo json_encode(['error' => 'no_categories']);
        exit;
    }

    // les produits de cette categorie
    $stmt = $pdo->prepare(
        'SELECT id, name, price, image FROM products WHERE category_id = ? ORDER BY position, id'
    );
    $stmt->execute([$category['id']]);
    $products = $stmt->fetchAll();
    foreach ($products as &$p) {
        $p['id']    = (int)$p['id'];
        $p['price'] = (float)$p['price'];   // la base envoie le prix en texte, on le met en nombre
    }
    unset($p);

    unset($category['id']);
    echo json_encode(
        ['category' => $category, 'categories' => $categories, 'products' => $products],
        JSON_UNESCAPED_UNICODE
    );
} catch (PDOException $e) {
    http_response_code(500);
    error_log('products.php: ' . $e->getMessage());
    echo json_encode(['error' => 'server']);
}
