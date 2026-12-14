<?php
require __DIR__ . '/../app/bootstrap.php';

$articles = articles_published();
$pageTitle = 'Artikelen';
$metaDescription = 'Artikelen en beschouwingen van Lachman Soedamah over Suriname, recht, mens en maatschappij.';
$canonicalUrl = articles_url();
include APP_ROOT . '/app/templates/header.php';
?>
<section class="archive-title">
  <h1>Artikelen</h1>
  <span><?= count($articles) ?> <?= count($articles) === 1 ? 'publicatie' : 'publicaties' ?></span>
</section>

<?php if (!$articles): ?>
  <div class="empty-state">
    <p>Hier verschijnen binnenkort artikelen.</p>
  </div>
<?php else: ?>
  <section class="stories" aria-label="Alle artikelen">
    <h2 class="visually-hidden">Van nieuw naar oud</h2>
    <?php foreach ($articles as $article): ?>
      <?php include APP_ROOT . '/app/templates/article-row.php'; ?>
    <?php endforeach; ?>
  </section>
<?php endif; ?>
<?php include APP_ROOT . '/app/templates/footer.php'; ?>
