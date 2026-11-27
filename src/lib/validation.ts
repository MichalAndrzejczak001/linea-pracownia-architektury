export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_RE = /^\+?[\d\s-]{9,20}$/

export const digitsCount = (value: string) => value.replace(/\D/g, '').length

/** Polski kod pocztowy w formacie 00-000. */
export const POSTAL_RE = /^\d{2}-\d{3}$/

/** Dopisuje myślnik po dwóch cyfrach podczas wpisywania („91065” → „91-065”). */
export const formatPostal = (value: string) => {
  const d = value.replace(/\D/g, '').slice(0, 5)
  return d.length > 2 ? `${d.slice(0, 2)}-${d.slice(2)}` : d
}

/**
 * Najczęstsze kody z okolic Łodzi → miejscowość (podpowiedź w briefie).
 * Kody zaczynające się od „9” należą do okręgu pocztowego łódzkiego – to nasz obszar działania.
 */
const POSTAL_CITIES: [RegExp, string][] = [
  [/^9[0-4]-\d{3}$/, 'Łódź'],
  [/^95-010$/, 'Stryków'],
  [/^95-030$/, 'Rzgów'],
  [/^95-035$/, 'Ozorków'],
  [/^95-040$/, 'Koluszki'],
  [/^95-050$/, 'Konstantynów Łódzki'],
  [/^95-060$/, 'Brzeziny'],
  [/^95-070$/, 'Aleksandrów Łódzki'],
  [/^95-080$/, 'Tuszyn'],
  [/^95-100$/, 'Zgierz'],
  [/^95-200$/, 'Pabianice'],
  [/^96-100$/, 'Skierniewice'],
  [/^97-300$/, 'Piotrków Trybunalski'],
]

export const cityForPostal = (code: string): string | undefined =>
  POSTAL_RE.test(code) ? POSTAL_CITIES.find(([re]) => re.test(code))?.[1] : undefined

export const isServiceArea = (code: string) => code.startsWith('9')
