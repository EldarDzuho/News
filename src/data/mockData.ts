export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  date: string;
}

export const categories = [
  "Svijet",
  "Balkan",
  "Ekonomija",
  "Tehnologija",
  "Sport",
] as const;

export const categoryColors: Record<string, string> = {
  Svijet: "bg-category-svijet",
  Balkan: "bg-category-balkan",
  Ekonomija: "bg-category-ekonomija",
  Tehnologija: "bg-category-tehnologija",
  Sport: "bg-category-sport",
};

export const categorySlugs: Record<string, string> = {
  Svijet: "svijet",
  Balkan: "balkan",
  Ekonomija: "ekonomija",
  Tehnologija: "tehnologija",
  Sport: "sport",
};

export const slugToCategory: Record<string, string> = {
  svijet: "Svijet",
  balkan: "Balkan",
  ekonomija: "Ekonomija",
  tehnologija: "Tehnologija",
  sport: "Sport",
};

export const featuredArticle: Article = {
  id: 1,
  title: "Lideri EU postigli istorijski dogovor o klimatskim promjenama",
  excerpt:
    "Na samitu u Briselu postignut je dogovor o smanjenju emisija ugljičnog dioksida za 60 posto do 2035. godine. Dogovor uključuje novi fond za podršku zemljama u razvoju u tranziciji ka zelenoj ekonomiji.",
  content:
    "Na samitu u Briselu postignut je dogovor o smanjenju emisija ugljičnog dioksida za 60 posto do 2035. godine. Dogovor uključuje novi fond za podršku zemljama u razvoju u tranziciji ka zelenoj ekonomiji.\n\nPrema riječima predsjednice Evropske komisije, ovaj sporazum predstavlja prekretnicu u borbi protiv klimatskih promjena. \"Ovo je najambiciozniji klimatski paket koji je Evropa ikada usvojila\", izjavila je na konferenciji za novinare.\n\nFond od 100 milijardi eura bit će dostupan zemljama u razvoju za finansiranje projekata obnovljive energije, energetske efikasnosti i prilagodbe klimatskim promjenama. Zemlje članice EU obavezale su se na postepeno ukidanje subvencija za fosilna goriva do 2030. godine.\n\nAnalitičari ocjenjuju da će ovaj dogovor imati dalekosežne posljedice na globalnu klimatsku politiku i mogao bi podstaći druge velike emitere da pojačaju svoje napore.",
  category: "Svijet",
  image: "https://picsum.photos/seed/featured/1200/600",
  date: "16. april 2026.",
};

export const secondaryFeatured: Article[] = [
  {
    id: 2,
    title: "Nova investicija u obnovljive izvore energije na Balkanu",
    excerpt:
      "Evropska banka za obnovu i razvoj odobrila je 500 miliona eura za projekte solarne energije.",
    content:
      "Evropska banka za obnovu i razvoj odobrila je 500 miliona eura za projekte solarne energije u zemljama zapadnog Balkana. Projekti će obuhvatiti izgradnju solarnih parkova u Bosni i Hercegovini, Srbiji i Crnoj Gori.\n\nOva investicija je dio šireg plana za energetsku tranziciju regiona, koji predviđa smanjenje zavisnosti od uglja i povećanje udjela obnovljivih izvora u energetskom miksu na 40 posto do 2030. godine.\n\nPredstavnici EBRD-a istakli su da će projekti stvoriti hiljade novih radnih mjesta i doprinijeti smanjenju zagađenja zraka koje je jedan od najvećih ekoloških problema u regionu.",
    category: "Ekonomija",
    image: "https://picsum.photos/seed/energy/600/400",
    date: "16. april 2026.",
  },
  {
    id: 3,
    title: "Reprezentacija BiH ostvarila veliku pobjedu u kvalifikacijama",
    excerpt:
      "Fudbalska reprezentacija Bosne i Hercegovine pobijedila je rezultatom 3:1 u gostima.",
    content:
      "Fudbalska reprezentacija Bosne i Hercegovine ostvarila je izuzetno važnu pobjedu rezultatom 3:1 u gostima u okviru kvalifikacija za Svjetsko prvenstvo 2028.\n\nGolove za BiH postigli su Edin Džeko u 23. minuti, Amer Gogić u 55. i Smail Prevljak u 78. minuti. Domaćin je uspio smanjiti rezultat u 67. minuti iz jedanaesterca.\n\nSelektor reprezentacije izjavio je nakon utakmice da je izuzetno ponosan na igrače. \"Pokazali smo karakter i kvalitet. Ova pobjeda nas stavlja u odličnu poziciju za plasman na Svjetsko prvenstvo\", rekao je na konferenciji za novinare.",
    category: "Sport",
    image: "https://picsum.photos/seed/sport/600/400",
    date: "15. april 2026.",
  },
  {
    id: 4,
    title: "Novi zakon o digitalizaciji javne uprave stupio na snagu",
    excerpt:
      "Građani će uskoro moći obavljati većinu administrativnih poslova putem interneta.",
    content:
      "Novi zakon o digitalizaciji javne uprave stupio je na snagu i predviđa da građani u narednih 18 mjeseci dobiju mogućnost elektronskog obavljanja svih administrativnih poslova.\n\nZakon uključuje uvođenje elektronskog potpisa, digitalnih ličnih dokumenata i jedinstvenog portala za građane. Svi javni servisi bit će dostupni putem mobilne aplikacije i web portala.\n\nMinistar za informaciono društvo izjavio je da će digitalizacija značajno smanjiti gužve u šalter salama i korupciju, te ubrzati administrativne procese za građane i poslovne subjekte.",
    category: "Balkan",
    image: "https://picsum.photos/seed/digital/600/400",
    date: "15. april 2026.",
  },
];

