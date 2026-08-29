import type { FC, SVGProps } from 'react'

const modules = import.meta.glob('../../../Design_Lowfi/SVGs/*.svg', {
  eager: true,
  query: '?react',
  import: 'default',
}) as Record<string, FC<SVGProps<SVGSVGElement>>>

export type IconName =
  | 'settings'
  | 'logo'
  | 'info'
  | 'clock'
  | 'edit'
  | 'check'
  | 'help'
  | 'plus'

const iconAliases: Record<IconName, string[]> = {
  settings: ['settings', 'setting', 'gear'],
  logo: ['logo', 'brand', 'shield'],
  info: ['info', 'information'],
  clock: ['clock', 'time', 'delay'],
  edit: ['edit', 'pencil', 'modify', 'plan'],
  check: ['check', 'complete', 'tick', 'advance'],
  help: ['help', 'question', 'preview'],
  plus: ['plus', 'add', 'new'],
}

function resolveIcon(name: IconName): FC<SVGProps<SVGSVGElement>> {
  const aliases = iconAliases[name]
  const match = Object.entries(modules).find(([path]) => {
    const filename = path.split('/').pop()?.toLowerCase() ?? ''
    return aliases.some((alias) => filename.includes(alias))
  })

  if (!match) {
    throw new Error(
      `Missing icon "${name}". Add a matching SVG to Design_Lowfi/SVGs.`,
    )
  }

  return match[1]
}

export const iconMap: Record<IconName, FC<SVGProps<SVGSVGElement>>> = {
  settings: resolveIcon('settings'),
  logo: resolveIcon('logo'),
  info: resolveIcon('info'),
  clock: resolveIcon('clock'),
  edit: resolveIcon('edit'),
  check: resolveIcon('check'),
  help: resolveIcon('help'),
  plus: resolveIcon('plus'),
}
