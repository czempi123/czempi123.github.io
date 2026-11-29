# Stránka směru

Kdy směr dostane vlastní stránku, z čeho se skládá a co v ní hlídat navíc oproti profilu.

Vlastní stránku `/smer/<id>/` dostane směr, který nese cesty nebo portréty (v antice stoicismus, epikureismus, kynismus a Akademie); ostatní zůstávají štítkem v Lidech a směrech. Stránku má jen směr s `perex` a textem v `src/content/smery/<id>.mdx` (jedno bez druhého zastaví sestavení). Stavba a komponenty jsou v `docs/design.md` › Stránky období, směru, pokusu, úvodu a tradice; vzor `src/content/smery/stoicismus.mdx`.

- **Založení scénou** (`<Oddil kotva="zalozeni">`): okamžik, kdy směr vznikl (Zénón po ztroskotání v knihkupectví, Diogenés a Antisthenova hůl). Když tu scénu už vypráví profil zakladatele, nevyprávěj ji znovu: krátké založení s odkazem na kapitolu profilu (epikureismus a Zahrada).
- **Tři myšlenky** (`<Myslenky>` s `<Myslenka>`) jsou myšlenky školy, ne jednoho člena. Každá má důvod, a kde to jde, odkaz na krok cesty nebo blok, ve kterém si ji student vyzkoušel.
- **Rodokmen** (`<Rodokmen smer={props.smer} />`) se skládá z `vztahy.yaml`. Když v něm někdo chybí nebo má špatný typ vztahu, oprav data skillem `atlas-data`, ne text.
- **Spor** s jiným směrem: obě strany v nejsilnější verzi. Spor dvou škol (Karneadés a Chrýsippos) se vypráví na jedné stránce, sousední směr odkáže jednou větou; odkaz slibuje jen to, co na cílové stránce opravdu stojí („jak na ni odpovídal Chrýsippos“, ne „stejná otázka“).
- **Anekdota nejvýš dvakrát v atlasu.** Stránka směru stojí mezi profilem, stránkou období a stránkou otázky a tatáž doložená anekdota („občan světa“) na ní snadno padne potřetí. Před psaním vyhledej klíčová slova každé anekdoty a citátu napříč `src/content` (`grep -rn`).
- **Zkus to žít** jako u profilu (`ZkusToZitKarta`); stoicismus odkazuje na Stoický týden (`<TydenOdkaz id="stoicky" />`).
- Odkazy na stránku směru (štítky v Lidech a směrech a na stránce období, nadtitulek medailonku, drobečky týdne) se objeví samy, jakmile stránka existuje (`adresaSmeru`): ručně je nepiš.