export const articles: Article[] = [
  {
    id: 5,
    title: "Vještačka inteligencija mijenja način rada u medicini",
    excerpt:
      "Novi AI sistemi pomažu ljekarima u dijagnostici bolesti sa tačnošću većom od 95 posto.",
    content:
      "Novi AI sistemi pomažu ljekarima u dijagnostici bolesti sa tačnošću većom od 95 posto. Klinički centri širom Evrope počinju primjenjivati ovu tehnologiju u svakodnevnoj praksi.\n\nIstraživanje objavljeno u prestižnom medicinskom časopisu pokazalo je da AI algoritmi mogu detektovati rane znakove karcinoma, dijabetesa i kardiovaskularnih bolesti sa značajno većom tačnošću od tradicionalnih metoda dijagnostike.\n\nLjekari naglašavaju da AI neće zamijeniti doktore, već im služiti kao moćan dijagnostički alat koji ubrzava proces postavljanja dijagnoze i omogućava ranije otkrivanje bolesti.",
    category: "Tehnologija",
    image: "https://picsum.photos/seed/ai/600/400",
    date: "15. april 2026.",
  },
  {
    id: 6,
    title: "Cijene nekretnina u Sarajevu bilježe blagi pad",
    excerpt:
      "Nakon godina konstantnog rasta, tržište nekretnina počinje da se stabilizuje.",
    content:
      "Nakon godina konstantnog rasta, tržište nekretnina u Sarajevu počinje da se stabilizuje. Prosječne cijene stanova pale su za 3 posto u prvom kvartalu 2026. godine.\n\nAnalitičari iz agencija za nekretnine smatraju da je pad cijena posljedica povećane ponude novih stanova, rasta kamatnih stopa na stambene kredite i smanjene potražnje od strane dijaspore.\n\nUprkos padu, cijene su i dalje značajno više nego prije pet godina. Prosječna cijena kvadratnog metra u centru Sarajeva iznosi oko 3.500 KM.",
    category: "Ekonomija",
    image: "https://picsum.photos/seed/real-estate/600/400",
    date: "14. april 2026.",
  },
  {
    id: 7,
    title: "Srbija i Hrvatska potpisale novi sporazum o saradnji",
    excerpt:
      "Sporazum uključuje oblasti trgovine, obrazovanja i kulturne razmjene.",
    content:
      "Srbija i Hrvatska potpisale su sveobuhvatni sporazum o saradnji koji uključuje oblasti trgovine, obrazovanja i kulturne razmjene. Sporazum su potpisali ministri vanjskih poslova obje zemlje.\n\nSporazum predviđa olakšavanje prekogranične trgovine, zajedničke obrazovne projekte i programe kulturne razmjene. Poseban naglasak stavljen je na saradnju u oblasti nauke i tehnologije.\n\nAnalitičari ocjenjuju da ovaj sporazum predstavlja značajan korak ka normalizaciji odnosa između dvije zemlje i mogao bi pozitivno uticati na stabilnost cijelog regiona.",
    category: "Balkan",
    image: "https://picsum.photos/seed/balkan/600/400",
    date: "14. april 2026.",
  },
  {
    id: 8,
    title: "NBA liga: Jokić postigao novi triple-double rekord",
    excerpt:
      "Nikola Jokić nastavio je dominantnu sezonu sa još jednim impresivnim nastupom.",
    content:
      "Nikola Jokić nastavio je svoju dominantnu sezonu postizanjem novog triple-double rekorda u NBA ligi. Srpski centar zabilježio je 35 poena, 17 skokova i 15 asistencija u pobjedi Denver Nuggetsa.\n\nOvim nastupom Jokić je prestigao rekord za broj triple-double učinaka u jednoj sezoni koji je ranije držao Russell Westbrook. Treneri i igrači širom lige odaju priznanje Jokićevom izuzetnom talentu.\n\n\"On je jednostavno najbolji igrač na svijetu u ovom trenutku\", izjavio je trener protivničkog tima nakon utakmice.",
    category: "Sport",
    image: "https://picsum.photos/seed/nba/600/400",
    date: "14. april 2026.",
  },
  {
    id: 9,
    title: "UN upozorava na humanitarnu krizu u istočnoj Africi",
    excerpt:
      "Milioni ljudi suočavaju se sa nestašicom hrane i vode zbog dugotrajne suše.",
    content:
      "Ujedinjene nacije upozorile su na rastući humanitarnu krizu u istočnoj Africi gdje se milioni ljudi suočavaju sa nestašicom hrane i vode zbog dugotrajne suše.\n\nPrema posljednjim izvještajima UN-a, preko 20 miliona ljudi u Etiopiji, Somaliji i Keniji potrebna je hitna humanitarna pomoć. Suša koja traje već treću godinu uništila je usjeve i stoku, ostavljajući zajednice bez osnovnih sredstava za život.\n\nUN je pozvao međunarodnu zajednicu da hitno osigura dodatna sredstva za humanitarnu pomoć, upozoravajući da bez brze akcije situacija može prerasti u katastrofu biblijskih razmjera.",
    category: "Svijet",
    image: "https://picsum.photos/seed/africa/600/400",
    date: "13. april 2026.",
  },
  {
    id: 10,
    title: "Evropska svemirska agencija planira novu misiju na Mars",
    excerpt:
      "Misija bi trebala biti lansirana 2028. godine s ciljem istraživanja mogućnosti života.",
    content:
      "Evropska svemirska agencija (ESA) objavila je planove za novu misiju na Mars koja bi trebala biti lansirana 2028. godine. Cilj misije je istraživanje mogućnosti prošlog ili sadašnjeg života na Crvenoj planeti.\n\nMisija će uključivati napredni rover opremljen najnovijim instrumentima za analizu tla i atmosfere Marsa. Rover će biti sposoban bušiti do dva metra ispod površine u potrazi za tragovima mikrobiološkog života.\n\nBudžet misije procijenjen je na 1.5 milijardi eura, a u projektu učestvuju naučnici iz 15 evropskih zemalja.",
    category: "Tehnologija",
    image: "https://picsum.photos/seed/mars/600/400",
    date: "13. april 2026.",
  },
  {
    id: 11,
    title: "Turizam u BiH bilježi rekordan rast u prvom kvartalu",
    excerpt:
      "Broj turista porastao je za 25 posto u poređenju sa istim periodom prošle godine.",
    content:
      "Turizam u Bosni i Hercegovini bilježi rekordan rast u prvom kvartalu 2026. godine. Broj turista porastao je za 25 posto u poređenju sa istim periodom prošle godine.\n\nSarajevo, Mostar i Trebinje privlače najveći broj posjetilaca. Posebno je primijećen rast broja turista iz azijskih zemalja, naročito Južne Koreje i Japana, što stručnjaci povezuju sa rastućom popularnošću bosanskohercegovačke kulture i gastronomije na društvenim mrežama.\n\nMinistarstvo turizma najavilo je dodatna ulaganja u turističku infrastrukturu i promociju BiH kao turističke destinacije.",
    category: "Ekonomija",
    image: "https://picsum.photos/seed/tourism/600/400",
    date: "13. april 2026.",
  },
  {
    id: 12,
    title: "Crna Gora otvorila novo poglavlje u pregovorima s EU",
    excerpt:
      "Otvaranje novog poglavlja označava značajan korak ka evropskim integracijama.",
    content:
      "Crna Gora je otvorila novo poglavlje u pristupnim pregovorima s Evropskom unijom, što označava značajan korak ka punopravnom članstvu. Otvoreno je poglavlje 27 koje se odnosi na životnu sredinu.\n\nEvropski komesar za proširenje pohvalio je napredak Crne Gore i istakao da zemlja nastavlja sa reformama potrebnim za članstvo u EU. \"Crna Gora pokazuje da je moguće ostvariti napredak i u teškim vremenima\", izjavio je na ceremoniji otvaranja poglavlja.\n\nCrna Gora je započela pristupne pregovore 2012. godine i dosad je otvorila ukupno 33 od 35 pregovaračkih poglavlja.",
    category: "Balkan",
    image: "https://picsum.photos/seed/montenegro/600/400",
    date: "12. april 2026.",
  },
];

