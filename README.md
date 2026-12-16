# Clauder

Clauder är en sökmotor byggd i ren JavaScript. Den körs helt i webbläsaren och har ingen egen server. Varje sökning går direkt till öppna källor:

- Wikipedia
- Openverse och Wikimedia Commons (bilder)
- Hacker News och Wikinews (nyheter)
- Stack Overflow och GitHub (kod)
- Open Library (böcker)
- Crossref (forskning)
- sidorna på nqu97.github.io

Den har också direktsvar: miniräknare, enheter, valuta, väder, klockan i en stad, ordförklaringar med mera.

Clauder är ett eget hobbyprojekt. Den använder inga kakor och ingen spårning.

## Publicera på GitHub Pages

Filerna ligger redan i roten av repot `networkluki/clauder`.

1. Gå till **Settings → Pages** i repot.
2. Under *Build and deployment* väljer du **Deploy from a branch**, branch **main** och mapp **/ (root)**. Klicka på **Save**.
3. Efter en till två minuter finns sidan på `https://networkluki.github.io/clauder/`.

### Lägga till Clauder som sökmotor i webbläsaren (valfritt)

`opensearch.xml` pekar på `https://networkluki.github.io/clauder/`. Om sidan publiceras någon annanstans ändrar du de tre adresserna i filen.

## Inställningar: `config.js`

| Inställning | Vad den gör |
|---|---|
| `index`, `sites`, `base` | Varifrån fliken **Allt** hämtar extra träffar. Standard är sidorna på nqu97.github.io. Sätt `index: null` för att stänga av. |
| `name` | Namnet som visas på de träffarna. |

## Tester

Motorn (`engine.js`) är rena funktioner utan DOM och testas med Node 18 eller senare:

```bash
node --test
```

---

**English:**
1. In the repository, go to Settings → Pages and choose Deploy from a branch, `main`, `/ (root)`.
2. The site appears at `https://networkluki.github.io/clauder/`.
3. `opensearch.xml` already points there; change its three URLs if you host it elsewhere.
4. Edit `config.js` to change or turn off the extra page index.
5. Run the engine tests with `node --test`.
