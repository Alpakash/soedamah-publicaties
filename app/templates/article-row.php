<?php
$withMap = $article['slug'] === WESTGRENS_SLUG;
$summary = $article['excerpt'] ?: article_excerpt_from_body($article['body_html'], 165);
if ($withMap) {
    $summary = 'Welke rivier moet de grens volgen? Een fragment uit hoofdstuk 2 van Suriname compleet?';
} elseif (preg_match('/^(.{35,160}?[.?!])\s/u', $summary, $first)) {
    $summary = $first[1];
}
$illustration = match ($article['slug']) {
    'dubbele-nationaliteit-voor-surinamers-een-kwestie-van-nationaal-belang' => 'nationaliteit.svg',
    'mogelijkheden-om-surinaamse-grensgeschillen-op-te-lossen' => 'samenvloeiing.svg',
    'suriname-el-dorado' => 'el-dorado.svg',
    default => null,
};
$image = $article['cover_file'] !== '' ? url('uploads/articles/' . $article['cover_file'])
    : ($illustration ? asset_url('assets/' . $illustration) : null);
if ($withMap) {
    $image = asset_url('assets/corantijn.webp');
}
?>
<article class="story-row">
  <a href="<?= e(article_url($article['slug'])) ?>">
    <?php if ($image): ?>
      <img src="<?= e($image) ?>" alt="" <?= $withMap ? 'class="river-art" width="900" height="558" fetchpriority="high"' : 'loading="lazy"' ?>>
    <?php endif; ?>
    <div>
      <span class="story-meta">
        <?php if (!article_hide_date($article)): ?>
          <time datetime="<?= e($article['article_date']) ?>"><?= e(format_date($article['article_date'])) ?></time>
        <?php endif; ?>
        <?php if ($withMap): ?><span>Interactieve kaart</span>
        <?php elseif (article_in_media($article)): ?><span>In de media</span><?php endif; ?>
      </span>
      <h3><?= e($article['title']) ?><span aria-hidden="true">&nbsp;→</span></h3>
      <?php if ($summary !== ''): ?><p><?= e($summary) ?></p><?php endif; ?>
    </div>
  </a>
</article>
