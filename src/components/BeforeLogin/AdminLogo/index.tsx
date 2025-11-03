import Image from 'next/image'

export default function CustomAdminLogo() {
  // Provide the path of logo image. Otherwise, will fallback to static image.
  const src = process.env.AERIS_ADMIN_LOGO ?? '/static/aeris-logo-bg-white.jpg'

  return <Image src={src} alt="Aeris Admin Login Logo" width={240} height={240} />
}
