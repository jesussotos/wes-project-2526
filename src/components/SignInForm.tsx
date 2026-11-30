'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  fieldErrorClasses,
  formErrorClasses,
  inputClasses,
  labelClasses,
  submitButtonClasses,
} from '@/components/authFormStyles'

interface FormValues {
  email: string
  password: string
}

interface ApiError {
  error: string
  message: string
}

export default function SignInForm() {
  const router = useRouter()
  const [error, setError] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [formValues, setFormValues] = useState<FormValues>({
    email: '',
    password: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormValues((prevFormValues) => ({ ...prevFormValues, [name]: value }))
  }

  const handleSubmit = async function (
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    if (!event.currentTarget.checkValidity()) {
      return false
    }

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues),
      })
      if (res.ok) {
        setError('')
        router.push('/')
        router.refresh()
      } else {
        const data: ApiError = await res.json()
        if (data.error === 'WRONG_CREDENTIALS') {
          setError('Wrong e-mail or password.')
        } else {
          setError(
            'An error occurred while processing your request. Please try again later.'
          )
        }
      }
    } catch {
      setError(
        'An error occurred while processing your request. Please try again later.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className='group space-y-6' onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor='email' className={labelClasses}>
          E-mail address
        </label>
        <input
          id='email'
          name='email'
          type='email'
          autoComplete='email'
          placeholder='johndoe@example.com'
          required
          className={inputClasses}
          value={formValues.email}
          onChange={handleChange}
        />
        <p className={fieldErrorClasses}>
          Please provide a valid email address.
        </p>
      </div>

      <div>
        <label htmlFor='password' className={labelClasses}>
          Password
        </label>
        <input
          id='password'
          name='password'
          type='password'
          autoComplete='current-password'
          placeholder=' '
          required
          className={inputClasses}
          value={formValues.password}
          onChange={handleChange}
        />
        <p className={fieldErrorClasses}>Please input your password.</p>
      </div>

      {error && <p className={formErrorClasses}>{error}</p>}

      <button
        type='submit'
        className={submitButtonClasses}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}
