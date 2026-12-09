# Portfolio — Jakub Sterczewski

Statyczna wizytówka. Bez backendu, bez bazy danych — `npm run build` produkuje katalog
`dist/`, który wrzucasz na swój serwer.

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # podgląd produkcyjnego builda
```

## Gdzie co zmienić

Cała treść strony siedzi w **jednym pliku**: `src/data/portfolio.ts`.
Komponenty nie zawierają żadnych danych — karty, filtry, liczniki i przyciski
w modalu generują się z tego pliku.

| Chcesz zmienić | Edytuj |
| --- | --- |
| Dodać / opisać projekt (i jego podstronę) | tablica `projects` |
| Przenieść projekt na górę strony | `featured: true` |
| Certyfikaty, języki, edukacja, umiejętności | `certifications`, `languages`, `education`, `skillGroups` |
| Repozytoria uczelniane | `coursework` |
| Nagłówek hero, bio, linki, e-mail | `profile` |
| Klucz formularza kontaktowego | `WEB3FORMS_ACCESS_KEY` |

### Dodanie projektu

Jeden obiekt w tablicy `projects`. Przyciski w modalu pojawiają się **tylko** dla
linków, które faktycznie podasz:

```ts
{
  id: 'nazwa-projektu',
  title: 'Nazwa projektu',
  hook: 'Jedno zdanie na kartę.',
  category: 'web',            // 'web' | 'gamedev' | 'systems'
  featured: true,             // pominięte -> trafia do archiwum
  status: 'in-progress',      // 'shipped' | 'in-progress' | 'archived'
  startedAt: '2021-04',       // 'YYYY' albo 'YYYY-MM'
  endedAt: 'present',         // 'YYYY', 'YYYY-MM', 'present', albo pomiń
  context: 'Commission',      // opcjonalna etykieta na karcie
  facts: [{ label: 'Role', value: 'Solo' }], // dodatkowe wiersze w tabelce
  overview: 'Dwa–trzy zdania w modalu.',
  highlights: ['Konkret techniczny', 'Drugi konkret'],
  stack: ['React', 'TypeScript'],
  links: {
    live: 'https://...',      // -> przycisk "Live site"
    github: 'https://...',    // -> przycisk "Source code"
    youtube: 'https://...',   // -> osadzony odtwarzacz w modalu
    figma: 'https://...',     // -> przycisk "Figma design"
  },
  privateSource: true,        // brak githuba -> "Private source" zamiast pustki
  image: '/thumbs/plik.jpg',  // zdjęcie z /public
  diagram: ['ASCII schemat'], // szeroki schemat w modalu (projekty bez UI)
  stages: ['Next.js', 'Redis'],// pionowy łańcuch etapów na karcie
}
```

### Ikonki technologii

Nazwy ze `stack`, `stages` i `skillGroups` są automatycznie mapowane na logotypy
([simple-icons](https://simpleicons.org)) w `src/components/TechIcon.tsx`.
Sufiksy wersji są obcinane, więc `React 19` trafia na ikonę React bez dodatkowego
wpisu. Nazwa bez logotypu (np. „Rule engine", „Level Design") dostaje neutralny
znacznik — nic się nie psuje. Żeby dodać mapowanie, dopisz wpis do `ICONS`.

### Daty i czas trwania

`startedAt` / `endedAt` sterują etykietą okresu **i** wyliczanym czasem trwania
(`src/lib/period.ts`). Czas trwania pokazuje się tylko wtedy, gdy znasz miesiąc
rozpoczęcia — przy samym roku wyświetla się sam zakres, żeby nie podawać liczby,
której nie da się obronić. `endedAt: 'present'` liczy do dziś („5 years 8 months
and counting") i aktualizuje się samo.

## Podstrony projektów

Każdy projekt ma własny adres: `/projects/<id>`, gdzie `id` to pole `id` z
`portfolio.ts`. Kliknięcie w kartę (na stronie głównej i w archiwum) prowadzi na
tę podstronę — nie ma już modala.

Routing obsługuje `src/router.tsx` (~120 linii, bez react-routera). Linki są
prawdziwymi `<a>`, więc środkowy przycisk myszy i „otwórz w nowej karcie"
działają normalnie.

`npm run build` uruchamia na końcu `scripts/prerender.mjs`, który tworzy
`dist/projects/<id>/index.html` dla każdego projektu — z własnym `<title>`,
opisem i tagami Open Graph. Dzięki temu:

- wklejony link do projektu ładnie się rozwija na LinkedIn, Slacku i Discordzie,
- wyszukiwarka widzi właściwy tytuł i opis zamiast jednego dla całej strony,
- wejście bezpośrednio na `/projects/...` trafia na realny plik, więc serwer nie
  potrzebuje nawet przepisywania URL-i dla tych ścieżek.

Skrypt czyta `src/data/portfolio.ts` tekstowo, więc nie wymaga osobnej
kompilacji. Jeśli kiedyś przestanie znajdować projekty, przerwie build
komunikatem zamiast po cichu wgrać niepełny katalog.

## Formularz kontaktowy

Działa bez backendu przez [Web3Forms](https://web3forms.com):

1. Załóż darmowy access key (podajesz tylko swój e-mail).
2. Wklej go w `WEB3FORMS_ACCESS_KEY` w `src/data/portfolio.ts`.

Dopóki klucza nie ma, przycisk „Send message" jest nieaktywny i pod formularzem
wyświetla się informacja, żeby napisać bezpośrednio na maila. Formularz ma
przełącznik intencji (rekrutacja / zlecenie), który trafia do tematu wiadomości,
oraz honeypot na boty.

## Grafiki

`public/thumbs/` zawiera klatki pobrane z Twoich filmów na YouTube — prawdziwe
zrzuty Twoich projektów, nie stocki. Żeby dodać kolejne:

```bash
curl -L -o public/thumbs/<VIDEO_ID>.jpg https://i.ytimg.com/vi/<VIDEO_ID>/maxresdefault.jpg
```

Projekty bez UI (infrastruktura, kolejki, API) zamiast zdjęcia dostają własny
schemat architektury — pole `diagram`.

### Logo

W `src/components/Nav.tsx` jest komponent `Logo()` z tymczasowym monogramem „JS".
Po wrzuceniu pliku do `public/` podmień jego zawartość na:

```tsx
<img src="/logo.svg" alt="" className="h-7 w-7" />
```

Pamiętaj też o `public/favicon.svg`.

### CV do pobrania

Wrzuć PDF jako `public/cv/JakubSterczewskiCV.pdf` — ścieżka jest już ustawiona
w `profile.cv`.

## Wdrożenie na własny serwer

```bash
npm ci
npm run build
# skopiuj zawartość dist/ do katalogu serwowanego przez serwer
```

Strona jest SPA bez routera, więc nie wymaga przepisywania URL-i. Przykład Nginx:

```nginx
server {
    listen 80;
    server_name twojadomena.pl;
    root /var/www/portfolio;
    index index.html;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Jeśli serwujesz z podkatalogu (np. `twojadomena.pl/portfolio/`), ustaw
`base: '/portfolio/'` w `vite.config.ts` i przebuduj.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react ·
simple-icons.
Fonty (Inter, JetBrains Mono) są bundlowane lokalnie przez `@fontsource` — strona
nie wykonuje żadnych zapytań do zewnętrznych hostów poza osadzonym odtwarzaczem
YouTube w modalu.
