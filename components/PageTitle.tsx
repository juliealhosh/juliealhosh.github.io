import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="text-3xl font-semibold leading-tight tracking-tight text-plum sm:text-4xl">
      {children}
    </h1>
  )
}
