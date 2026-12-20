import type { ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router'
import type { LinkProps } from 'react-router'

/*
  Button kinds from DESIGN_GUIDELINES.md section 7.
  primary:  the one main action on a screen (Floodlight Blue)
  solid:    repeated actions in a list (Tarmac)
  outline:  secondary actions (Chalk with a Tarmac border)
  onColour: buttons sitting on a blue, orange or Tarmac block (Chalk, no border)
*/
type Variant = 'primary' | 'solid' | 'outline' | 'onColour'

const variants: Record<Variant, string> = {
  primary: 'bg-flood text-chalk border-2 border-flood',
  solid: 'bg-tarmac text-chalk border-2 border-tarmac',
  outline: 'bg-chalk text-tarmac border-2 border-tarmac',
  onColour: 'bg-chalk text-tarmac border-2 border-chalk',
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

const base =
  'inline-flex h-12 w-full items-center justify-center px-4 text-[16px] leading-5 font-extrabold uppercase transition-transform duration-100 ease-out active:translate-x-0.5 active:translate-y-0.5 disabled:border-concrete disabled:bg-concrete disabled:text-tarmac/40 disabled:active:translate-none motion-reduce:transition-none'

export function Button({ variant = 'primary', className = '', type = 'button', ...rest }: Props) {
  return <button type={type} className={`${base} ${variants[variant]} ${className}`} {...rest} />
}

/** A link to another screen that looks like a button. */
export function ButtonLink({ variant = 'primary', className = '', ...rest }: LinkProps & { variant?: Variant }) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...rest} />
}
