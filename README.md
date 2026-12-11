# Portfolio - Jakub Sterczewski

Moja wizytówka: projekty, nad którymi pracowałem, z opisem tego, co w każdym z
nich było faktycznie trudne. Strona jest w całości statyczna - `npm run build`
produkuje katalog `dist/`, który leży na zwykłym serwerze. Bez backendu i bez
bazy danych.

**Na żywo:** każdy projekt ma własny adres `/projects/<id>`, więc link da się
wkleić i rozwija się poprawnie na LinkedIn czy Slacku.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS 4 · React Router 7 ·
framer-motion · lucide-react + simple-icons

Formularz kontaktowy chodzi przez [Web3Forms](https://web3forms.com), czyli też
bez własnego serwera.

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # podgląd produkcyjnego builda
```

Formularz kontaktowy potrzebuje darmowego klucza z web3forms.com w
`.env.local`:

```
VITE_WEB3FORMS_ACCESS_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

Bez klucza strona działa normalnie, a formularz odsyła do adresu e-mail.

## Jak to jest poskładane

- `src/pages/projects/<id>/` - jeden folder na projekt: `meta.ts` (tytuł,
  stack, linki, zdjęcie - to czytają karty, filtry i prerender) oraz
  `page.tsx`, czyli opis projektu pisany jako zwykły JSX wewnątrz wspólnego
  komponentu `ProjectPage`. Dowolny układ: akapity, panele, figury, diagram,
  własny komponent.
- `src/components/project/body.tsx` - gotowe klocki do opisów: `Prose`,
  `Panel`, `Notes`, `Steps`, `Facts`, `Figure`, `Diagram`, `Callout`, `Split`.
  Nie trzeba ich używać.
- `src/data/portfolio.ts` - wszystko, co nie jest projektem: profil, stack,
  edukacja, certyfikaty, repozytoria uczelniane.
- `scripts/prerender.mjs` - po buildzie zapisuje osobny plik HTML dla każdego
  projektu, z własnym tytułem i tagami Open Graph, żeby crawlery i podglądy
  linków nie dostawały pustego SPA.

Dodanie projektu to nowy folder z `meta.ts` i `page.tsx` oraz jedna linijka
w `src/pages/projects/index.ts` - reszta (karta, filtr, prev/next, meta-tagi,
prerenderowany HTML) dzieje się sama.

## Wdrożenie

Skopiuj zawartość `dist/` do katalogu serwowanego przez serwer. Podstrony
projektów są prerenderowane, więc trafiają na prawdziwe pliki; dla pozostałych
ścieżek serwer powinien zwracać `index.html`:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
