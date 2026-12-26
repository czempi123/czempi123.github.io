# Šablona MDX

Kostra souboru stránky osobnosti s komponentami a poznámky k ní.

```mdx
---
osoba: <id z lide.yaml>
nadtitulek: <kdo · Xův portrét / Xův profil>
titulek: <Jméno>
pointa: <jedna věta, vysází se kurzívou: „Muž, který se ptal.“>
citat: <id hlavního citátu ze zdroje.yaml>
kapitoly:
  - cislo: "01"
    kotva: <bez-diakritiky>
    nazev: <krátký název>
    stav: hotovo
---
import Kapitola from '../../components/osobnost/Kapitola.astro';
import Citat from '../../components/ui/Citat.astro';
import DobaALide from '../../components/osobnost/DobaALide.astro';
import Myslenky from '../../components/osobnost/Myslenky.astro';
import Myslenka from '../../components/osobnost/Myslenka.astro';
import MojeStanovisko from '../../components/ostrovy/MojeStanovisko.svelte';
import ZkusToZitKarta from '../../components/osobnost/ZkusToZitKarta.astro';
import KamDal from '../../components/osobnost/KamDal.astro';
import { KdoZilDriv, Volba, Odkryj } from '../../components/bloky';

<div class="uvod ctenarsky">

Scéna: člověk, místo, napětí. Dva až tři krátké odstavce.

</div>

<div class="ctenarsky"><Citat id="<hlavní citát>" velky /></div>

<Kapitola cislo="01" kotva="<kotva>" nazev="<název>">
  <Fragment slot="titulek">Pointa s kurzívou na <em>konci.</em></Fragment>

Scéna… → blok pro studenta → co udělal filozof → citát → silná poslední věta.
</Kapitola>

<div class="ctenarsky"><KdoZilDriv a="<id>" b="<id>" druh="poradi" /></div>

<DobaALide osoba={props.osoba}>

Dvě až tři věty: odkud byl, kam chodil, jak skončil.

</DobaALide>

<Myslenky>
  <Myslenka cislo={1} disciplina="Poznání">
    <Fragment slot="titulek">Teze s <em>pointou.</em></Fragment>

Výklad v nejsilnější verzi. *Otázka s protipříkladem?*

<MojeStanovisko client:visible id="<id>-<tema>" otazka="…" odkaz="/osobnost/<id>/#myslenky" />

  </Myslenka>
</Myslenky>

<ZkusToZitKarta id="<id>-<vyzva>" nazev="<Název výzvy>" odkaz="/osobnost/<id>/#zkus-to-zit">

Výzva na týden.

</ZkusToZitKarta>

<KamDal odkazy={[
  { href: '/cesta/<slug>/', nadtitulek: 'Cesta', text: '…' },
  { href: '/osobnost/<id>/', nadtitulek: 'Portrét', text: '…' },
  { href: '/otazky/#<kotva>', nadtitulek: 'Velká otázka N', text: '…' },
]} />
```

Poznámky k šabloně:

- Číslo cesty student nevidí: v Kam dál má cesta nadtitulek „Cesta“, v textu ji nazvi názvem. Velké otázky čísla nesou („Velká otázka 1“).
- Velký citát z úvodu se v textu nemusí opakovat; když se k němu kapitola vrací, odkaž na něj slovy („začínala právě větou o člověku jako měřítku“). Znovu jako citát má smysl jen tam, kde zazněl (Sókratés, Obrana 38a v kapitole Soud).
- **První odstavec úvodu nekončí dvojtečkou.** Na telefonu za něj stránka vkládá popisek „Proč …?“ a lištu Obsah, takže by se citát odřízl od věty, která ho uvozuje: uvozovací věta je až druhý odstavec. Hlídá `tests/data/uvod-profilu.test.ts`. Popisek atributu stojí mezi nimi, proto citát předem neříká (Plótínos: „Nechtěl se dát namalovat“, ne pointa jeho odpovědi; antika-dluh, R3).
- Osoba bez autentického portrétu má na desce minci s atributem; nic nepřidávej. Fotografie jen s ověřenou licencí v `zdroje.yaml` › `obrazky`. Popisek obrázku (`popisek`) se ukazuje pod deskou vedle „Proč …?“: u rytiny, kresby nebo pozdější sochy v něm řekni, čí je to představa a z kdy, hlavně když obraz ukazuje něco, co text popírá (Epiktétos s perem × „Sám nenapsal nic“).
- Kdo žil dřív? stojí nad Dobou a lidmi, ne pod ní: Dva životy, Současníci a Žáci by roky druhé osoby prozradily dřív, než student hádá. Osoba `b` (u `vzdalenost` ta, jejíž život se táhne) není člověk stránky, jeho roky stojí v hlavičce.
- Doba a lidé skládá skupiny vztahů z dat: „Znali se a přeli se“ jen pro `znali-se` a `polemika` lidí, kteří se přít mohli, vliv přes texty má skupiny „Četli ho a navázali“ a „Koho četl“. Lidem, kteří se nepotkali, dej v `vztahy.yaml` typ `vliv-textem`; když jeden s druhým nesouhlasil, typ `polemika` (stránka ji sama zařadí pod „S kým se přel na dálku“ a „Kdo se s ním přel později“) a do poznámky otázku, o kterou šlo, ne větu s podmětem. Po sestavení si oddíl přečti, nikdo jiný ho nepíše.
- Blok v portrétu stojí v čtenářském sloupci (680 px), v kroku cesty má až 960 px: podívej se na něj na 1440 px přímo ve stránce.
- Letopočty s nezlomitelnými mezerami: `399 př. n. l.` (U+00A0 mezi číslem a „př.“ i uvnitř zkratky).
- `id` bloků malými písmeny bez diakritiky a na celém webu jedinečné, `<osoba>-<tema>`.
- Kapitolu se stavem `osnova` ukazuje stránka jen ve vývojovém režimu; po dopsání nastav `stav: hotovo` a pole `osnova` smaž.
- Tmavý obraz (olejomalba) je v duotónu desky skoro černý: zesvětli ho před uložením a zapiš to k obrázku.
- **Nálada stránky (tmavnutí papíru) jen u Augustina.** Kapitoly dalších profilů mají `misto` a `rok` pro Mapu při čtení, pole `nalada` ne; příběh u nich nesou bloky a kresby (autor 8. 12. 2026, `docs/rozhodnuti.md`; hlídá `tests/data/osobnosti.test.ts`).
