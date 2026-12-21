// Freelance products: the name and an optional public link. What we did lives in the i18n files.
// A link without http is a path on this site (a static demo in public/works/), shown as a live preview.
export const freelance: { id: string; name: string; color: string; link?: string; play?: boolean }[] = [
  { id: 'zajil', name: 'Zajil', color: '#b6cfae', link: 'https://play.google.com/store/apps/details?id=com.zajilapp.app', play: true },
  { id: 'govo', name: 'Govo', color: '#e9d9a1', link: 'https://www.govoksa.com/' },
  { id: 'hadreen', name: 'Hadreen', color: '#bcc4e4', link: 'https://hadreenksa.com/' },
  { id: 'taxigo', name: 'Taxigo', color: '#e8b695' },
  { id: 'tem2', name: 'Drivewell Motors', color: '#a6cdd3', link: 'works/tem2/' },
  { id: 'tem3', name: 'Mi Store', color: '#d9c6a3', link: 'works/tem3/' },
];
