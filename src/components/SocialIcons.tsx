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
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path fill="#fff" d="M13.6 19v-5.6h1.9l.3-2.2h-2.2V9.7c0-.6.2-1.1 1.1-1.1h1.2V6.6c-.2 0-.9-.1-1.8-.1-1.8 0-3 1.1-3 3.1v1.6H8.8v2.2h2.3V19h2.5z" />
    </Badge>
  )
}

export function SnapchatIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <rect width="24" height="24" rx="6" fill="#FFFC00" />
      <path
        fill="#111"
        fillRule="evenodd"
        d="M12 4.4c-2.3 0-3.9 1.7-3.9 4v1.2c-.5.1-.9.2-1.2 0-.4-.2-.7.2-.4.6.4.6 1 .9 1.5 1.1-.3.8-1 1.5-2 2-.4.2-.3.7.1.8.9.3 1.6.4 2.1.3.4 1.1 1.5 2 4 2s3.6-.9 4-2c.5.1 1.2 0 2.1-.3.4-.1.5-.6.1-.8-1-.5-1.7-1.2-2-2 .5-.2 1.1-.5 1.5-1.1.3-.4 0-.8-.4-.6-.3.2-.7.1-1.2 0V8.4c0-2.3-1.6-4-3.9-4zm-1.5 4.6a.7.7 0 1 0 0 1.4.7.7 0 0 0 0-1.4zm3 0a.7.7 0 1 0 0 1.4.7.7 0 0 0 0-1.4z"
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
          <stop offset="40%" stopColor="#ee2a7b" />
          <stop offset="100%" stopColor="#6228d7" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#instagram-brand)" />
      <rect x="6.3" y="6.3" width="11.4" height="11.4" rx="3.2" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.5" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="16.1" cy="8.1" r="0.85" fill="#fff" />
    </Badge>
  )
}

export function TiktokIcon({ className }: IconProps) {
  const note = 'M15.2 5c.4 1.6 1.4 2.9 2.8 3.5v2c-1 0-1.9-.3-2.7-.9v4.6a4.5 4.5 0 1 1-4.5-4.5c.2 0 .5 0 .7.1v2.1a2.4 2.4 0 1 0 1.7 2.3V5h2z'
  return (
    <Badge className={className}>
      <rect width="24" height="24" rx="6" fill="#111" />
      <path fill="#25F4EE" d={note} transform="translate(-0.45 -0.25)" />
      <path fill="#FE2C55" d={note} transform="translate(0.45 0.25)" />
      <path fill="#fff" d={note} />
    </Badge>
  )
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path fill="#fff" d="M7.1 9.5H4.9V17h2.2V9.5zM6 5.5a1.3 1.3 0 1 0 .1 2.6A1.3 1.3 0 0 0 6 5.5zM19.1 17h-2.2v-3.9c0-1.1-.4-1.8-1.4-1.8-.7 0-1.2.5-1.4 1-.1.2-.1.5-.1.8V17H11.8s0-6.6 0-7.5h2.2v1.1c.3-.5 1-1.3 2.4-1.3 1.8 0 3 1.2 3 3.7V17z" />
    </Badge>
  )
}

export function YoutubeIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <rect x="1.2" y="5.6" width="21.6" height="12.8" rx="3.2" fill="#FF0033" />
      <path fill="#fff" d="M10.1 9.2v5.6l5.1-2.8-5.1-2.8z" />
    </Badge>
  )
}

export function TwitterIcon({ className }: IconProps) {
  return (
    <Badge className={className}>
      <rect width="24" height="24" rx="6" fill="#000" stroke="#fff" strokeWidth="1" />
      <path fill="#fff" d="M16.2 5.4h1.8l-4 4.5 4.7 6.2h-3.6l-2.8-3.7-3.2 3.7H7.3l4.3-4.9L7 5.4h3.7l2.5 3.4 3-3.4zm-.6 9.6h1L8.6 6.3H7.6l8 8.7z" />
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
