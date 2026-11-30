import Link from 'next/link'
import { ReactNode } from 'react'

interface AuthCardProps {
  eyebrow: string
  title: string
  subtitle: string
  wide?: boolean
  children: ReactNode
  footer: ReactNode
}

// Card used by the authentication pages so that sign in and sign up share the
// same look as the rest of the bookstore (colours, serif titles, borders...).
export default function AuthCard({
  eyebrow,
  title,
  subtitle,
  wide = false,
  children,
  footer,
}: AuthCardProps) {
  return (
    <div className={`w-full ${wide ? 'max-w-xl' : 'max-w-md'}`}>
      <Link
        href='/'
        className='mb-8 flex items-center justify-center gap-3 text-[#3d3028] transition-colors hover:text-[#a14d32]'
      >
        <img
          className='block h-7 w-auto'
          src='/img/logo.png'
          alt='DuViSo Books logo'
        />
        <span className='font-serif text-2xl font-bold tracking-tight'>
          DuViSo <span className='font-normal text-[#a14d32]'>Books</span>
        </span>
      </Link>

      <div className='rounded-2xl border border-[#e8d9c5] bg-white p-6 shadow-sm sm:p-10'>
        <div className='mb-8 text-center'>
          <p className='text-xs font-bold uppercase tracking-[0.25em] text-[#a14d32]'>
            {eyebrow}
          </p>
          <h1 className='mt-3 font-serif text-3xl font-bold tracking-tight text-[#3d3028]'>
            {title}
          </h1>
          <p className='mt-3 text-sm leading-6 text-[#6d584a]'>{subtitle}</p>
        </div>

        {children}

        <div className='mt-8 border-t border-[#e8d9c5] pt-6 text-center text-sm text-[#6d584a]'>
          {footer}
        </div>
      </div>
    </div>
  )
}
