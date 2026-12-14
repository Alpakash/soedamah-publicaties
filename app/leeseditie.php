<?php
declare(strict_types=1);

// Redactionele inleidingen, los van de opgeslagen publicatietekst.
function article_intro(string $slug): string
{
    return match ($slug) {
        'tigri-van-parlementaire-vragen-naar-een-nationale-grensstrategie' =>
            'In een museum in Georgetown ziet Lachman Soedamah hoe Guyana zijn grensgeschiedenis vertelt. Wie bewaart in Suriname de kaarten, verdragen en kennis over Tigri als een regering vertrekt? Hij pleit voor een permanent grensinstituut.',
        'van-verbroedering-naar-vernieuwing' =>
            'Wie deelt in de opbrengsten van olie en gas? En hoe kunnen Surinamers in het buitenland meebouwen aan het land? In zijn lezing onderzoekt Soedamah wat Jagernath Lachmons ideaal van verbroedering vandaag betekent.',
        'terwijl-kaapverdie-schittert-op-het-wk-blijft-suriname-achter-de-les-van-een-krachtig-diasporabeleid' =>
            'Veel spelers van Kaapverdië zijn in Europa geboren of opgeleid. Op het WK dragen ze het shirt van het land van hun ouders of grootouders. Hoe kan Suriname zo’n band ook opbouwen met onderzoekers, ondernemers en jongeren in het buitenland?',
        'dubbele-nationaliteit-voor-surinamers-een-kwestie-van-nationaal-belang' =>
            'Wie een andere nationaliteit aanneemt, zou volgens Soedamah de Surinaamse moeten kunnen behouden. Zijn voorstel gaat ook over de mensen die hun nationaliteit al verloren. Hoe kunnen zij die terugkrijgen?',
        'mogelijkheden-om-surinaamse-grensgeschillen-op-te-lossen' =>
            'Waar begint een rivier met twee bronrivieren? Aan de westgrens én de oostgrens van Suriname krijgt die vraag politieke betekenis. Soedamah vergelijkt de argumenten van de buurlanden en onderzoekt wat overleg en arbitrage kunnen opleveren.',
        'suriname-el-dorado' =>
            'Wat houdt Suriname over aan het goud dat er wordt gewonnen? In dit essay uit 2021 vraagt Soedamah wie de voorwaarden voor de goudwinning bepaalt en wie de afspraken met mijnbouwbedrijven controleert.',
        default => '',
    };
}

function article_reading_html(string $slug, string $html): string
{
    if ($slug === 'van-verbroedering-naar-vernieuwing') {
        $html = preg_replace('~<h3>(Hoofdstuk [34]:[^<]+)</h3>~u', '<h2 class="restored-chapter">$1</h2>', $html) ?? $html;
        return preg_replace('~<h2>(<img [^>]+>)(?:<b></b>)?</h2>~u', '<figure>$1</figure>', $html) ?? $html;
    }

    $headings = match ($slug) {
        'terwijl-kaapverdie-schittert-op-het-wk-blijft-suriname-achter-de-les-van-een-krachtig-diasporabeleid' => [
            'Kaapverdië beschouwt zijn diaspora' => 'De band met de diaspora',
            'Suriname bevindt zich' => 'Wat kan Suriname leren van Kaapverdië?',
        ],
        'suriname-el-dorado' => [
            'In de afgelopen jaren zijn er tonnen' => 'Waar blijven de goudopbrengsten?',
            'De regering dient duidelijke afspraken' => 'Wie bepaalt de voorwaarden?',
        ],
        default => [],
    };
    foreach ($headings as $start => $heading) {
        $html = str_replace('<p>' . $start, '<h2>' . e($heading) . '</h2><p>' . $start, $html);
    }
    if ($slug !== 'mogelijkheden-om-surinaamse-grensgeschillen-op-te-lossen') {
        return $html;
    }

    // Alleen de oude, met regeleinden opgemaakte versie. Behoud alle woorden en opsommingstekens.
    $html = preg_replace('~<b>([0-9]+[.] [^<]+)</b>\s*<br\s*/?>~u', '<h2>$1</h2>', $html) ?? $html;
    if (preg_match('~<(?!/?(?:h2|i|br)\b)~i', $html)) {
        return $html;
    }
    $starts = [
        'Over de grens met Fran', 'Deze grenskwesties', 'Sinds 1816', 'Als onafhankelijke staten',
        'Uit gegevens blijkt', 'In 1836 besloten', 'Eind 1799', 'Nadat de Duitser', 'Ongeveer dertig jaar',
        'Nederland protesteerde', 'Op 26 mei 1966', 'Na de onafhankelijkhei', 'In plaats van het oplossen',
        'Op 17 september 2007', 'Suriname trachtte', 'Nadat de Nederlandse', 'Toen in 1874', 'In 1888 legden',
        'Alexander’s verklaring', 'Een ander onderwerp', 'Volgens de conventie', 'Om aanspraak te maken',
        'Guyana stelt zich', 'Het beleid van de rege', 'In feite komt deze', 'Met betrekking tot',
        'Met de Franse regering', 'Daarom doet Suriname', 'Het grensgeschil tusse', 'Oorlogvoering is geen',
        'In de loop der tijd', 'In het VN-Handvest', 'Bij grensgeschillen', 'Suriname zou zijn',
        'Wil Suriname zijn', 'Als bilaterale', 'Tot de diplomatieke', 'Om zijn grensproblemen',
        'Suriname zal een', 'Indien grens-', 'Suriname dient een', 'Om zijn grenskwesties',
        'Tegen de achtergrond', 'De persoonlijke kwaliteiten', 'Van 1988', 'Als advocaat',
    ];
    $result = '';
    foreach (preg_split('~(<h2>[^<]+</h2>|<br\s*/?>)~i', $html, -1, PREG_SPLIT_DELIM_CAPTURE) as $block) {
        $block = trim($block);
        if ($block === '' || str_starts_with($block, '<br')) {
            continue;
        }
        if (str_starts_with($block, '<h2>')) {
            $result .= $block;
            continue;
        }
        if (!str_contains($block, '<')) {
            foreach ($starts as $start) {
                $block = str_replace('. ' . $start, '.</p><p>' . $start, $block);
            }
            if (str_contains($block, ' - dat ') || str_contains($block, ' - de naam ') || str_contains($block, ' - De Nederlands-Franse')) {
                $block = str_replace(' - ', '</p><p class="argument">- ', $block);
            }
        }
        $result .= '<p>' . $block . '</p>';
    }
    return $result;
}
