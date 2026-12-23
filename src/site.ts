import { COMMON } from './i18n'
import { H, gallery, mapsDir, mapsEmbed, mapsSearch, u, type Hours, type Intent } from './base'
export type { Lang, Action } from './base'

// Verified on Google Maps (Dec 2026). Re-check before launch.
const PLACE = 'Ordinanca Kiropraktika, Malush Kosova, Prishtinë'
const wk: [number, number] = [H(9), H(19)]
export const SITE = {
  name: 'Ordinanca Kiropraktika',
  short: 'Kiropraktika',
  tagline: { sq: 'Kiropraktikë & fizioterapi · Prishtinë', en: 'Chiropractic & physiotherapy · Prishtina' },
  storageKey: 'kiropraktika-lang',
  address: 'Malush Kosova, Prishtinë 10000, Kosovo',
  phoneDisplay: '+383 44 762 842',
  phoneHref: 'tel:+38344762842',
  rating: 5.0,
  reviews: 121,
  ratingBars: [120, 0, 0, 0, 1],
  mapsReviews: mapsSearch(PLACE),
  mapsDirections: mapsDir(PLACE),
  mapsEmbed: mapsEmbed(PLACE),
  timeZone: 'Europe/Belgrade',
  hours: [null, wk, wk, wk, wk, wk, [H(9), H(14)]] as Hours,
}

// Stock photos (Unsplash License). NOT the clinic's own photos.
export const IMG = {
  hero: u('1519823551278-64ac92734fb1', 1400, 1600),
  heroPos: 'center',
  about: u('1580281657702-257584239a55', 1200, 1400),
  services: ['1588776814546-1ffcf47267a5', '1616279969856-759f316a5ac1', '1584515933487-779824d29309', '1600881333168-2ef49b341f30'].map((id) => u(id, 900, 675)),
  gallery: gallery(['1544367567-0f2fcb009e0b', '1506126613408-eca07ce68773', '1576091160550-2173dba999ef', '1518611012118-696072aa579a', '1597452485669-2c7bb5fef90d', '1571019613454-1cb2f99b2d8b']),
}

