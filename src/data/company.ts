import type { Localized } from '../i18n/types'

const MAP_QUERY = encodeURIComponent('Ogrodowa 17, 91-065 Łódź')

/** Dane kontaktowe fikcyjnej firmy LINEA (projekt studencki). */
export const COMPANY = {
  name: 'LINEA Pracownia Architektury',
  shortName: 'LINEA',
  founded: 2012,
  street: 'ul. Ogrodowa 17 (budynek C, II piętro)',
  postalCity: '91-065 Łódź',
  phone: '+48 42 123 45 67',
  phoneHref: 'tel:+48421234567',
  email: 'biuro@linea-architekci.pl',
  /** Mapa Google: osadzenie bez klucza API oraz linki „otwórz” i „wyznacz trasę” (działają też w aplikacji mobilnej). */
  map: {
    embed: `https://maps.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`,
    open: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`,
  },
  /** Dane rejestrowe – fikcyjne, ale w poprawnym formacie (NIP i REGON mają prawidłowe cyfry kontrolne). */
  legal: {
    legalName: 'LINEA Pracownia Architektury sp. z o.o.',
    nip: '725-284-13-17',
    regon: '384527161',
    krs: '0000843127',
    court: {
      pl: 'Sąd Rejonowy dla Łodzi-Śródmieścia w Łodzi, XX Wydział Gospodarczy KRS',
      en: 'District Court for Łódź-Śródmieście in Łódź, 20th Commercial Division of the National Court Register',
    } satisfies Localized,
    capital: { pl: '50 000 zł (wpłacony w całości)', en: 'PLN 50,000 (fully paid up)' } satisfies Localized,
    chamber: {
      pl: 'Architekci prowadzący są członkami Łódzkiej Okręgowej Izby Architektów RP',
      en: 'Our lead architects are members of the Łódź Regional Chamber of Architects',
    } satisfies Localized,
    insurance: {
      pl: 'Obowiązkowe ubezpieczenie OC architektów – suma gwarancyjna 1 mln zł',
      en: 'Mandatory professional liability insurance – cover of PLN 1 million',
    } satisfies Localized,
  },
  hours: {
    pl: [
      ['Poniedziałek – piątek', '9:00 – 17:00'],
      ['Sobota', 'po umówieniu'],
    ],
    en: [
      ['Monday – Friday', '9:00 – 17:00'],
      ['Saturday', 'by appointment'],
    ],
  } satisfies Localized<[string, string][]>,
  social: {
    instagram: 'https://www.instagram.com/',
    linkedin: 'https://www.linkedin.com/',
    facebook: 'https://www.facebook.com/',
  },
}

export const STATS: { value: number; suffix?: string; label: Localized }[] = [
  { value: new Date().getFullYear() - 2012, label: { pl: 'lat doświadczenia', en: 'years of practice' } },
  { value: 186, suffix: '+', label: { pl: 'zrealizowanych projektów', en: 'completed projects' } },
  { value: 48000, suffix: ' m²', label: { pl: 'zaprojektowanej powierzchni', en: 'of designed floor area' } },
  { value: 97, suffix: '%', label: { pl: 'inwestycji w zakładanym budżecie', en: 'of projects delivered on budget' } },
]

/** Historia firmy – oś czasu na podstronie Pracownia. */
export const HISTORY: { year: number; title: Localized; text: Localized }[] = [
  {
    year: 2012,
    title: { pl: 'Początek przy Piotrkowskiej', en: 'Starting out on Piotrkowska Street' },
    text: {
      pl: 'Marta Linde i Tomasz Wierzbicki zakładają pracownię w dwupokojowym biurze w kamienicy. Pierwsze zlecenia to domy jednorodzinne pod Łodzią.',
      en: 'Marta Linde and Tomasz Wierzbicki open the studio in a two-room tenement office. The first commissions are family houses around Łódź.',
    },
  },
  {
    year: 2015,
    title: { pl: 'Pierwszy loft', en: 'The first loft' },
    text: {
      pl: 'Pierwsza adaptacja mieszkania w budynku poprzemysłowym. Od tej pory przebudowy łódzkich fabryk i kamienic stają się specjalnością pracowni.',
      en: 'Our first flat conversion in a post-industrial building. Since then, converting Łódź factories and tenements has become our speciality.',
    },
  },
  {
    year: 2018,
    title: { pl: 'Projektowanie w BIM', en: 'Designing in BIM' },
    text: {
      pl: 'Przechodzimy na projektowanie w modelu BIM i zaczynamy koordynować wszystkie branże w jednym modelu. Do zespołu dołącza Paweł Sadowski.',
      en: 'We switch to BIM and start coordinating all disciplines in a single model. Paweł Sadowski joins the team.',
    },
  },
  {
    year: 2020,
    title: { pl: 'Przeprowadzka do tkalni', en: 'Moving into the weaving mill' },
    text: {
      pl: 'Pracownia przenosi się do odnowionej hali dawnej tkalni przy ul. Ogrodowej. Julia Kmiecik tworzy dział projektowania wnętrz.',
      en: 'The studio moves into a renovated hall of a former weaving mill on Ogrodowa Street. Julia Kmiecik sets up the interior design team.',
    },
  },
  {
    year: 2024,
    title: { pl: 'Nagroda za Loft na Księżym Młynie', en: 'Award for the Księży Młyn Loft' },
    text: {
      pl: 'Nagroda czytelników portalu Architektura Łodzi. Adam Nowicki rozwija analizy energetyczne – nasze domy schodzą poniżej 45 kWh/m²·rok.',
      en: 'Readers’ award from the Łódź Architecture portal. Adam Nowicki develops our energy analysis – our houses drop below 45 kWh/m² per year.',
    },
  },
  {
    year: 2026,
    title: { pl: 'Wyróżnienie i nowa strona', en: 'Commendation and a new website' },
    text: {
      pl: 'Wyróżnienie w konkursie Łódzka Architektura Roku. Uruchamiamy nową stronę z cennikiem, kalkulatorem wyceny i bezpłatnym poradnikiem.',
      en: 'A commendation in the Łódź Architecture of the Year competition. We launch a new website with pricing, a cost calculator and a free guide.',
    },
  },
]
