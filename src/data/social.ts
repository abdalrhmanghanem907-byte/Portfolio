import { GitBranch, Mail, Network } from 'lucide-react'
import type { SocialProfile } from '../types/portfolio'

export const EMAIL_ADDRESS = 'abdalrhmanghanem907@gmail.com'

export const socialProfiles: SocialProfile[] = [
  {
    label: 'Email',
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'abdalrhmanghanem907-byte',
    href: 'https://github.com/abdalrhmanghanem907-byte',
    icon: GitBranch,
    isExternal: true,
  },
  {
    label: 'LinkedIn',
    value: 'abdalrhman-ghanem-1128853b3',
    href: 'https://www.linkedin.com/in/abdalrhman-ghanem-1128853b3',
    icon: Network,
    isExternal: true,
  },
]
