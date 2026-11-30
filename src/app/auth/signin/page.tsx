import Link from 'next/link'
import AuthCard from '@/components/AuthCard'
import SignInForm from '@/components/SignInForm'

export default function SignIn() {
  return (
    <AuthCard
      eyebrow='Welcome back'
      title='Sign in to your account'
      subtitle='Pick up your reading right where you left it.'
      footer={
        <>
          Not a member?{' '}
          <Link
            href='/auth/signup'
            className='font-semibold text-[#a14d32] hover:underline'
          >
            Register now!
          </Link>
        </>
      }
    >
      <SignInForm />
    </AuthCard>
  )
}
