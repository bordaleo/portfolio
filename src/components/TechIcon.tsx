import {
  siAlpinedotjs, siCelery, siCloudinary, siGithubactions, siRender, siSentry, siCss, siDjango, siDocker, siGit, siGithub, siGo, siGooglegemini, siGunicorn, siHtml5, siHtmx,
  siJavascript, siKeycloak, siMercadopago, siMysql, siNextdotjs, siNodedotjs, siPandas, siPostgresql, siPytest, siPython,
  siReact, siRedis, siTailwindcss, siTypescript, type SimpleIcon,
} from 'simple-icons'

const MAP: Record<string, SimpleIcon> = {
  Python: siPython, Django: siDjango, DRF: siDjango, JavaScript: siJavascript, TypeScript: siTypescript,
  'Node.js': siNodedotjs, React: siReact, 'Next.js': siNextdotjs, HTML5: siHtml5, CSS: siCss, Tailwind: siTailwindcss,
  PostgreSQL: siPostgresql, MySQL: siMysql, Redis: siRedis, Celery: siCelery, Docker: siDocker, Go: siGo, Git: siGit,
  GitHub: siGithub, HTMX: siHtmx, 'Alpine.js': siAlpinedotjs, Gunicorn: siGunicorn, Keycloak: siKeycloak, pandas: siPandas,
  pytest: siPytest, Gemini: siGooglegemini, 'Mercado Pago': siMercadopago, Cloudinary: siCloudinary, Sentry: siSentry, 'GitHub Actions': siGithubactions, Render: siRender,
}

// Marcas sem ícone livre no simple-icons: selo com a sigla
const BADGE: Record<string, string> = { AWS: 'aws', 'AWS S3': 'S3', 'AWS SQS': 'SQS', 'SQL Server': 'SQL', DocuSign: 'DS', 'Power BI': 'BI' }
const BADGE_COLOR: Record<string, string> = { AWS: '#FF9900', 'AWS S3': '#569A31', 'AWS SQS': '#FF4F8B', 'SQL Server': '#CC2927', DocuSign: '#FFCC22', 'Power BI': '#F2C811' }

function luminance(hex: string) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

export function TechIcon({ name, size = 24, color = false }: { name: string; size?: number; color?: boolean }) {
  const icon = MAP[name]
  if (icon) {
    const fill = color ? (luminance(icon.hex) < 0.25 ? 'var(--fg)' : `#${icon.hex}`) : 'currentColor'
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} role="img" aria-label={name}>
        <path d={icon.path} />
      </svg>
    )
  }
  const label = BADGE[name] ?? name.slice(0, 2).toUpperCase()
  const fill = color ? BADGE_COLOR[name] ?? 'var(--fg)' : 'currentColor'
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={name}>
      <rect x="1.5" y="3.5" width="21" height="17" rx="4" fill="none" stroke={fill} strokeWidth="1.8" />
      <text x="12" y="15.6" textAnchor="middle" fontSize={label.length > 2 ? 7.5 : 9} fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={fill}>
        {label}
      </text>
    </svg>
  )
}