export const T = {
  sq: {
    ...COMMON.sq,
    title: 'Ordinanca Kiropraktika | Kiropraktikë në Prishtinë',
    nav: [['services', 'Trajtimet'], ['reviews', 'Vlerësimet'], ['gallery', 'Galeria'], ['faq', 'Pyetje'], ['contact', 'Kontakti']] as [string, string][],
    hero: {
      eyebrow: 'Kiropraktikë · Prishtinë',
      title: 'Lëvizni lirshëm,',
      titleAccent: 'pa dhimbje.',
      sub: 'Kiropraktikë, trajtim i dhimbjeve të qafës dhe fizioterapi, me kujdes të personalizuar. 5.0 nga 121 vlerësime në Google.',
      imgAlt: 'Trajtim manual i shpinës (fotografi ilustruese)',
      card: { label: 'E hënë – e premte', value: '09:00 – 19:00', sub: 'E shtunë 09:00–14:00' },
    },
    stats: [['5.0★', 'Vlerësimi në Google'], ['121', 'Vlerësime'], ['11', 'Përmendje: kiropraktikë'], ['6', 'Ditë në javë']] as [string, string][],
    services: {
      eyebrow: 'Trajtimet', title: 'Trajtime për trupin tuaj.', sub: 'Trajtimet që përmenden në vlerësimet e pacientëve.', ask: 'Pyesni për këtë',
      items: [
        ['Kiropraktikë', 'Trajtim i kujdesshëm i shtyllës kurrizore dhe nyjeve.', 'Mjek duke shqyrtuar një radiografi (fotografi ilustruese)'],
        ['Dhimbje qafe', 'Trajtim i dhimbjeve dhe tensionit në qafë.', 'Shtrirje e asistuar (fotografi ilustruese)'],
        ['Hixhame', 'Pacientët përmendin trajtimin me hixhame.', 'Duar që japin kujdes (fotografi ilustruese)'],
        ['Fizioterapi', 'Fizioterapi cilësore për rikuperim.', 'Ushtrime shtrirjeje (fotografi ilustruese)'],
      ] as [string, string, string][],
      note: 'Trajtimet janë propozuar nga vlerësimet publike në Google dhe duhet të konfirmohen nga pronari.',
    },
    about: {
      eyebrow: 'Rreth nesh', title: 'Qasje profesionale, kujdes personal.',
      p: 'Pacientët e Ordinanca Kiropraktika flasin për ambientin mikpritës, kujdesin e personalizuar dhe lehtësimin që ndiejnë pas trajtimit. Klinikë moderne me notë 5.0 në Google.',
      points: ['Kujdes i personalizuar', 'Ambient mikpritës', 'Klinikë moderne', 'Trajtim i kujdesshëm'],
      imgAlt: 'Dhomë trajtimi (fotografi ilustruese)',
    },
    reviews: {
      eyebrow: 'Vlerësimet', title: '5.0 nga 121 pacientë.',
      themes: [['Kiropraktikë', 11], ['Ambient mikpritës', 7], ['Kujdes i personalizuar', 4], ['Trajtim i qafës', 3], ['Hixhame', 2], ['Lehtësim i trupit', 2]] as [string, number][],
    },
    gallery: { eyebrow: 'Galeria', title: 'Shëndet në lëvizje.', alts: ['Yoga në perëndim', 'Meditim', 'Stetoskop pranë laptopit', 'Ushtrime në grup', 'Ushtrime me makinë', 'Ushtrime për bark'] },
    faq: {
      eyebrow: 'Pyetje', title: 'Pyetjet më të shpeshta.',
      items: [
        ['Cili është orari?', 'E hënë – e premte 09:00–19:00, e shtunë 09:00–14:00. Të dielën jemi mbyllur.'],
        ['Ku ndodheni?', 'Në rrugën Malush Kosova, Prishtinë.'],
        ['Si rezervoj termin?', 'Na telefononi në +383 44 762 842.'],
        ['Sa kushton një seancë?', 'Çmimi varet nga trajtimi. Na telefononi për informacion.'],
        ['A ofroni hixhame?', 'Pacientët e përmendin në vlerësime. Telefononi për ta konfirmuar.'],
      ] as [string, string][],
    },
    contact: { eyebrow: 'Kontakti', title: 'Rezervoni seancën tuaj.' },
  },
  en: {
    ...COMMON.en,
    title: 'Ordinanca Kiropraktika | Chiropractic in Prishtina',
    nav: [['services', 'Treatments'], ['reviews', 'Reviews'], ['gallery', 'Gallery'], ['faq', 'FAQ'], ['contact', 'Contact']] as [string, string][],
    hero: {
      eyebrow: 'Chiropractic · Prishtina',
      title: 'Move freely,',
      titleAccent: 'without pain.',
      sub: 'Chiropractic care, neck pain treatment and physiotherapy, with personalised attention. Rated 5.0 from 121 Google reviews.',
      imgAlt: 'Manual back treatment (illustrative photo)',
      card: { label: 'Monday – Friday', value: '09:00 – 19:00', sub: 'Saturday 09:00–14:00' },
    },
    stats: [['5.0★', 'Google rating'], ['121', 'Reviews'], ['11', 'Mentions: chiropractic'], ['6', 'Days a week']] as [string, string][],
    services: {
      eyebrow: 'Treatments', title: 'Treatments for your body.', sub: 'Treatments mentioned in patient reviews.', ask: 'Ask about this',
      items: [
        ['Chiropractic', 'Careful treatment of the spine and joints.', 'Doctor reviewing an X-ray (illustrative photo)'],
        ['Neck pain', 'Treatment for neck pain and tension.', 'Assisted stretch (illustrative photo)'],
        ['Hijama (cupping)', 'Patients mention hijama treatment.', 'Caring hands (illustrative photo)'],
        ['Physiotherapy', 'Quality physiotherapy for recovery.', 'Stretching exercises (illustrative photo)'],
      ] as [string, string, string][],
      note: 'Treatments proposed from public Google reviews; to be confirmed by the owner.',
    },
    about: {
      eyebrow: 'About', title: 'Professional approach, personal care.',
      p: 'Patients of Ordinanca Kiropraktika talk about the welcoming atmosphere, personalised care and the relief they feel after treatment. A modern clinic rated 5.0 on Google.',
      points: ['Personalised care', 'Welcoming atmosphere', 'Modern clinic', 'Careful treatment'],
      imgAlt: 'Treatment room (illustrative photo)',
    },
    reviews: {
      eyebrow: 'Reviews', title: '5.0 from 121 patients.',
      themes: [['Chiropractic', 11], ['Welcoming atmosphere', 7], ['Personalised care', 4], ['Neck pain treatment', 3], ['Hijama', 2], ['Body relief', 2]] as [string, number][],
    },
    gallery: { eyebrow: 'Gallery', title: 'Health in motion.', alts: ['Yoga at sunset', 'Meditation', 'Stethoscope next to a laptop', 'Group exercise', 'Machine exercise', 'Core exercise'] },
    faq: {
      eyebrow: 'FAQ', title: 'Frequently asked questions.',
      items: [
        ['What are your hours?', 'Monday – Friday 09:00–19:00, Saturday 09:00–14:00. Closed on Sunday.'],
        ['Where are you?', 'On Malush Kosova street, Prishtina.'],
        ['How do I book?', 'Call us on +383 44 762 842.'],
        ['How much is a session?', 'It depends on the treatment. Call us for information.'],
        ['Do you offer hijama?', 'Patients mention it in reviews. Call us to confirm.'],
      ] as [string, string][],
    },
    contact: { eyebrow: 'Contact', title: 'Book your session.' },
  },
}

