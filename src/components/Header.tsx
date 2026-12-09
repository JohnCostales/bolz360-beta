import type { ReactNode } from 'react'
import { Logo } from './Logo.tsx'

type Props = {
  /** Right-hand slot. Will hold the fan's avatar (opens Profile) once profiles exist. */
  right?: ReactNode
}

export function Header({ right }: Props) {
  return (
    <header className="on-dark bg-tarmac pt-[env(safe-area-inset-top)] text-chalk">
      <div className="mx-auto flex h-14 max-w-app items-center justify-between px-4">
        <Logo size={24} />
        {right}
      </div>
    </header>
  )
}
