'use client'

import { ReactNode, useState } from 'react'
import { useRouter } from 'next/navigation'
import { navbarButtonClasses } from '@/components/NavbarButton'

interface NavbarSignOutButtonProps {
  children: ReactNode
}

export default function NavbarSignOutButton({
  children,
}: NavbarSignOutButtonProps) {
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState<boolean>(false)

  const handleClick = async function () {
    setIsSigningOut(true)
    try {
      const res = await fetch('/api/auth/signout', { method: 'POST' })
      if (res.ok) {
        router.push('/')
        // Navbar is a server component: refresh so it reads the (now empty) session
        router.refresh()
      }
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <button
      type='button'
      onClick={handleClick}
      disabled={isSigningOut}
      className={`${navbarButtonClasses} disabled:opacity-50`}
    >
      {children}
    </button>
  )
}
