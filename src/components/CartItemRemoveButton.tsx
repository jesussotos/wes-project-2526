'use client'
import { TrashIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface CartItemRemoveButtonProps {
  userId: string
  productId: string
}

export default function CartItemRemoveButton({
  userId,
  productId,
}: CartItemRemoveButtonProps) {
  const router = useRouter()
  const [isUpdating, setIsUpdating] = useState(false)

  const onRemoveBtnClick = async function () {
    setIsUpdating(true)

    try {
      await fetch(`/api/users/${userId}/cart/${productId}`, {
        method: 'DELETE',
      })
      router.refresh()
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <button
      type='button'
      className='ml-1 rounded-md bg-red-100 p-1 text-red-600 transition-colors hover:bg-red-200 disabled:opacity-50'
      onClick={onRemoveBtnClick}
      disabled={isUpdating}
    >
      <span className='sr-only'>Remove product</span>
      <TrashIcon className='h-4 w-4' aria-hidden='true' />
    </button>
  )
}
