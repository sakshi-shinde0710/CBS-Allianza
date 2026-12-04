// Client for the CBS backend (backend/ in this repository).
// In development Vite proxies /api to the Spring Boot server (see vite.config.js);
// set VITE_API_BASE_URL to call another server instead.
import { useEffect, useState } from 'react'

const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
const USER_ID = import.meta.env.VITE_CBS_USER_ID || 'WEBUSER'

export class ApiError extends Error {
  constructor(message, status, errors = {}) {
    super(message)
    this.status = status
    this.errors = errors
  }
}

/** Sends a request and returns `data` from the {success, message, data, errors} envelope. */
async function request(path, { method = 'GET', body, form } = {}) {
  const headers = { 'X-User-Id': USER_ID }
  let payload
  if (form) {
    payload = form
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }
  let response
  try {
    response = await fetch(`${BASE_URL}/api${path}`, { method, headers, body: payload })
  } catch {
    throw new ApiError('Cannot reach the CBS server. Check that the backend is running.', 0)
  }
  let envelope = null
  try {
    envelope = await response.json()
  } catch {
    // non-JSON reply (e.g. proxy error page)
  }
  if (!response.ok || !envelope?.success) {
    const message = envelope?.message
      || (response.status === 502 || response.status === 504
        ? 'Cannot reach the CBS server. Check that the backend is running.'
        : `Request failed (${response.status}).`)
    throw new ApiError(message, response.status, envelope?.errors || {})
  }
  return envelope.data
}

const query = (params) => {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') search.append(key, value)
  })
  const text = search.toString()
  return text ? `?${text}` : ''
}

// ------------------------------------------------------------------ conversions

/** '' -> null, recursively, so empty form fields are sent as "not given". */
export const blankToNull = (value) => {
  if (Array.isArray(value)) return value.map(blankToNull)
  if (value && typeof value === 'object' && !(value instanceof Blob)) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, blankToNull(item)]))
  }
  if (typeof value === 'string' && value.trim() === '') return null
  return value
}

/** API value -> form value: null -> '', true/false -> 'Yes'/'No', numbers -> strings. */
export const toFormValue = (value) => {
  if (value === null || value === undefined) return ''
  if (value === true) return 'Yes'
  if (value === false) return 'No'
  return String(value)
}

export const toFormValues = (object) =>
  Object.fromEntries(Object.entries(object || {}).map(([key, value]) => [key, toFormValue(value)]))

const hasContent = (row, keys) => keys.some((key) => String(row[key] ?? '').trim() !== '')
export { hasContent }

// ------------------------------------------------------------------ lookups

const lookupCache = new Map()

export function fetchLookup(type) {
  if (!lookupCache.has(type)) {
    const promise = request(`/lookups/${type}`).catch((error) => {
      lookupCache.delete(type)
      throw error
    })
    lookupCache.set(type, promise)
  }
  return lookupCache.get(type)
}

/**
 * Loads dropdown values from PP7003A. Returns { TYPE: ['Description', ...] }; types that
 * could not be loaded are left out so screens fall back to their built-in options.
 */
export function useLookups(types) {
  const key = types.join(',')
  const [options, setOptions] = useState({})
  useEffect(() => {
    let active = true
    key.split(',').filter(Boolean).forEach((type) => {
      fetchLookup(type)
        .then((items) => {
          if (active) setOptions((current) => ({ ...current, [type]: items.map((item) => item.description) }))
        })
        .catch(() => {})
    })
    return () => { active = false }
  }, [key])
  return options
}

// ------------------------------------------------------------------ customers

