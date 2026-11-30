import Link from 'next/link'
import AuthCard from '@/components/AuthCard'
import SignUpForm from '@/components/SignUpForm'

export default function SignUp() {
  return (
    <AuthCard
      wide
      eyebrow='Join the bookstore'
      title='Create your account'
      subtitle='Register to fill your cart and keep track of your orders.'
      footer={
        <>
          Already a member?{' '}
          <Link
            href='/auth/signin'
            className='font-semibold text-[#a14d32] hover:underline'
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthCard>
  )
}
