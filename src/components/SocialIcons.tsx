import type { ReactNode } from 'react'

type IconProps = { className?: string }

function Badge({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {children}
    </svg>
  )
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path fill="#fff" d="M13.7 19.2v-6.1h2.05l.31-2.38H13.7V9.2c0-.69.19-1.16 1.18-1.16H16.2V5.86c-.23-.03-.99-.1-1.88-.1-1.86 0-3.14 1.14-3.14 3.23v1.8H9.1v2.38h2.08v6.03h2.52z" />
    </Badge>
  )
}

export function SnapchatIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <circle cx="12" cy="12" r="12" fill="#FFFC00" />
      <path
        fill="#111"
        d="M12 5.15c-2.18 0-3.72 1.62-3.72 3.86v.78c-.42.08-.86.05-1.18-.12-.28-.15-.58.16-.4.46.4.66 1.02 1.02 1.58 1.22-.28.7-.9 1.32-1.86 1.78-.32.16-.24.58.1.66.78.2 1.42.28 1.9.2.28.86 1.28 1.7 3.58 1.7s3.3-.84 3.58-1.7c.48.08 1.12 0 1.9-.2.34-.08.42-.5.1-.66-.96-.46-1.58-1.08-1.86-1.78.56-.2 1.18-.56 1.58-1.22.18-.3-.12-.61-.4-.46-.32.17-.76.2-1.18.12v-.78c0-2.24-1.54-3.86-3.72-3.86z"
      />
    </Badge>
  )
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <defs>
        <radialGradient id="instagram-brand" cx="30%" cy="107%" r="140%">
          <stop offset="0%" stopColor="#f9ce34" />
          <stop offset="45%" stopColor="#ee2a7b" />
          <stop offset="100%" stopColor="#6228d7" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill="url(#instagram-brand)" />
      <rect x="6.4" y="6.4" width="11.2" height="11.2" rx="3.3" fill="none" stroke="#fff" strokeWidth="1.55" />
      <circle cx="12" cy="12" r="2.55" fill="none" stroke="#fff" strokeWidth="1.55" />
      <circle cx="16.05" cy="8.05" r="0.85" fill="#fff" />
    </Badge>
  )
}

export function TiktokIcon({ className }: IconProps) {
  const note = 'M14.85 5.2c.38 1.55 1.38 2.78 2.78 3.38v1.92c-.96-.02-1.86-.32-2.62-.86v4.55a4.28 4.28 0 1 1-4.28-4.28c.22 0 .44.02.66.06v2.05a2.28 2.28 0 1 0 1.62 2.17V5.2h2z'
  return (
    <Badge className={className}>
      <circle cx="12" cy="12" r="12" fill="#111111" />
      <path fill="#25F4EE" d={note} transform="translate(-0.4 -0.22)" />
      <path fill="#FE2C55" d={note} transform="translate(0.4 0.22)" />
      <path fill="#fff" d={note} />
    </Badge>
  )
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <circle cx="12" cy="12" r="12" fill="#0A66C2" />
      <path fill="#fff" d="M8.05 10.05H6.15V17.4h1.9v-7.35zM7.1 6.7a1.12 1.12 0 1 0 .02 2.24A1.12 1.12 0 0 0 7.1 6.7zM17.85 17.4h-1.9v-3.58c0-1.02-.36-1.72-1.28-1.72-.7 0-1.12.47-1.3.92-.07.16-.08.4-.08.63v3.75h-1.9s.02-6.08 0-7.35h1.9v1.04c.25-.39.98-1.2 2.38-1.2 1.74 0 3.18 1.14 3.18 3.58V17.4z" />
    </Badge>
  )
}

export function YoutubeIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <circle cx="12" cy="12" r="12" fill="#FF0033" />
      <path fill="#fff" d="M10.15 8.55v6.9l5.7-3.45-5.7-3.45z" />
    </Badge>
  )
}

export function TwitterIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <circle cx="12" cy="12" r="12" fill="#111111" />
      <path fill="#fff" d="M16.05 6.35h1.62l-3.54 4.05 4.16 5.5h-3.26l-2.55-3.34-2.92 3.34H7.94l3.78-4.32-4-5.23h3.34l2.3 3.05 2.69-3.05zm-.57 8.7h.9L9.58 7.28h-.96l6.86 7.77z" />
    </Badge>
  )
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}

export const socialIcons = {
  Facebook: FacebookIcon,
  Snapchat: SnapchatIcon,
  Instagram: InstagramIcon,
  Tiktok: TiktokIcon,
  Linkedin: LinkedinIcon,
  Youtube: YoutubeIcon,
  Twitter: TwitterIcon,
} as const
