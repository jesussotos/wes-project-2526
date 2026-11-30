'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  dateFieldErrorClasses,
  dateInputClasses,
  dateInputInvalidClasses,
  fieldErrorClasses,
  formErrorClasses,
  inputClasses,
  labelClasses,
  submitButtonClasses,
} from '@/components/authFormStyles'

interface FormValues {
  name: string
  surname: string
  email: string
  password: string
  address: string
  // <input type='date'> works with 'YYYY-MM-DD' strings; the API converts it
  birthdate: string
}

interface ApiError {
  error: string
  message: string
}

const PASSWORD_MIN_LENGTH = 6

export default function SignUpForm() {
  const router = useRouter()
  const [error, setError] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [formValues, setFormValues] = useState<FormValues>({
    name: '',
    surname: '',
    email: '',
    password: '',
    address: '',
    birthdate: '',
  })

  // Users cannot be born in the future
  const today = new Date().toISOString().split('T')[0]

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
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues),
      })
      if (res.ok) {
        setError('')
        router.push('/auth/signin')
      } else {
        const data: ApiError = await res.json()
        if (data.error === 'SIGNUP_FAIL') {
          setError('This e-mail address is already registered.')
        } else if (data.error === 'WRONG_PARAMS') {
          setError('Please fill in all the required fields.')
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
    <form
      className='group grid grid-cols-1 gap-6 sm:grid-cols-2'
      onSubmit={handleSubmit}
      noValidate
    >
      <div>
        <label htmlFor='name' className={labelClasses}>
          Name
        </label>
        <input
          id='name'
          name='name'
          type='text'
          autoComplete='given-name'
          placeholder='John'
          required
          className={inputClasses}
          value={formValues.name}
          onChange={handleChange}
        />
        <p className={fieldErrorClasses}>Please input your name.</p>
      </div>

      <div>
        <label htmlFor='surname' className={labelClasses}>
          Surname
        </label>
        <input
          id='surname'
          name='surname'
          type='text'
          autoComplete='family-name'
          placeholder='Doe'
          required
          className={inputClasses}
          value={formValues.surname}
          onChange={handleChange}
        />
        <p className={fieldErrorClasses}>Please input your surname.</p>
      </div>

      <div className='sm:col-span-2'>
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
          autoComplete='new-password'
          placeholder=' '
          minLength={PASSWORD_MIN_LENGTH}
          required
          className={inputClasses}
          value={formValues.password}
          onChange={handleChange}
        />
        <p className={fieldErrorClasses}>
          The password must have at least {PASSWORD_MIN_LENGTH} characters.
        </p>
      </div>

      <div>
        <label htmlFor='birthdate' className={labelClasses}>
          Birthdate
        </label>
        <input
          id='birthdate'
          name='birthdate'
          type='date'
          autoComplete='bday'
          max={today}
          required
          className={`${dateInputClasses} ${formValues.birthdate ? dateInputInvalidClasses : ''}`}
          value={formValues.birthdate}
          onChange={handleChange}
        />
        {formValues.birthdate && (
          <p className={dateFieldErrorClasses}>
            Please provide a valid birthdate.
          </p>
        )}
      </div>

      <div className='sm:col-span-2'>
        <label htmlFor='address' className={labelClasses}>
          Address
        </label>
        <input
          id='address'
          name='address'
          type='text'
          autoComplete='street-address'
          placeholder='221B Baker Street, London, UK'
          required
          className={inputClasses}
          value={formValues.address}
          onChange={handleChange}
        />
        <p className={fieldErrorClasses}>Please input your address.</p>
      </div>

      {error && <p className={`${formErrorClasses} sm:col-span-2`}>{error}</p>}

      <div className='sm:col-span-2'>
        <button
          type='submit'
          className={submitButtonClasses}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Creating account…' : 'Sign up'}
        </button>
      </div>
    </form>
  )
}
