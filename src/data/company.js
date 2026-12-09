export function buildMapsUrl(address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

export const COMPANY = {
  name: 'COFERCAN',
  tagline: 'Soluções em Aço',
  foundedYear: 1981,
  phone: {
    display: '(51) 3464.2800',
    footerDisplay: '51 3464.2800',
    href: 'tel:+555134642800',
  },
  whatsapp: {
    number: '5551999140086',
    display: '(51) 99914-0086',
    footerDisplay: 'WhatsApp 51 99914.0086',
  },
  email: 'cofercan@cofercan.com.br',
  cnpj: '88.583.210/0001-52',
  headquarters: 'Av. Guilherme Schell, 940 - Bairro Rio Branco, Canoas/RS',
  branches: [
    { name: 'Esteio/RS', address: 'RS-118, 2321 - Parque Tamandaré, Esteio - RS, 93280-970' },
    { name: 'Pelotas/RS', address: 'BR-116, 6380 - Lindóia, Pelotas - RS' },
  ],
}
