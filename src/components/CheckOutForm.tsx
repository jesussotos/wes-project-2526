'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

interface CheckOutFormProps {
  userId: string
}

interface FormValues {
  address: string
  cardHolder: string
  cardNumber: string
}

interface CreateOrderApiResponse {
  _id: string
}

interface ErrorApiResponse {
  error: string
  message: string
}

const inputClasses =
  'peer mt-1 block w-full rounded-md border border-[#e8d9c5] bg-white px-3 py-2 text-sm text-[#3d3028] placeholder:text-[#b8a593] focus:border-[#a14d32] focus:outline-none focus:ring-1 focus:ring-[#a14d32] invalid:[&:not(:placeholder-shown):not(:focus)]:border-red-500'

const hintClasses =
  'mt-1 hidden text-xs text-red-500 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block'

export default function CheckOutForm({ userId }: CheckOutFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formValues, setFormValues] = useState<FormValues>({
    address: '',
    cardHolder: '',
    cardNumber: '',
  })

  const handleChange = function (event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setFormValues((prevFormValues) => ({
      ...prevFormValues,
      [name]: value,
    }))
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
      const res = await fetch(`/api/users/${userId}/orders`, {
        method: 'POST',
        body: JSON.stringify({
          ...formValues,
        }),
      })

      if (res.ok) {
        const data: CreateOrderApiResponse = await res.json()
        setError('')
        router.push(`/orders/${data._id}`)
        router.refresh()
      } else {
        const data: ErrorApiResponse = await res.json()
        if (data.error === 'EMPTY_CART') {
          setError('Your cart is empty.')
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
      className='group mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'
      onSubmit={handleSubmit}
      noValidate
    >
      <div className='sm:col-span-2'>
        <label
          htmlFor='address'
          className='block text-sm font-medium text-[#3d3028]'
        >
          Shipping address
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
        <p className={hintClasses}>Please provide a shipping address.</p>
      </div>
      <div>
        <label
          htmlFor='cardHolder'
          className='block text-sm font-medium text-[#3d3028]'
        >
          Card Holder
        </label>
        <input
          id='cardHolder'
          name='cardHolder'
          type='text'
          autoComplete='cc-name'
          placeholder='Foo Bar'
          required
          className={inputClasses}
          value={formValues.cardHolder}
          onChange={handleChange}
        />
        <p className={hintClasses}>Please provide the card holder name.</p>
      </div>
      <div>
        <label
          htmlFor='cardNumber'
          className='block text-sm font-medium text-[#3d3028]'
        >
          Card Number
        </label>
        <input
          id='cardNumber'
          name='cardNumber'
          type='text'
          inputMode='numeric'
          autoComplete='cc-number'
          placeholder='0000111122223333'
          pattern='\d{16}'
          maxLength={16}
          required
          className={inputClasses}
          value={formValues.cardNumber}
          onChange={handleChange}
        />
        <p className={hintClasses}>The card number must have 16 digits.</p>
      </div>

      <div className={error ? 'sm:col-span-2' : 'hidden'}>
        <p className='rounded-md bg-red-500 bg-opacity-30 px-3 py-1.5 text-sm text-gray-900 ring-1 ring-inset ring-red-500'>
          {error}
        </p>
      </div>

      <div className='mt-2 flex justify-center sm:col-span-2'>
        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full rounded-full bg-[#a14d32] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#873d27] disabled:opacity-50 group-invalid:pointer-events-none group-invalid:opacity-30 sm:w-auto'
        >
          {isSubmitting ? 'Processing...' : 'Purchase'}
        </button>
      </div>
    </form>
  )
}
