import type { SVGProps } from 'react'
import { iconMap, type IconName } from './iconRegistry'

interface DesignIconProps extends SVGProps<SVGSVGElement> {
  name: IconName
  size?: number
}

export default function DesignIcon({
  name,
  size = 24,
  className,
  ...props
}: DesignIconProps) {
  const Icon = iconMap[name]

  return (
    <Icon
      width={size}
      height={size}
      className={className}
      aria-hidden
      {...props}
    />
  )
}
