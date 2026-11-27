import { Link } from 'react-router'
import { Printer } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'
import type { Localized } from '../i18n/types'
import { COMPANY } from '../data/company'
import { PageHeader, Seo } from '../components/ui'

const EFFECTIVE = '2026-11-25'
const L = COMPANY.legal

/** Regulamin świadczenia usług drogą elektroniczną (art. 8 ustawy z 18 lipca 2002 r.). */
const SECTIONS: { id: string; h: Localized; p: Localized<string[]> }[] = [
  {
    id: 'postanowienia-ogolne',
    h: { pl: '§ 1. Postanowienia ogólne', en: '§ 1. General provisions' },
    p: {
      pl: [
        'Regulamin określa zasady korzystania ze strony internetowej LINEA Pracowni Architektury (dalej: Serwis) i został wydany na podstawie art. 8 ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną.',
        `Usługodawcą jest ${L.legalName}, ${COMPANY.street}, ${COMPANY.postalCity}, wpisana do rejestru przedsiębiorców KRS pod numerem ${L.krs} przez ${L.court.pl}, NIP ${L.nip}, REGON ${L.regon}, kapitał zakładowy ${L.capital.pl}.`,
        `Kontakt z Usługodawcą: e-mail ${COMPANY.email}, telefon ${COMPANY.phone} (pon.–pt. 9:00–17:00).`,
      ],
      en: [
        'These terms set out the rules for using the LINEA Architecture Studio website (the Website) and are issued under Article 8 of the Polish Act of 18 July 2002 on providing services by electronic means.',
        `The service provider is ${L.legalName}, ${COMPANY.street}, ${COMPANY.postalCity}, entered in the National Court Register under KRS number ${L.krs} by the ${L.court.en}, tax ID (NIP) ${L.nip}, REGON ${L.regon}, share capital ${L.capital.en}.`,
        `Contact: e-mail ${COMPANY.email}, phone ${COMPANY.phone} (Mon–Fri 9:00–17:00).`,
      ],
    },
  },
  {
    id: 'definicje',
    h: { pl: '§ 2. Definicje', en: '§ 2. Definitions' },
    p: {
      pl: [
        'Użytkownik – osoba fizyczna, prawna lub jednostka organizacyjna korzystająca z Serwisu.',
        'Brief – formularz kontaktowy na podstronie Kontakt, w którym Użytkownik opisuje planowaną inwestycję.',
        'Konsultacja – bezpłatne, niezobowiązujące spotkanie z architektem (online, w pracowni lub telefonicznie), trwające do 45 minut.',
        'Kalkulator wyceny – narzędzie szacujące orientacyjny koszt projektu na podstawie rodzaju inwestycji, powierzchni i standardu.',
      ],
      en: [
        'User – a natural person, legal person or organisational unit using the Website.',
        'Brief – the contact form on the Contact page in which the User describes the planned project.',
        'Consultation – a free, non-binding meeting with an architect (online, at the studio or by phone) lasting up to 45 minutes.',
        'Cost calculator – a tool estimating the approximate cost of a design based on project type, floor area and standard.',
      ],
    },
  },
  {
    id: 'uslugi',
    h: { pl: '§ 3. Usługi świadczone w Serwisie', en: '§ 3. Services provided on the Website' },
    p: {
      pl: [
        'Usługodawca świadczy nieodpłatnie: udostępnianie treści Serwisu (oferta, realizacje, aktualności, FAQ), przyjmowanie briefów i umawianie konsultacji, kalkulator wyceny, wyszukiwarkę, pobieranie poradnika PDF oraz newsletter.',
        'Umowa o świadczenie usługi udostępniania treści zostaje zawarta z chwilą wejścia do Serwisu i ulega rozwiązaniu z chwilą jego opuszczenia. Umowa dotycząca newslettera zostaje zawarta z chwilą potwierdzenia zapisu i trwa do czasu rezygnacji.',
      ],
      en: [
        'The provider offers free of charge: access to Website content (services, projects, news, FAQ), receiving briefs and booking consultations, the cost calculator, site search, the downloadable PDF guide and the newsletter.',
        'The agreement for access to content is concluded when the User opens the Website and ends when they leave it. The newsletter agreement is concluded when the sign-up is confirmed and lasts until the User unsubscribes.',
      ],
    },
  },
  {
    id: 'wymagania-techniczne',
    h: { pl: '§ 4. Wymagania techniczne', en: '§ 4. Technical requirements' },
    p: {
      pl: [
        'Do korzystania z Serwisu potrzebne jest urządzenie z dostępem do Internetu i aktualna przeglądarka z włączoną obsługą JavaScriptu (Chrome, Firefox, Safari lub Edge w jednej z dwóch ostatnich wersji). Do wysłania briefu i zapisu na newsletter potrzebny jest aktywny adres e-mail, a do otwarcia poradnika – program do plików PDF.',
      ],
      en: [
        'Using the Website requires a device with Internet access and an up-to-date browser with JavaScript enabled (one of the two latest versions of Chrome, Firefox, Safari or Edge). Sending a brief and subscribing to the newsletter require an active e-mail address; opening the guide requires a PDF reader.',
      ],
    },
  },
  {
    id: 'zasady',
    h: { pl: '§ 5. Zasady korzystania z Serwisu', en: '§ 5. Rules of use' },
    p: {
      pl: [
        'Użytkownik zobowiązuje się korzystać z Serwisu zgodnie z prawem i dobrymi obyczajami, podawać w formularzach prawdziwe dane oraz nie przesyłać treści o charakterze bezprawnym, w tym spamu i złośliwego oprogramowania.',
      ],
      en: [
        'The User agrees to use the Website lawfully and in good faith, to provide true information in forms, and not to submit unlawful content, including spam and malware.',
      ],
    },
  },
  {
    id: 'brief-konsultacja',
    h: { pl: '§ 6. Brief i bezpłatna konsultacja', en: '§ 6. Brief and free consultation' },
    p: {
      pl: [
        'Wysłanie briefu nie oznacza zawarcia umowy na wykonanie projektu. Odpowiadamy w ciągu 1 dnia roboczego i potwierdzamy termin konsultacji e-mailem.',
        'Konsultację można odwołać lub przełożyć najpóźniej 24 godziny przed spotkaniem. Umowa na wykonanie projektu architektonicznego zawierana jest odrębnie, w formie pisemnej, po uzgodnieniu zakresu i wynagrodzenia.',
      ],
      en: [
        'Sending a brief does not constitute a contract for design services. We reply within 1 working day and confirm the consultation slot by e-mail.',
        'A consultation may be cancelled or rescheduled up to 24 hours before the meeting. A contract for architectural design is concluded separately, in writing, once the scope and fee are agreed.',
      ],
    },
  },
  {
    id: 'kalkulator',
    h: { pl: '§ 7. Kalkulator wyceny i cennik', en: '§ 7. Cost calculator and price list' },
    p: {
      pl: [
        'Wyniki kalkulatora oraz ceny w cenniku są orientacyjne, podane w kwotach netto i nie stanowią oferty w rozumieniu art. 66 Kodeksu cywilnego. Ostateczne wynagrodzenie ustalamy po konsultacji i analizie działki lub lokalu.',
      ],
      en: [
        'Calculator results and prices in the price list are indicative, net of VAT, and do not constitute an offer within the meaning of Article 66 of the Polish Civil Code. The final fee is agreed after the consultation and an analysis of the plot or unit.',
      ],
    },
  },
  {
    id: 'newsletter',
    h: { pl: '§ 8. Newsletter', en: '§ 8. Newsletter' },
    p: {
      pl: [
        'Newsletter wysyłamy raz w miesiącu na adres podany przez Użytkownika po potwierdzeniu zapisu linkiem aktywacyjnym. Z newslettera można zrezygnować w każdej chwili, klikając link w stopce wiadomości lub pisząc na adres e-mail Usługodawcy.',
      ],
      en: [
        'The newsletter is sent monthly to the address provided by the User after the sign-up is confirmed via an activation link. The User may unsubscribe at any time using the link in the footer of each e-mail or by writing to the provider.',
      ],
    },
  },
  {
    id: 'prawa-autorskie',
    h: { pl: '§ 9. Prawa autorskie', en: '§ 9. Copyright' },
    p: {
      pl: [
        'Projekty, wizualizacje, teksty i logo publikowane w Serwisie są chronione ustawą o prawie autorskim i prawach pokrewnych. Poradnik PDF można pobrać i wydrukować na własny użytek; dalsze rozpowszechnianie wymaga zgody Usługodawcy.',
      ],
      en: [
        'Designs, visualisations, texts and the logo published on the Website are protected by copyright law. The PDF guide may be downloaded and printed for personal use; further distribution requires the provider’s consent.',
      ],
    },
  },
  {
    id: 'reklamacje',
    h: { pl: '§ 10. Reklamacje', en: '§ 10. Complaints' },
    p: {
      pl: [
        `Reklamacje dotyczące działania Serwisu można zgłaszać na adres ${COMPANY.email}, podając opis problemu i adres do odpowiedzi. Rozpatrujemy je w ciągu 14 dni.`,
        'Konsument może skorzystać z pozasądowych sposobów rozpatrywania sporów, m.in. pomocy miejskiego rzecznika konsumentów lub Wojewódzkiego Inspektoratu Inspekcji Handlowej w Łodzi.',
      ],
      en: [
        `Complaints about the Website can be sent to ${COMPANY.email} with a description of the problem and a reply address. We handle them within 14 days.`,
        'Consumers may use out-of-court dispute resolution, e.g. the municipal consumer ombudsman or the Regional Trade Inspectorate in Łódź.',
      ],
    },
  },
  {
    id: 'dane-osobowe',
    h: { pl: '§ 11. Dane osobowe', en: '§ 11. Personal data' },
    p: {
      pl: ['Zasady przetwarzania danych osobowych i plików cookies opisuje polityka prywatności.'],
      en: ['The processing of personal data and the use of cookies are described in the privacy policy.'],
    },
  },
  {
    id: 'postanowienia-koncowe',
    h: { pl: '§ 12. Postanowienia końcowe', en: '§ 12. Final provisions' },
    p: {
      pl: [
        'O zmianie regulaminu informujemy w Serwisie z co najmniej 14-dniowym wyprzedzeniem. W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, w szczególności Kodeksu cywilnego i ustawy o świadczeniu usług drogą elektroniczną.',
      ],
      en: [
        'Any changes to these terms will be announced on the Website at least 14 days in advance. Matters not covered here are governed by Polish law, in particular the Civil Code and the Act on providing services by electronic means.',
      ],
    },
  },
]

