export const site = {
  name: 'Xora',
  tagline: 'Rekayasa Digital · Presisi & Terukur',
  url: 'https://xora.id',
  email: 'halo@xora.id',
  // Ganti nomor WhatsApp dengan nomor bisnis aktif sebelum produksi
  whatsappNumber: '6281234567890',
  whatsappDisplay: '+62 812 3456 7890',
  whatsappMessage: 'Halo Xora, saya tertarik untuk berdiskusi mengenai proyek digital.',
  address: 'Jakarta, Indonesia',
  socials: [
    { icon: 'instagram', label: 'Instagram', href: 'https://instagram.com/xoratech.id' },
    { icon: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/6281234567890?text=Halo%20Xora%2C%20saya%20ingin%20konsultasi%20proyek.' },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/company/xoratech-id' },
    { icon: 'youtube', label: 'YouTube', href: 'https://youtube.com/@xoratech' },
  ],
}

export const getWhatsAppUrl = (customText) => {
  const text = encodeURIComponent(customText || site.whatsappMessage)
  return `https://wa.me/${site.whatsappNumber}?text=${text}`
}
