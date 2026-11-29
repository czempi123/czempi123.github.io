# Graf kódu (Graphify)

Kdy a jak se ptát konektoru Graphify na kód atlasu a co graf nezná.

Když je v sezení připojený konektor Graphify (repozitář `czempi123/czempi123.github.io`), zeptej se ho dřív, než začneš číst soubory. Vrátí signatury a vazby, takže nemusíš číst celé soubory.

- **Před změnou ostrova nebo funkce v `src/lib/`:** `graphify_file_neighbors` (co soubor používá a kdo používá jeho), u funkce `graphify_impact` nebo `graphify_callers`, a `graphify_tests_for` (kterých testů se změna týká; celé `npm test` pustíš stejně).
- **Než napíšeš novou pomocnou funkci:** `graphify_find` s kusem jména tak, jak se píše v kódu (česky bez diakritiky), ať nic nevznikne dvakrát.
- **Graf zná větev `main` na GitHubu,** ne rozpracovanou větev na autorově počítači. Co se ve větvi změnilo, čti ze souboru; commit a stáří indexu řekne `graph_stats`.
- **Nezná texty a data** (MDX, YAML, Markdown v `docs/`) **ani vnitřek CSS:** kde se používá token nebo třída a kde se objevuje osoba, hledej v textu.
- Hledání celou otázkou (`graphify_rank_files`, `query_graph`) je s českými názvy nepřesné: ber ho jako tip, ne jako odpověď. Do paměti Graphify (`remember`) nic nezapisuj; rozhodnutí patří do `docs/rozhodnuti.md`.
