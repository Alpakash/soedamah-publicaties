<?php
require __DIR__ . '/../app/bootstrap.php';

$books = books_published();
$featured = $books[0] ?? null;
$recent = db()->query('SELECT * FROM articles WHERE published = 1 ORDER BY article_date DESC, id DESC LIMIT 4')->fetchAll();
$lead = array_shift($recent);

$pageTitle = 'Boeken en essays van Lachman Soedamah';
$metaDescription = 'Boeken en essays van mr. dr. Lachman Soedamah over Suriname, recht, mens en maatschappij. Direct te downloaden als PDF of EPUB.';
if ($featured !== null && $featured['cover_file'] !== '') {
    $ogImage = url('cover.php?b=' . $featured['id']);
}
include APP_ROOT . '/app/templates/header.php';
?>
<h1 class="visually-hidden">Boeken en artikelen van Lachman Soedamah</h1>
<div class="front">
  <?php if ($lead): ?>
    <article class="lead">
      <a href="<?= e(article_url($lead['slug'])) ?>">
        <?php if ($lead['slug'] === WESTGRENS_SLUG): ?>
          <img class="river-art" src="<?= e(asset_url('assets/corantijn.webp')) ?>" alt="Kaart van Guyana en Suriname. Het betwiste gebied ligt in het zuiden tussen de New River en de Coeroeni." width="900" height="558" fetchpriority="high">
        <?php elseif ($lead['cover_file'] !== ''): ?>
          <img src="<?= e(url('uploads/articles/' . $lead['cover_file'])) ?>" alt="" fetchpriority="high">
        <?php endif; ?>
        <span class="rubric"><?= $lead['slug'] === WESTGRENS_SLUG ? 'Geschiedenis en internationaal recht' : 'Nieuwste artikel' ?></span>
        <h2><?= e($lead['slug'] === WESTGRENS_SLUG ? 'De Surinaams-Guyanese grens' : $lead['title']) ?><span aria-hidden="true">&nbsp;→</span></h2>
        <p><?= e($lead['slug'] === WESTGRENS_SLUG
          ? 'In 1871 blijkt de New River bijna twee keer zo breed als de Coeroeni. Waarom staat op de kaart van de expeditie dan de smallere rivier als hoofdloop?'
          : ($lead['excerpt'] ?: article_excerpt_from_body($lead['body_html'], 155))) ?></p>
        <?php if ($lead['slug'] === WESTGRENS_SLUG): ?>
          <p class="lead-source">Uit hoofdstuk 2 van het proefschrift <cite>Suriname compleet?</cite> van Lachman Soedamah.</p>
        <?php endif; ?>
      </a>
    </article>
  <?php endif; ?>
  <?php if ($featured): ?>
    <aside class="spotlight">
      <a href="<?= e(book_url($featured['slug'])) ?>">
        <?php if ($featured['cover_file'] !== ''): ?>
          <img class="book-cover" src="<?= e(url('cover.php?b=' . $featured['id'])) ?>" alt="">
        <?php endif; ?>
        <div>
          <span class="rubric">Uitgelicht boek</span>
          <h2><?= e($featured['title']) ?><span aria-hidden="true">&nbsp;→</span></h2>
          <p><?= e($featured['subtitle']) ?></p>
          <span class="edition-price"><?= book_orderable($featured)
             ? e(format_price((int) $featured['price_cents'])) . ' · ' . e(book_formats_label($featured))
             : 'Tijdelijk niet beschikbaar' ?></span>
        </div>
      </a>
    </aside>
  <?php endif; ?>
</div>
<?php if ($recent): ?>
  <section class="latest">
    <h2 class="section-title">Recente artikelen</h2>
    <?php foreach ($recent as $article): ?>
      <?php include APP_ROOT . '/app/templates/article-row.php'; ?>
    <?php endforeach; ?>
    <a class="all-stories" href="<?= e(articles_url()) ?>">Alle artikelen <span aria-hidden="true">→</span></a>
  </section>
