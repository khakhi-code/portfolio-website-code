import { BRAND_LINKS, WHATSAPP_PATH } from '../data'

export function BrandIcon({ brand }) {
  return (
    <svg
      className={brand.className || 'brand-icon'}
      viewBox={brand.viewBox || '0 0 24 24'}
      fill={brand.fill || (brand.currentColor ? 'currentColor' : undefined)}
      aria-hidden="true"
    >
      {brand.paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.fill || undefined} />
      ))}
    </svg>
  )
}

export function Socials({ withWhatsapp = false }) {
  return (
    <div className="hero__socials">
      {BRAND_LINKS.map((brand) => (
        <a key={brand.label} href={brand.href} target="_blank" rel="noopener" aria-label={`${brand.label} profile`}>
          <BrandIcon brand={brand} />
        </a>
      ))}
      {withWhatsapp && (
        <a href="https://wa.me/923286050589" target="_blank" rel="noopener" aria-label="WhatsApp">
          <svg className="brand-icon" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
            <path d={WHATSAPP_PATH} />
          </svg>
        </a>
      )}
      <a href="mailto:haseeb6050589@gmail.com" aria-label="Email">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      </a>
    </div>
  )
}
