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

## Lägg upp den på GitHub Pages (utan att installera något)

1. Logga in på det GitHub-konto du vill använda.
2. Skapa ett nytt repo:
   - Klicka på **+** → **New repository**.
   - Döp det till `clauder`.
   - Välj **Public**.
   - Klicka på **Create repository**.
3. Klicka på länken **uploading an existing file**. Om du redan har filer i repot väljer du **Add file → Upload files** i stället.
4. Packa upp zip-filen. Dra **alla filer i mappen `clauder`** till uppladdningsrutan:
   - `index.html`, `script.js`, `engine.js` och `config.js`
   - `kit.js`, `kit.css` och `style.css`
   - `logo.svg`, `opensearch.xml`, `.nojekyll` och `README.md`
   - Om `.nojekyll` inte syns behövs den inte.
5. Klicka på **Commit changes**.
6. Slå på Pages:
   - Gå till **Settings → Pages**.
   - Under *Build and deployment* väljer du **Deploy from a branch**.
   - Välj branch **main** och mapp **/ (root)**.
   - Klicka på **Save**.
7. Vänta en till två minuter. Sidan finns sedan på `https://ANVÄNDARNAMN.github.io/clauder/`.

### Lägga till Clauder som sökmotor i webbläsaren (valfritt)

Öppna `opensearch.xml` på GitHub och klicka på pennan. Byt ut `ANVANDARNAMN` mot ditt GitHub-användarnamn. Det står på två ställen. Spara.

Om repot heter `ANVÄNDARNAMN.github.io` ligger sidan direkt på `https://ANVÄNDARNAMN.github.io/`. Ta då bort `clauder/` i länkarna.

## Inställningar: `config.js`

| Inställning | Vad den gör |
|---|---|
| `index`, `sites`, `base` | Varifrån fliken **Allt** hämtar extra träffar. Standard är sidorna på nqu97.github.io. Sätt `index: null` för att stänga av. |
| `name` | Namnet som visas på de träffarna. |

## Med git i stället för webbläsaren

```bash
git clone https://github.com/ANVÄNDARNAMN/clauder.git
cd clauder
# kopiera in filerna från zip-filen hit
git add -A
git commit -m "Clauder"
git push
```

---

**English:**
1. Create a public repo named `clauder`.
2. Upload every file from the `clauder` folder.
3. Go to Settings → Pages and choose Deploy from a branch, `main`, `/ (root)`.
4. The site appears at `https://USERNAME.github.io/clauder/`.
5. Optional: replace `ANVANDARNAMN` in `opensearch.xml` so browsers can add Clauder as a search engine.
6. Edit `config.js` to change or turn off the extra page index.
