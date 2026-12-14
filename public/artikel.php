<?php
require __DIR__ . '/../app/bootstrap.php';

$article = article_find_by_slug((string) ($_GET['a'] ?? ''));
if ($article === null || !(int) $article['published']) {
    http_response_code(404);
    $pageTitle = 'Niet gevonden';
    include APP_ROOT . '/app/templates/header.php';
    echo '<div class="empty-state"><p>Dit artikel bestaat niet (meer).</p>'
        . '<p><a class="btn btn-secondary" href="' . e(articles_url()) . '">Terug naar de artikelen</a></p></div>';
    include APP_ROOT . '/app/templates/footer.php';
    exit;
}

require_once APP_ROOT . '/app/leeseditie.php';
$intro = article_intro($article['slug']);
$pageTitle = $article['title'];
$metaDescription = $article['excerpt'] !== '' ? $article['excerpt'] : article_excerpt_from_body($article['body_html']);
$canonicalUrl = article_url($article['slug']);
if ($article['cover_file'] !== '') {
    $ogImage = url('uploads/articles/' . $article['cover_file']);
}
include APP_ROOT . '/app/templates/header.php';
?>
<nav class="breadcrumb"><a href="<?= e(articles_url()) ?>">← Alle artikelen</a></nav>
<?php if (isset($_COOKIE['sp_admin']) && admin_logged_in()): ?>
  <p class="admin-edit-bar">
    <a class="btn btn-small btn-secondary" href="<?= e(url('admin/artikel-bewerken.php?id=' . $article['id'])) ?>">Bewerken</a>
  </p>
<?php endif; ?>
<article class="article-detail">
  <?php if (!article_hide_date($article) || article_in_media($article)): ?>
    <p class="article-meta">
      <?php if (!article_hide_date($article)): ?>
        <span class="article-date"><?= calendar_icon_svg() ?><?= e(format_date($article['article_date'])) ?></span>
      <?php endif; ?>
      <?php if (article_in_media($article)): ?>
        <span class="badge badge-media">Verschenen in de media</span>
      <?php endif; ?>
    </p>
  <?php endif; ?>
  <h1><?= e($article['title']) ?></h1>
  <?php if ($intro !== ''): ?>
    <p class="article-intro"><?= e($intro) ?></p>
  <?php endif; ?>
  <?php if ($article['cover_file'] !== ''): ?>
    <img class="article-hero" src="<?= e(url('uploads/articles/' . $article['cover_file'])) ?>"
         alt="">
    <?php if ($article['slug'] === 'tigri-van-parlementaire-vragen-naar-een-nationale-grensstrategie' && $article['cover_file'] === 'nieuw-655a3c6f.jpg'): ?>
      <p class="article-caption">Het bord gaat over Essequibo, het grensgeschil van Guyana met Venezuela. Bij Tigri gaat het om de grens met Suriname.</p>
    <?php endif; ?>
  <?php endif; ?>
  <div class="article-body"><?php
    echo article_reading_html($article['slug'], $article['body_html']);
  ?></div>
  <?php if ($article['slug'] === WESTGRENS_SLUG): ?>
    <link rel="stylesheet" href="<?= e(asset_url('assets/westgrens.css')) ?>">
    <script defer src="<?= e(asset_url('assets/westgrens.js')) ?>"></script>
  <?php else: ?>
    <script defer src="<?= e(asset_url('assets/lezen.js')) ?>"></script>
  <?php endif; ?>
  <?= article_source_html($article) ?>
</article>
<?php if ($companion = article_companion($article['slug'])): ?>
  <aside class="companion" aria-label="Verwant artikel">
    <a href="<?= e($companion['url']) ?>">
      <span class="rubric">Uit het archief</span>
      <span class="question"><?= e($companion['question']) ?></span>
      <span class="reference"><?= e($companion['title']) ?><span aria-hidden="true">&nbsp;→</span></span>
    </a>
  </aside>
<?php endif; ?>

<aside class="author-mini">
  <img src="<?= e(url('assets/LSoedamah.jpeg')) ?>" alt="Portret van Lachman Soedamah">
  <div>
    <p class="author-mini-name">Geschreven door</p>
    <p><strong>Mr. dr. Lachman Soedamah</strong> is advocaat in Amsterdam en schrijft over
       Suriname, recht, mens en maatschappij.
       <a href="<?= e(url('#over-de-auteur')) ?>">Lees meer →</a></p>
  </div>
</aside>
<p class="back-link"><a href="<?= e(articles_url()) ?>">← Alle artikelen</a></p>
<?php include APP_ROOT . '/app/templates/footer.php'; ?>