export const CHAT = {
  emoji: '🦴',
  sq: { title: 'Asistenti i Kiropraktikës', hello: 'Përshëndetje! 👋 Jam asistenti virtual i Ordinanca Kiropraktika. Si mund t’ju ndihmoj?', chips: ['A jeni hapur tani?', 'Orari', 'Ku ndodheni?', 'Trajtimet', 'Çmimet', 'Rezervo termin'] },
  en: { title: 'Kiropraktika Assistant', hello: "Hi! 👋 I'm Ordinanca Kiropraktika's virtual assistant. How can I help?", chips: ['Are you open now?', 'Opening hours', 'Where are you?', 'Treatments', 'Prices', 'Book an appointment'] },
}

export const CHAT_INTENTS: Intent[] = [
  { re: /hixham|hijam|cupping|kupa/, sq: 'Pacientët tanë përmendin trajtimin me hixhame. Telefononi për ta konfirmuar dhe për termin.', en: 'Our patients mention hijama treatment. Call us to confirm and book.', actions: ['call'] },
  { re: /qaf|neck/, sq: 'Po, trajtojmë dhimbjet dhe tensionin në qafë. Telefononi për termin.', en: 'Yes, we treat neck pain and tension. Call us to book.', actions: ['call'] },
  { re: /shpin|kurriz|disk|ishias|back|spine|sciatica/, sq: 'Për dhimbjet e shpinës, ju lutemi telefononi që t’ju këshillojmë për trajtimin e duhur.', en: 'For back pain, please call us so we can advise you on the right treatment.', actions: ['call'] },
  { re: /kiroprakt|chiropract|fizioterap|physio/, sq: 'Ofrojmë kiropraktikë dhe fizioterapi me kujdes të personalizuar. Telefononi për termin.', en: 'We offer chiropractic and physiotherapy with personalised care. Call us to book.', actions: ['call'] },
]