export const customerApi = {
  search: (params) => request(`/customers${query(params)}`),
  header: (custId) => request(`/customers/${custId}`),
  byCustomerNo: (customerNo) => request(`/customers/by-no/${encodeURIComponent(customerNo)}`),
  duplicateCheck: (params) => request(`/customers/duplicate-check${query(params)}`),

  getKyc: (custId) => request(`/customers/${custId}/kyc`),
  saveKyc: (custId, body) => request(`/customers/${custId}/kyc`, { method: 'PUT', body: blankToNull(body) }),
  reKyc: (custId, body) => request(`/customers/${custId}/rekyc`, { method: 'POST', body: blankToNull(body) }),
  saveFacilities: (custId, facilities) =>
    request(`/customers/${custId}/facilities`, { method: 'PUT', body: blankToNull({ facilities }) }),
  saveAddresses: (custId, addresses) =>
    request(`/customers/${custId}/addresses`, { method: 'PUT', body: blankToNull({ addresses }) }),
  saveContact: (custId, body) => request(`/customers/${custId}/contact`, { method: 'PUT', body: blankToNull(body) }),
  getTds: (custId) => request(`/customers/${custId}/tds`),
  saveTds: (custId, body) => request(`/customers/${custId}/tds`, { method: 'PUT', body: blankToNull(body) }),

  createIndividual: (body) => request('/customers/individual', { method: 'POST', body: blankToNull(body) }),
  getIndividual: (custId) => request(`/customers/individual/${custId}`),
  getIndividualBasic: (custId) => request(`/customers/individual/${custId}/basic`),
  updateIndividualBasic: (custId, body) =>
    request(`/customers/individual/${custId}/basic`, { method: 'PUT', body: blankToNull(body) }),
  saveEmployment: (custId, body) =>
    request(`/customers/individual/${custId}/employment`, { method: 'PUT', body: blankToNull(body) }),
  saveNetworth: (custId, body) =>
    request(`/customers/individual/${custId}/networth`, { method: 'PUT', body: blankToNull(body) }),
  saveIndividualFatca: (custId, body) =>
    request(`/customers/individual/${custId}/fatca`, { method: 'PUT', body: blankToNull(body) }),

  createCorporate: (body) => request('/customers/corporate', { method: 'POST', body: blankToNull(body) }),
  getCorporate: (custId) => request(`/customers/corporate/${custId}`),
  getCorporateBasic: (custId) => request(`/customers/corporate/${custId}/basic`),
  updateCorporateBasic: (custId, body) =>
    request(`/customers/corporate/${custId}/basic`, { method: 'PUT', body: blankToNull(body) }),
  saveRelatedParties: (custId, relatedParties) =>
    request(`/customers/corporate/${custId}/related-parties`, { method: 'PUT', body: blankToNull({ relatedParties }) }),
  saveCorporateFatca: (custId, body) =>
    request(`/customers/corporate/${custId}/fatca`, { method: 'PUT', body: blankToNull(body) }),

  listDocuments: (custId) => request(`/customers/${custId}/documents`),
  createDocument: (custId, fields, file) =>
    request(`/customers/${custId}/documents`, { method: 'POST', form: documentForm(fields, file) }),
  updateDocument: (custId, srNo, fields, file) =>
    request(`/customers/${custId}/documents/${srNo}`, { method: 'PUT', form: documentForm(fields, file) }),
  deleteDocument: (custId, srNo) => request(`/customers/${custId}/documents/${srNo}`, { method: 'DELETE' }),
  documentFileUrl: (fileUrl) => `${BASE_URL}${fileUrl}`,

  getSignaturePhoto: (custId) => request(`/customers/${custId}/signature-photo`),
  saveSignaturePhoto: (custId, { effectiveDate, photograph, signature }) => {
    const form = new FormData()
    if (effectiveDate) form.append('effectiveDate', effectiveDate)
    if (photograph) form.append('photograph', photograph)
    if (signature) form.append('signature', signature)
    return request(`/customers/${custId}/signature-photo`, { method: 'PUT', form })
  },
}

function documentForm(fields, file) {
  const form = new FormData()
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') form.append(key, value)
  })
  if (file) form.append('file', file)
  return form
}

/**
 * Finds a customer by Customer No. Returns the header ({custId, customerNo, customerCategory,
 * customerName, ...}).
 */
export const findCustomer = (customerNo) => customerApi.byCustomerNo(String(customerNo).trim())

/** One-line summary of a duplicate-check result. */
export function describeDuplicates(matches) {
  if (!matches.length) return 'No existing customer has the same PAN, Aadhaar, passport, or name and date of birth.'
  const labels = { pan: 'PAN', aadhaar: 'Aadhaar', passportNo: 'Passport', nameAndDateOfBirth: 'Name + DOB' }
  return `Possible duplicate: ${matches.map(({ customer, matchedOn }) =>
    `${customer.customerNo} ${customer.customerName || ''} (${matchedOn.map((field) => labels[field] || field).join(', ')})`,
  ).join('; ')}`
}
