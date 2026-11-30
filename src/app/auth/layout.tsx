import React from 'react'
import Footer from '@/components/Footer'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className='flex min-h-screen flex-col bg-[#fffaf3]'>
      <main className='flex flex-1 items-center justify-center px-4 py-12 sm:px-6'>
        {children}
      </main>
      <Footer />
    </div>
  )
}
