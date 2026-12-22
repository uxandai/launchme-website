import type { Dict } from "./en";

export const pl: Dict = {
  meta: {
    title: "launchme: wszystkie gry w jednym launcherze",
    description:
      "Darmowy, otwarty launcher gier na Windows, Linuksa i macOS. Steam, GOG, Epic, Xbox i inne sklepy w jednej bibliotece, na telewizorze albo przy biurku. Natywny C++, bez Electrona.",
    imageAlt: "launchme na telewizorze: rząd gier na tle grafiki tej wybranej",
  },
  nav: { label: "Główna", skip: "Przejdź do treści", download: "Pobierz", language: "English", languageLabel: "Switch to English" },
  hero: {
    lead: "Wszystkie Twoje gry w jednym launcherze. Na Windowsie, Linuksie i Macu.",
    download: { windows: "Pobierz na Windows", linux: "Pobierz na Linuksa", macos: "Pobierz na Maca", other: "Zobacz pliki do pobrania" },
    also: "Inne systemy:",
    free: "Za darmo, z otwartym kodem",
    switchLabel: "Pokaż aplikację",
    tv: "Na telewizorze",
    window: "W oknie",
    tvAlt: "Tryb TV: Phantom Blade Zero na całym ekranie, na dole rząd kafelków z grami",
    windowAlt: "Okno na pulpicie: sklepy na pasku bocznym, ściana okładek, a po prawej wybrana gra",
  },
  library: {
    title: "Wszystkie sklepy, jedna biblioteka",
    text: "Twoje gry stoją obok siebie, niezależnie od tego, skąd są. Te z GOG, Epic, Amazona i itch.io zainstalujesz bez aplikacji tych sklepów.",
    native: "Na Linuksie i Macu launchme najpierw szuka wersji natywnej. Gdy jej nie ma, uruchamia grę z Windows przez Protona albo Wine.",
    storesLabel: "Co trafia do biblioteki",
    stores: ["Steam", "GOG", "Epic Games", "Xbox", "Battle.net", "Ubisoft Connect", "EA", "Amazon Games", "itch.io", "Prism Launcher", "Emulatory", "Własne foldery"],
    alt: "Biblioteka jako lista: po lewej plakat Hades II, po prawej szczegóły gry",
  },
  looks: {
    title: "Wybierz swój ekran główny",
    text: "Tryb TV ma siedem układów pod pada i własne dźwięki. Okno na pulpicie ma 17 motywów kolorystycznych. Oba mogą być ciemne lub jasne, z rogami zaokrąglonymi albo kwadratowymi.",
    switchLabel: "Układy ekranu głównego",
    items: {
      psfive: { name: "PSfive", alt: "Układ PSfive: na górze zakładki i małe kafelki, niżej logo gry i przycisk Graj" },
      xmb: { name: "XMB", alt: "Układ XMB: kolekcje w poziomie, gry z wybranej kolekcji w pionie" },
      metro: { name: "Metro", alt: "Układ Metro: duże kolorowe kafelki, tutaj po jednym na konsolę" },
    },
  },
  stores: {
    title: "Znajdź coś do zagrania",
    switchLabel: "Zakładki sklepu",
    items: {
      deals: {
        name: "Promocje",
        text: "Gry za darmo na zawsze, rozdania i przeceny ze Steama, GOG, Epic, itch.io i innych sklepów. Wszystko na jednej stronie.",
        alt: "Zakładka Promocje: gry, które są teraz za darmo, z przekreślonymi cenami",
      },
      launchers: {
        name: "Launchery",
        text: "Potrzebujesz jednak aplikacji sklepu, emulatora albo grania z chmury? Zainstalujesz je stąd.",
        alt: "Zakładka Launchery: kafelki Steam, GOG Galaxy, Epic, EA, Ubisoft, Battle.net, Rockstar i innych",
      },
      recomps: {
        name: "Recompy",
        text: "Gry z konsol przeniesione na PC. Wrzucasz obraz własnej płyty lub kartridża, a launchme go sprawdza, instaluje port i dodaje grę do biblioteki.",
        alt: "Instalator recompów: duża płyta z przerywaną obwódką czeka na obraz płyty gracza",
      },
      switch: {
        name: "Switch",
        text: "Na Macu zrobisz z własnej gry ze Switcha zwykłą aplikację. Potrzebujesz swojej kopii gry i kluczy ze swojej konsoli, launchme ich nie dostarcza. To eksperyment: wymaga macOS 26.6 i Xcode 27 lub nowszych.",
        alt: "Zakładka Switch na Macu: lista gier, które według zgłoszeń działają, i wiersz do wyszukania tych, które już masz",
      },
    },
  },
  downloads: {
    title: "Wszystkie pobierania na jednym ekranie",
    text: "Widzisz, co się instaluje, jak szybko idzie i co czeka w kolejce. Możesz wstrzymać, zmienić kolejność albo popatrzeć, jak kręci się płyta.",
    switchLabel: "Kolory",
    dark: "Ciemny",
    light: "Jasny",
    alt: "Pobieranie: obracająca się płyta, kolejne kroki instalacji, wykres prędkości i następna gra w kolejce",
  },
  boxes: {
    title: "Pudełko i to, co było w środku",
    text: "Wskaż foldery z ROM-ami, a launchme sam znajdzie emulatory. Widok Big Box pokazuje każdą grę w 3D, razem z jej płytą, kartridżem, kartą albo dyskietką.",
    switchLabel: "Nośnik",
    media: { disc: "Płyta", cartridge: "Kartridż", card: "Karta", floppy: "Dyskietka" },
    turn: "Obróć pudełko",
    hint: "Narysowane na potrzeby tej strony. Przeciągnij, żeby obrócić.",
    boxAlt: "Pudełko z grą w 3D:",
  },
  friends: {
    title: "Zobacz, kto teraz gra",
    text: "Znajomi ze Steama, Xboksa i Epic są na jednej liście. Ze znajomymi ze Steama porozmawiasz, a jeśli gra na to pozwala, od razu do nich dołączysz.",
    alt: "Mały panel znajomych nad dolnym paskiem, z przyciskiem Dołącz przy osobie grającej w Hades II",
  },
  game: {
    title: "Wszystko o grze na jednej stronie",
    alt: "Strona gry Lies of P: przycisk instalacji, opis, osiągnięcia i czas przejścia",
    items: [
      { name: "Mody", text: "ReShade, OptiScaler i DLSS: na Windows, a na Linuksie w grach przez Protona." },
      { name: "Klatki", text: "Licznik FPS i ogranicznik, o ile pozwalają na to system i gra." },
      { name: "Zapisy", text: "Kopia po każdej sesji, także z emulatorów. Przywrócisz dowolną." },
      { name: "Muzyka z gier", text: "Odtwarzaj soundtracki ze Steama albo znajdź muzykę z gry na YouTubie." },
      { name: "Właściwości", text: "Okładki, opisy, opcje uruchamiania i skrypty. Zmienisz, co chcesz." },
      { name: "Asystent", text: "Opcjonalna postać, która zna Twoją bibliotekę. Działa z modelami Gemini, Claude i Grok albo z lokalną Ollamą." },
    ],
  },
  get: {
    title: "Pobierz launchme",
    version: "Wersja",
    installer: "Instalator",
    zip: "Zip, bez instalacji",
    appimage: "AppImage",
    macZip: "Pobierz zip",
    windows: { name: "Windows", text: "Windows 10 i 11." },
    linux: { name: "Linux", text: "Jeden plik na PC, Steam Decka i inne handheldy. Wersja eksperymentalna." },
    macos: {
      name: "macOS",
      text: "Apple silicon, macOS 14 lub nowszy. Wersja eksperymentalna.",
      soon: "W tym wydaniu nie ma jeszcze wersji na Maca.",
      open: "Jak otworzyć ją za pierwszym razem",
      why: "Aplikacja nie ma podpisu Apple, więc macOS blokuje pierwsze uruchomienie.",
    },
    note: "Buduję launchme z agentami AI i sam używam go codziennie. Gdy coś nie działa, daj znać na",
    or: "albo na",
  },
  footer: {
    label: "Odnośniki projektu",
    links: { source: "Kod źródłowy", changelog: "Lista zmian", releases: "Wszystkie wydania", sdk: "SDK wtyczek", license: "Licencja GPL-3.0" },
    legal:
      "launchme nie jest związany z żadnym sklepem ani producentem konsol. Nie zawiera gier, ROM-ów, plików BIOS ani kluczy. Grafiki z gier należą do ich właścicieli. Katalog recompów pochodzi z RecompLaunchera (autor: Ripalda), a gry ze Switcha buduje nxnative.",
  },
};