export const latestArticles: Article[] = [
  {
    id: 101,
    title: "Pao snijeg na planinama iznad Sarajeva",
    excerpt: "Neočekivane padavine iznenadile su građane i planinare na Bjelašnici i Igmanu.",
    content: "Neočekivane snježne padavine iznenadile su građane i planinare na planinama iznad Sarajeva. Na Bjelašnici je palo oko 15 centimetara snijega, dok je na Igmanu zabilježeno 10 centimetara.\n\nMeteorološki zavod BiH izdao je upozorenje za vozače koji putuju planinskim putevima. Savjetuje se oprez i korištenje zimske opreme na dionicama iznad 1.000 metara nadmorske visine.\n\nPlaninarski domovi na Bjelašnici izvijestili su o povećanom broju posjetilaca koji su iskoristili priliku za neočekivano proljetno skijanje.",
    category: "Balkan",
    image: "https://picsum.photos/seed/snow/600/400",
    date: "16. april 2026.",
  },
  {
    id: 102,
    title: "Nova linija tramvaja počinje s radom u maju",
    excerpt: "Gradska uprava najavila je pokretanje nove tramvajske linije koja će povezati centar s novim stambenim naseljima.",
    content: "Gradska uprava Sarajeva najavila je pokretanje nove tramvajske linije koja će početi s radom 1. maja. Linija će povezati centar grada s novim stambenim naseljima na periferiji.\n\nNova linija predviđa 12 stanica i ukupnu dužinu od 8 kilometara. Tramvaji će saobraćati svakih 10 minuta u špicu i svakih 15 minuta van špice.\n\nGradonačelnik je izjavio da je ovo dio šireg plana modernizacije javnog prevoza koji uključuje i nabavku novih niskopodnih tramvaja.",
    category: "Balkan",
    image: "https://picsum.photos/seed/tram/600/400",
    date: "16. april 2026.",
  },
  {
    id: 103,
    title: "Minimalna plata u FBiH raste na 700 KM",
    excerpt: "Vlada Federacije BiH usvojila je odluku o povećanju minimalne plate sa 619 na 700 KM.",
    content: "Vlada Federacije Bosne i Hercegovine usvojila je odluku o povećanju minimalne plate sa dosadašnjih 619 na 700 konvertibilnih maraka, počevši od jula 2026. godine.\n\nPremijer FBiH izjavio je da je ovo povećanje rezultat dugotrajnih pregovora sa sindikatima i poslodavcima. \"Svjesni smo da je 700 KM i dalje nedovoljno za dostojanstven život, ali ovo je značajan korak u pravom smjeru\", rekao je.\n\nSindikati su pozdravili odluku, ali naglasili da će nastaviti insistirati na daljem povećanju koje bi pratilo rast troškova života.",
    category: "Ekonomija",
    image: "https://picsum.photos/seed/salary/600/400",
    date: "16. april 2026.",
  },
  {
    id: 104,
    title: "Koncert Dine Merlina rasprodat za 15 minuta",
    excerpt: "Sve ulaznice za veliki koncert na Koševu rasprodane su u rekordnom roku.",
    content: "Sve ulaznice za veliki koncert Dine Merlina na stadionu Koševo rasprodane su za svega 15 minuta od početka prodaje. Koncert je zakazan za 20. juni 2026. godine.\n\nOrganizatori su saopštili da je prodato 35.000 ulaznica i da razmišljaju o dodavanju još jednog koncertnog datuma zbog ogromnog interesovanja. Online sistem za prodaju ulaznica doživio je opterećenje kakvo nije zabilježeno ranije.\n\nDino Merlin najavio je da će ovaj koncert biti poseban jer će predstaviti pjesme s novog albuma koji izlazi u maju.",
    category: "Balkan",
    image: "https://picsum.photos/seed/concert/600/400",
    date: "16. april 2026.",
  },
  {
    id: 105,
    title: "Otvorena nova fabrika u Zenici, 200 radnih mjesta",
    excerpt: "Njemačka kompanija otvorila je proizvodni pogon za auto-dijelove koji će zaposliti 200 radnika.",
    content: "Njemačka kompanija otvorila je novi proizvodni pogon za auto-dijelove u industrijskoj zoni Zenica. Fabrika će zaposliti 200 radnika u prvoj fazi, s planom proširenja na 500 zaposlenih do 2028. godine.\n\nInvesticija vrijedna 30 miliona eura rezultat je višemjesečnih pregovora između općinskih vlasti i investitora. Fabrika će proizvoditi komponente za električna vozila namijenjene evropskom tržištu.\n\nPremijer je na svečanom otvorenju izjavio da ovakve investicije pokazuju da BiH postaje sve atraktivnija destinacija za strane ulagače.",
    category: "Ekonomija",
    image: "https://picsum.photos/seed/factory/600/400",
    date: "16. april 2026.",
  },
  {
    id: 106,
    title: "Učenici iz BiH osvojili medalje na olimpijadi iz matematike",
    excerpt: "Bosanskohercegovački tim osvojio je dvije srebrne i jednu bronzanu medalju na međunarodnom takmičenju.",
    content: "Tim učenika iz Bosne i Hercegovine osvojio je dvije srebrne i jednu bronzanu medalju na Balkanskoj matematičkoj olimpijadi održanoj u Atini.\n\nSrebrene medalje osvojili su učenici Prve bošnjačke gimnazije iz Sarajeva, dok je bronzanu medalju osvojio učenik Gimnazije iz Banja Luke. Mentori tima izrazili su veliko zadovoljstvo rezultatima.\n\n\"Ovi rezultati pokazuju da u BiH imamo izuzetno talentovane mlade ljude koji mogu konkurisati najboljima u regionu\", izjavio je voditelj tima. Tim se sada priprema za Međunarodnu matematičku olimpijadu koja će se održati u julu.",
    category: "Balkan",
    image: "https://picsum.photos/seed/math/600/400",
    date: "16. april 2026.",
  },
];