<?php endif; ?>

<section id="publicaties" class="shop-section">
  <h2 class="section-title">Boeken</h2>
  <?php if (!$books): ?>
    <div class="empty-state">
      <p><strong>De eerste publicatie verschijnt hier binnenkort.</strong></p>
      <p>Lees in de tussentijd de artikelen van Lachman Soedamah op
         <a href="https://soedamah.nl/publicaties">soedamah.nl</a>.</p>
    </div>
  <?php else: ?>
    <div class="book-grid">
      <?php foreach ($books as $book): ?>
        <a class="book-card" href="<?= e(book_url($book['slug'])) ?>">
          <span class="cover-frame">
            <?php if (!book_has_deliverable($book)): ?>
              <span class="badge-floating">Nog niet beschikbaar</span>
            <?php elseif (!book_orderable($book)): ?>
              <span class="badge-floating">Niet op voorraad</span>
            <?php elseif (book_is_new($book)): ?>
              <span class="badge-floating">Nieuw</span>
            <?php endif; ?>
            <?php if ($book['cover_file'] !== ''): ?>
              <img class="book-cover" src="<?= e(url('cover.php?b=' . $book['id'])) ?>"
                   alt="Omslag van <?= e($book['title']) ?>" loading="lazy">
            <?php else: ?>
              <span class="book-cover cover-fallback"><span><?= e($book['title']) ?></span></span>
            <?php endif; ?>
          </span>
          <span class="book-card-body">
            <strong class="book-title"><?= e($book['title']) ?></strong>
            <?php if ($book['subtitle'] !== ''): ?>
              <span class="book-subtitle"><?= e($book['subtitle']) ?></span>
            <?php endif; ?>
            <span class="book-meta">
              <?php if (book_has_deliverable($book)): ?>
                <span class="price"><?= e(format_price((int) $book['price_cents'])) ?></span>
              <?php endif; ?>
              <span class="formats"><?= e(book_formats_label($book)) ?></span>
            </span>
          </span>
        </a>
      <?php endforeach; ?>
    </div>
  <?php endif; ?>
</section>

<section id="over-de-auteur" class="author-band">
  <div class="author-photo">
    <img src="<?= e(url('assets/LSoedamah.jpeg')) ?>" alt="Portret van mr. dr. Lachman Soedamah">
  </div>
  <div class="author-text">
    <h2 class="section-title">Over de auteur</h2>
    <p><strong>Mr. dr. Lachman Soedamah</strong> is advocaat, auteur en onderzoeker. Sinds 1988
       is hij werkzaam als advocaat in Amsterdam en richtte hij in 1999
       <a href="https://soedamah.nl">Soedamah Advocaten</a> op. Daarnaast promoveerde hij aan
       de Open Universiteit op een studie naar de Surinaamse grensgeschillen vanuit het
       internationaal recht.</p>
    <p>Naast zijn juridische praktijk zet hij zich al decennialang in voor maatschappelijke
       vraagstukken op het gebied van recht, migratie, democratie en de Surinaamse diaspora.
       Hij publiceert regelmatig over staatsrechtelijke en maatschappelijke thema's en draagt
       actief bij aan het publieke debat over de toekomst van Suriname. Voor zijn langdurige
       maatschappelijke verdiensten is hij zowel door Suriname als door Nederland onderscheiden.</p>
    <p>Met <em>Diasporavisie 2050 – Van territoriale staat naar mondiale Surinaamse natie</em>
       presenteert Lachman Soedamah een vernieuwende visie op de rol van de Surinaamse diaspora
       als strategische partner in de ontwikkeling van Suriname.</p>
    <blockquote class="author-quote">
      <p>„Leiderschap wordt uiteindelijk niet beoordeeld op afkomst, maar op integriteit.
         Niet op retoriek, maar op resultaten."</p>
      <cite>Lachman Soedamah</cite>
    </blockquote>
  </div>
</section>
<?php include APP_ROOT . '/app/templates/footer.php'; ?>
