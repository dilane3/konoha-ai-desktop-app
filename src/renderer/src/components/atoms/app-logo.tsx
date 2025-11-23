import { cn } from '@renderer/lib/utils'
import { ComponentProps } from 'react'
import logo from '@renderer/assets/rasengan.svg'

type Props = {
  size?: 'sm' | 'md' | 'lg'
  minimal?: boolean
  className?: ComponentProps<'div'>['className']
}

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export default function AppLogo({ size = 'md', minimal = false, className }: Props) {
  const sizes = {
    sm: {
      width: 40,
      height: 'auto'
    },
    md: {
      width: 60,
      height: 'auto'
    },
    lg: {
      width: 100,
      height: 'auto'
    }
  }

  return (
    <div className={cn('flex items-center gap-1 overflow-hidden text-foreground', className)}>
      <div>
        <img src={logo} alt="Logo" width={sizes[size].width} height={sizes[size].height} />
      </div>
      {!minimal && <h2 className="font-bold text-lg break-keep text-nowrap">Rasengan AI</h2>}
    </div>
  )
}
