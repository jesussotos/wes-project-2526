// Shared Tailwind classes for the authentication forms (sign in / sign up),
// following the colour palette used across the rest of the web application.

const inputBase =
  'peer mt-2 block w-full rounded-md border border-[#e8d9c5] bg-white px-3 py-2 text-sm text-[#3d3028] shadow-sm placeholder:text-[#b8a593] focus:border-[#a14d32] focus:outline-none focus:ring-1 focus:ring-[#a14d32]'

// Inputs with a placeholder: errors are highlighted once the user has typed
// something and left the field.
export const inputClasses =
  inputBase +
  ' invalid:[&:not(:placeholder-shown):not(:focus)]:border-red-500 invalid:[&:not(:placeholder-shown):not(:focus)]:ring-1 invalid:[&:not(:placeholder-shown):not(:focus)]:ring-red-500'

// Date inputs do not support :placeholder-shown, so the error styles are only
// added (from the component) once the field has a value.
export const dateInputClasses = inputBase
export const dateInputInvalidClasses =
  'invalid:[&:not(:focus)]:border-red-500 invalid:[&:not(:focus)]:ring-1 invalid:[&:not(:focus)]:ring-red-500'

export const labelClasses = 'block text-sm font-medium text-[#3d3028]'

export const fieldErrorClasses =
  'mt-2 hidden text-xs text-red-600 peer-[&:not(:placeholder-shown):not(:focus):invalid]:block'

export const dateFieldErrorClasses =
  'mt-2 hidden text-xs text-red-600 peer-[&:not(:focus):invalid]:block'

export const formErrorClasses =
  'rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700'

export const submitButtonClasses =
  'flex w-full justify-center rounded-full bg-[#a14d32] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#873d27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a14d32] disabled:cursor-wait disabled:opacity-60 group-invalid:pointer-events-none group-invalid:opacity-40'