export function TermsPage() {
  const { t, l, path, formatDate } = useI18n()
  return (
    <>
      <Seo title={t.terms.title} description={t.terms.description} />
      <PageHeader title={t.terms.title} crumbs={[{ label: t.nav.terms }]} />
      <div className="container-x grid gap-10 py-12 lg:grid-cols-[16rem_1fr]">
        <nav aria-labelledby="toc-title" className="self-start lg:sticky lg:top-28 print:hidden">
          <h2 id="toc-title" className="mb-3 text-sm font-bold uppercase tracking-[0.15em] text-brass">
            {t.terms.toc}
          </h2>
          <ol className="space-y-1.5 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-ink-2 hover:text-brass hover:underline">
                  {l(s.h)}
                </a>
              </li>
            ))}
          </ol>
          <button type="button" className="btn-outline mt-6" onClick={() => window.print()}>
            <Printer aria-hidden="true" className="h-4 w-4" /> {t.terms.download}
          </button>
        </nav>
        <div className="prose-linea max-w-3xl">
          <p className="text-sm text-muted">
            {t.terms.effective}: <time dateTime={EFFECTIVE}>{formatDate(EFFECTIVE)}</time>
          </p>
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2>{l(s.h)}</h2>
              <ol className="mb-4 list-decimal space-y-2 pl-5 text-ink-2 marker:text-muted">
                {l(s.p).map((p) => (
                  <li key={p.slice(0, 30)} className="leading-relaxed">
                    {p}
                    {s.id === 'dane-osobowe' && (
                      <>
                        {' '}
                        <Link to={path('privacy')} className="link">
                          {t.nav.privacy}
                        </Link>
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