export const latestNews = latestArticles.map((a) => ({
  id: a.id,
  title: a.title,
  date:
    a.id === 101
      ? "Prije 30 minuta"
      : a.id === 102
        ? "Prije 1 sat"
        : a.id === 103
          ? "Prije 2 sata"
          : a.id === 104
            ? "Prije 3 sata"
            : a.id === 105
              ? "Prije 4 sata"
              : "Prije 5 sati",
}));

export const mostRead: { id: number; title: string; views: string }[] = [
  {
    id: 1,
    title: "Lideri EU postigli istorijski dogovor o klimatskim promjenama",
    views: "15.240",
  },
  {
    id: 3,
    title: "Reprezentacija BiH ostvarila veliku pobjedu u kvalifikacijama",
    views: "12.870",
  },
  {
    id: 6,
    title: "Cijene nekretnina u Sarajevu bilježe blagi pad",
    views: "9.450",
  },
  {
    id: 5,
    title: "Vještačka inteligencija mijenja način rada u medicini",
    views: "8.320",
  },
  {
    id: 11,
    title: "Turizam u BiH bilježi rekordan rast u prvom kvartalu",
    views: "7.190",
  },
];

/** All articles combined in one list (for lookups). */
export const allArticles: Article[] = [
  featuredArticle,
  ...secondaryFeatured,
  ...articles,
  ...latestArticles,
];

export function getArticleById(id: number): Article | undefined {
  return allArticles.find((a) => a.id === id);
}

export function getArticlesByCategory(category: string): Article[] {
  return allArticles.filter((a) => a.category === category);
}
