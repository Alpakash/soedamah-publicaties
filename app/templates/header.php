<?php
/**
 * Verwacht: $pageTitle (string).
 * Optioneel: $metaDescription (string), $ogImage (string, absolute URL),
 *            $metaRefresh (int, seconden tot automatisch verversen).
 */
$pageTitle = $pageTitle ?? 'Publicaties';
// Vóór alle HTML-output aanroepen: session_start() kan niet meer nadat er
// al iets is verzonden, dus dit moet boven in het script gebeuren.
$isAdminVisitor = isset($_COOKIE['sp_admin']) && admin_logged_in();
?>
<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php if (!empty($metaRefresh)): ?>
<meta http-equiv="refresh" content="<?= (int) $metaRefresh ?>">
<?php endif; ?>
<title><?= e($pageTitle) ?> · Publicaties van Lachman Soedamah</title>
<?php if (!empty($metaDescription)): ?>
<meta name="description" content="<?= e($metaDescription) ?>">
<meta property="og:description" content="<?= e($metaDescription) ?>">
<?php endif; ?>
<meta property="og:title" content="<?= e($pageTitle) ?> · Publicaties van Lachman Soedamah">
<meta property="og:type" content="website">
<?php if (!empty($canonicalUrl)): ?>
<link rel="canonical" href="<?= e($canonicalUrl) ?>">
<meta property="og:url" content="<?= e($canonicalUrl) ?>">
<?php endif; ?>
<?php if (!empty($ogImage)): ?>
<meta property="og:image" content="<?= e($ogImage) ?>">
<?php endif; ?>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%93%96%3C/text%3E%3C/svg%3E">
<link rel="preload" href="<?= e(url('assets/newsreader-latin.woff2')) ?>" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="<?= e(asset_url('assets/style.css')) ?>">
<link rel="stylesheet" href="<?= e(asset_url('assets/uitgave.css')) ?>">
</head>
<body class="edition">
<a class="skip" href="#hoofdtekst">Naar de inhoud</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="<?= e(url()) ?>">
      <span class="brand-name">Lachman Soedamah</span>
      <span class="brand-sub">Over Suriname, recht en samenleving</span>
    </a>
    <nav class="site-nav" aria-label="Hoofdnavigatie">
      <a href="<?= e(url('#publicaties')) ?>"<?= isset($book) && !isset($article) ? ' aria-current="true"' : '' ?>>Boeken</a>
      <a href="<?= e(articles_url()) ?>"<?= isset($article) || isset($articles) ? ' aria-current="true"' : '' ?>>Artikelen</a>
      <a href="<?= e(url('#over-de-auteur')) ?>">Auteur</a>
      <?php if ($isAdminVisitor): ?>
        <a href="<?= e(url('admin/')) ?>">Backoffice</a>
      <?php endif; ?>
      <?php $cartCount = function_exists('cart_books') ? count(cart_books()) : 0; ?>
      <a class="nav-cart" href="<?= e(url('mandje.php')) ?>"
         aria-label="Mandje<?= $cartCount > 0 ? ' (' . $cartCount . ' publicaties)' : '' ?>">
        <?= cart_icon_svg() ?> Mandje
        <?php if ($cartCount > 0): ?><span class="nav-cart-badge"><?= $cartCount ?></span><?php endif; ?>
      </a>
    </nav>
  </div>
</header>
<main id="hoofdtekst" tabindex="-1" class="wrap">
