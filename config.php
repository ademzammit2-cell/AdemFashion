<?php
// ===== Connexion a la base de donnees (valeurs par defaut de XAMPP) =====
const DB_HOST = 'localhost';
const DB_NAME = 'ademfashion';
const DB_USER = 'root';
const DB_PASS = '';          // XAMPP: mot de passe vide par defaut

function db(): PDO {
    static $pdo = null;      // on ouvre la connexion une seule fois
    if ($pdo === null) {
        $pdo = new PDO(
            'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]
        );
    }
    return $pdo;
}
