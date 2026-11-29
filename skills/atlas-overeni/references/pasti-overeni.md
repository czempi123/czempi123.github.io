# Časté pasti ověřování

Kde ověření v hotových celcích selhalo: záporná tvrzení o autorovi a o zlomku, hotové věty z podkladů a z revize, studie s několika pokusy a stahování hesel SEP, IEP, Britannicy a Persea.

- Záporné tvrzení o autorovi („o návycích nepsal nic“) je tvrzení jako každé jiné: ověř ho v tomtéž zdroji celém. Blog, ze kterého věta vznikla, citoval o odstavec níž opak.
- Krok, který podle nás „přidáváme“ k prameni, hledej i u pozdějšího autora, kterého celek cituje: poslední prkno Théseovy lodi má výslovně Hobbes („after all the Planks were changed“), ne my.
- Záporné tvrzení o zlomku („o člověku v něm není nic“) čti proti jeho vlastním slovům a proti témuž heslu celému: B12 začíná těmi, kdo do řek vstupují.
- Co kresba označí za „náš obraz“, ověř u autora pokusu: spojenec na čtvrté židli je Aschův (1951), ne náš. A „kolo 1“ v tabulce studie může být první kritické kolo, ne první vůbec.
- Heslo SEP nebo IEP stahuj na Macu (`curl -sL -A "Mozilla/5.0"`, Python odstraní značky, `grep` v textu): WebFetch vrací celou stránku a zaplní kontext (heslo o Plútarchovi má přes sto tisíc znaků). Britannica `curl` nepustí (vrátí pár znaků), Perseus Hopper ano (`perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0258:book=6:chapter=1`), text knihy Diogena Laertia je tak lepší než XML z GitHubu.
- Perseus (LSJ) teď před stránkou chce cookie: první `curl` dostane jen „Please allow cookies“. Stáhni dvakrát s `-c /tmp/pc.txt -b /tmp/pc.txt` (design-v2, P).
- Hotové znění z revize ověř v prameni celé, ne jen v citovaném řádku: Politika VII, 9 nevylučuje z občanství jen řemeslníky a obchodníky, ale i rolníky, a důvod volna stojí právě u nich (celek 9, O).
- Čísla ze studie ověř v plném textu sám, ne přes nástroj, který stránku převypráví: repozitáře mívají vedle PDF i holý text a jde stáhnout z autorova Macu (`curl`). Příklad, který zní jako ze studie („sklenice vody po snídani“), porovnej s tím, co ve studii opravdu stojí.
- U studie s několika pokusy ověř, ze kterého pokusu číslo je a kdo v něm byl: vzorek celé studie (web televizního pořadu) není vzorek pokusu s lístky (Amazon Mechanical Turk).
- Adresa hesla IEP nemusí odpovídat jménu (`iep.utm.edu/musonius/`, ne `musonius-rufus`); zapsaný pramen s neexistující adresou se při ověření opraví. Britannica `curl` nepustí, souhrn pod `britannica.com/summary/<jméno>` jde otevřít přes vyhledávání. V zsh na macOS `sed -i` chce příponu: úpravy textu dělej Pythonem.
- Souhrn Britannicy pod `britannica.com/summary/<jméno>` občas vrací 404 (Aspasia, Hypatia); plný článek `britannica.com/biography/<jméno>` jde otevřít přes WebFetch.
- U sporné události z dějin církve hledej i společný dokument obou stran, který říká, kdo koho a proč: Britannica u rozkolu 1054 píše o vzájemné exkomunikaci papeže a patriarchy, ale papež byl mrtvý a patriarcha vyloučil legáty (deklarace 1965 na vatican.va; celek 11, P6N).
- Bibli v ČEP stáhni z Macu `curl` z `obohu.cz/bible/index.php?styl=CEP&k=<kniha>&kap=<kapitola>` (Mk, L, J, Sk, 1K) a čti celou kapitolu; citát, který začíná přímou řečí, vysází blok Citát s dvojitými uvozovkami („„Kdo…“), proto ho ukroj na verš bez úvodní uvozovky (celek 11, P6N).
