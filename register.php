<?php
// =====================================================
// register.php : page "Create Account" + traitement du formulaire
// =====================================================
session_start();
require __DIR__ . '/config.php';

// petite fonction pour afficher du texte sans risque (anti-XSS)
function e($text) {
    return htmlspecialchars((string)$text, ENT_QUOTES, 'UTF-8');
}

// longueur d'un texte (compte bien les lettres avec accents)
function text_len($text) {
    return function_exists('mb_strlen') ? mb_strlen($text) : strlen($text);
}

// jeton anti-CSRF: prouve que le formulaire vient bien de notre page
if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
}

$errors  = [];
$success = isset($_GET['success']);
$old = ['first_name' => '', 'last_name' => '', 'email' => '', 'country' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // 1) lire ce que le client a ecrit
    $old['first_name'] = trim($_POST['first_name'] ?? '');
    $old['last_name']  = trim($_POST['last_name'] ?? '');
    $old['email']      = strtolower(trim($_POST['email'] ?? ''));
    $old['country']    = trim($_POST['country'] ?? '');
    $password          = $_POST['password'] ?? '';
    $confirm           = $_POST['confirm_password'] ?? '';

    // 2) verifier
    if (!hash_equals($_SESSION['csrf'], $_POST['csrf'] ?? '')) {
        $errors[] = 'Your session expired. Please try again.';
    }
    if ($old['first_name'] === '' || text_len($old['first_name']) > 60) {
        $errors[] = 'Please enter your first name (60 characters max).';
    }
    if ($old['last_name'] === '' || text_len($old['last_name']) > 60) {
        $errors[] = 'Please enter your last name (60 characters max).';
    }
    if (!filter_var($old['email'], FILTER_VALIDATE_EMAIL) || strlen($old['email']) > 190) {
        $errors[] = 'Please enter a valid email address.';
    }
    if (text_len($old['country']) < 2 || text_len($old['country']) > 80) {
        $errors[] = 'Please enter your country.';
    }
        if ($password === '') {
        $errors[] = 'Please enter a password.';
    } elseif (strlen($password) > 72) {
        $errors[] = 'Your password is too long (72 characters max).';
    }
    if ($password !== $confirm) {
        $errors[] = 'The two passwords do not match.';
    }

    // 3) ecrire dans la base de donnees
    if (!$errors) {
        try {
            $pdo = db();

            $check = $pdo->prepare('SELECT id FROM users WHERE email = ?');
            $check->execute([$old['email']]);

            if ($check->fetch()) {
                $errors[] = 'An account with this email already exists.';
            } else {
                $insert = $pdo->prepare(
                    'INSERT INTO users (first_name, last_name, email, country, password_hash)
                     VALUES (?, ?, ?, ?, ?)'
                );
                $insert->execute([
                    $old['first_name'],
                    $old['last_name'],
                    $old['email'],
                    $old['country'],
                    password_hash($password, PASSWORD_DEFAULT),   // mot de passe crypte
                ]);

                session_regenerate_id(true);
                unset($_SESSION['csrf']);
                header('Location: register.php?success=1');
                exit;
            }
        } catch (PDOException $ex) {
            if ($ex->getCode() === '23000') {            // email deja pris (course entre 2 clics)
                $errors[] = 'An account with this email already exists.';
            } else {
                error_log('register.php: ' . $ex->getMessage());
                $errors[] = 'Something went wrong on our side. Please try again later.';
            }
        }
    }
}
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Create Account — Mon Site</title>
    <link rel="stylesheet" href="runway.css" />
    <link rel="stylesheet" href="custom.css" />
    <style>
      /* ===== CREATE ACCOUNT PAGE ===== */
      .auth { max-width: 640px; margin: 0 auto; padding: 56px 20px 80px; }
      .auth h1 { margin: 0 0 32px; text-align: center; font-size: 34px; font-weight: 400; }
      .auth label { display: block; margin: 20px 0 8px; font-size: 14px; color: #3a3835; }
      .auth input[type="text"], .auth input[type="email"], .auth input[type="password"] {
        width: 100%; height: 44px; padding: 0 14px; border: 1px solid #b9b9b9; border-radius: 3px;
        background: #fff; color: #151413; font-size: 15px;
      }
      .auth input:focus { outline: 2px solid #151413; outline-offset: 1px; }
      .auth .field { position: relative; }
      .auth .field input[type="password"], .auth .field input[type="text"].is-visible { padding-right: 46px; }
      .eye { position: absolute; top: 0; right: 0; width: 46px; height: 44px; border: 0; background: none; cursor: pointer; color: #151413; }
      .hint { margin: 8px 0 0; font-size: 12px; color: #66625c; }
      .auth-submit {
        width: 100%; margin-top: 32px; padding: 16px; border: 0; border-radius: 3px;
        background: #151413; color: #fff; font-size: 14px; font-weight: 600; text-transform: uppercase; cursor: pointer;
      }
      .auth-submit:hover { opacity: 0.88; }
      .auth-errors { margin: 0 0 8px; padding: 14px 18px; border: 1px solid #e0a3a3; background: #fdf2f2; color: #8a1f1f; font-size: 14px; }
      .auth-errors ul { margin: 0; padding-left: 18px; }
      .auth-success { text-align: center; }
      .auth-success p { margin: 0 0 24px; font-size: 16px; color: #3a3835; }
      .auth-success a { display: inline-block; padding: 14px 32px; background: #151413; color: #fff; font-weight: 600; text-transform: uppercase; font-size: 14px; }
    /* footer toujours en bas de la fenetre */
      body { display: flex; flex-direction: column; min-height: 100vh; }
      main { flex: 1; }
    </style>
  </head>
  <body>
    <header class="site-header shopify-section-group-header-group">
      <a href="index.html" class="brand" aria-label="Home">
        <img src="logo2.png" alt="Mon logo" />
      </a>
      <nav aria-label="Main navigation">
        <a href="index.html">Home</a>
        <details class="dropdown">
          <summary>Category</summary>
          <div class="dropdown-menu">
            <a href="category.html?cat=women">Women</a>
            <a href="category.html?cat=men">Men</a>
            <a href="category.html?cat=girls">Girls</a>
            <a href="category.html?cat=boys">Boys</a>
          </div>
        </details>
        <a href="#contact">Contact</a>
      </nav>
      <div class="header-icons">
        <a href="#favorites" class="icon-btn" aria-label="Favorites">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </a>
        <a href="#search" class="icon-btn" aria-label="Search">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </a>
        <a href="#account" class="icon-btn" aria-label="Account">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
          </svg>
        </a>
        <button type="button" id="open-bag" aria-label="Open styling bag">
          <svg width="22" height="24" viewBox="0 0 24 26" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">
            <path d="M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2" />
          </svg>
          <span data-cart-count>0</span>
        </button>
      </div>
    </header>

    <main class="auth">
<?php if ($success): ?>
      <div class="auth-success">
        <h1>Account created</h1>
        <p>Your account was created successfully. You can now sign in.</p>
        <a href="login.php">Sign in</a>
      </div>
<?php else: ?>
      <h1>Create Account</h1>

<?php if ($errors): ?>
      <div class="auth-errors" role="alert">
        <ul>
<?php foreach ($errors as $err): ?>
          <li><?= e($err) ?></li>
<?php endforeach; ?>
        </ul>
      </div>
<?php endif; ?>

      <form method="post" action="register.php">
        <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>" />

        <label for="first_name">First name</label>
        <input type="text" id="first_name" name="first_name" value="<?= e($old['first_name']) ?>" maxlength="60" autocomplete="given-name" required />

        <label for="last_name">Last name</label>
        <input type="text" id="last_name" name="last_name" value="<?= e($old['last_name']) ?>" maxlength="60" autocomplete="family-name" required />

        <label for="email">Email address</label>
        <input type="email" id="email" name="email" value="<?= e($old['email']) ?>" maxlength="190" autocomplete="email" required />

        <label for="country">Country</label>
        <input type="text" id="country" name="country" value="<?= e($old['country']) ?>" maxlength="80" autocomplete="country-name" required />

        <label for="password">Password</label>
        <div class="field">
          <input type="password" id="password" name="password" autocomplete="new-password" required />
          <button type="button" class="eye" data-eye="password" aria-label="Show password">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7S18.5 19 12 19 1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        <p class="hint">Must include at least 8 characters, an upper and a lowercase character, a number and a special character.</p>

        <label for="confirm_password">Confirm password</label>
        <div class="field">
          <input type="password" id="confirm_password" name="confirm_password" autocomplete="new-password" required />
          <button type="button" class="eye" data-eye="confirm_password" aria-label="Show password">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7S18.5 19 12 19 1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>

        <button type="submit" class="auth-submit">Create an account</button>
      </form>
<?php endif; ?>
    </main>

    <footer id="contact" class="site-footer">
      <div class="footer-grid">
        <div class="footer-col">
          <h3>Contact</h3>
          <p><a href="mailto:contact@example.com">contact@example.com</a></p>
          <p><a href="tel:+21600000000">+216 00 000 000</a></p>
          <p>Sousse, Tunisia</p>
        </div>
        <div class="footer-col">
          <h3>Category</h3>
          <p><a href="category.html?cat=women">Women</a></p>
          <p><a href="category.html?cat=men">Men</a></p>
          <p><a href="category.html?cat=girls">Girls</a></p>
          <p><a href="category.html?cat=boys">Boys</a></p>
        </div>
        <div class="footer-col">
          <h3>Newsletter</h3>
          <p>Get updates when we add something new to the site.</p>
          <form id="newsletter-form" class="newsletter" novalidate>
            <input type="email" id="newsletter-email" name="email" placeholder="Your email" aria-label="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
          <p id="newsletter-msg" class="newsletter-msg" role="status" aria-live="polite"></p>
        </div>
      </div>
      <div class="footer-brand">
  <img src="logo2.png" alt="Adem Fashion" />
  <p>Copyright &copy; 2026 Adem Fashion. All rights reserved.</p>
</div>
    </footer>

    <script>
      // ===== oeil: montrer / cacher le mot de passe =====
      document.querySelectorAll('[data-eye]').forEach(function (b) {
        b.addEventListener('click', function () {
          var input = document.getElementById(b.dataset.eye);
          var show = input.type === 'password';
          input.type = show ? 'text' : 'password';
          input.classList.toggle('is-visible', show);
          b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        });
      });

      // ===== menu Category: se ferme au clic dehors / Escape =====
      (function () {
        var dd = document.querySelector('.dropdown');
        if (!dd) return;
        document.addEventListener('click', function (e) {
          if (!dd.contains(e.target) || e.target.closest('.dropdown-menu a')) dd.removeAttribute('open');
        });
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') dd.removeAttribute('open');
        });
      })();

      // ===== newsletter =====
      (function () {
        var form = document.getElementById('newsletter-form');
        var input = document.getElementById('newsletter-email');
        var msg = document.getElementById('newsletter-msg');
        if (!form) return;
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
          msg.textContent = ok ? 'Thanks! You will receive our updates.' : 'Please enter a valid email.';
          msg.className = 'newsletter-msg ' + (ok ? 'ok' : 'err');
          if (ok) form.reset();
        });
      })();
    </script>
    <script src="favorites.js" defer></script>
    <script src="account-menu.js" defer></script>
    <script src="cookies.js" defer></script>
  </body>
</html>
