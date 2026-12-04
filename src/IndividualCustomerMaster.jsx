import { useEffect, useMemo, useState } from 'react'
import { calculateAge, validatePage } from './validation.js'
import { ApiError, customerApi, describeDuplicates, hasContent, toFormValues, useLookups } from './api/cbsApi.js'
import { allSubmodules, customerNavigationGroups } from './customerNavigation.js'
import { isLastRowComplete, ROW_VALIDATION_MESSAGE } from './rowValidation.js'
import './IndividualCustomerMaster.css'

const tabs = [
  'Basic Info',
  'KYC Details',
  'Facilities',
  'Address',
  'Employment Details',
  'Networth',
  'Fatca Details',
  'Documents Upload',
]
const individualPageRoutes = customerNavigationGroups[0].items.map(({ id }) => id)

const kycNameField = {
  name: 'kycName',
  label: 'KYC Name',
  parts: ['kycTitle', 'kycFirstName', 'kycMiddleName', 'kycLastName'],
  titleOptions: true,
}

const customerOpenDateField = {
  name: 'customerOpenDate',
  label: 'Customer Open Date',
  type: 'date',
}

const contextFields = [kycNameField, customerOpenDateField]

const basicFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits', action: 'Load' },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'groupCustomerNo', label: 'Group Customer No', type: 'digits' },
  kycNameField,
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'dateOfBirth', label: 'DOB', type: 'date' },
  { name: 'age', label: 'Age', type: 'readonly' },
  { name: 'placeOfBirth', label: 'Place of Birth' },
  { name: 'pan', label: 'PAN Card', maxLength: 10, action: 'Validate' },
  { name: 'aadhaar', label: 'Aadhar Card', type: 'digits', maxLength: 12, action: 'Validate' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Individual', 'Proprietary'], lookup: 'CUSTOMER_TYPE', lookupFilter: ['Individual', 'Proprietary'] },
  { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], lookup: 'GENDER' },
  { name: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['Single', 'Married', 'Widowed', 'Divorced'], lookup: 'MARITAL_STATUS' },
  { name: 'physicalStatus', label: 'Physical Status', type: 'select', options: ['Normal', 'Visually Impaired', 'Hearing Impaired', 'Other'], lookup: 'PHYSICAL_STATUS' },
  { name: 'religion', label: 'Religion', type: 'select', options: ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other'], lookup: 'RELIGION' },
  { name: 'caste', label: 'Caste' },
  { name: 'scCategory', label: 'SC Category', type: 'select', options: ['Yes', 'No'] },
  { name: 'minorIndicator', label: 'Minor Indicator', type: 'readonly' },
  { name: 'fatherName', label: 'Father’s Name', parts: ['fatherTitle', 'fatherFirstName', 'fatherMiddleName', 'fatherLastName'], titleOptions: true },
  { name: 'motherName', label: 'Mother’s Name', parts: ['motherTitle', 'motherFirstName', 'motherMiddleName', 'motherLastName'], titleOptions: true },
  { name: 'minorTurnedMajorOn', label: 'Minor turned Major on', type: 'readonly' },
  { name: 'resident', label: 'Resident', type: 'readonly' },
  { name: 'residentialStatus', label: 'Residential Status', type: 'select', options: ['Resident Individual', 'Non-Resident Indian', 'Foreign National'], lookup: 'RESIDENTIAL_STATUS' },
  { name: 'passportNo', label: 'Passport No' },
  { name: 'passportIssueDate', label: 'Issue Date', type: 'date' },
  { name: 'passportExpiryDate', label: 'Expiry Date', type: 'date' },
  { name: 'seniorCitizen', label: 'Sr. Citizen', type: 'readonly' },
  { name: 'staffIndicator', label: 'Staff Indicator', type: 'readonly' },
  { name: 'employeeId', label: 'Employee ID' },
  { name: 'noOfChildren', label: 'No of Children', type: 'digits' },
  { name: 'spouseName', label: 'Spouse Name', parts: ['spouseTitle', 'spouseFirstName', 'spouseMiddleName', 'spouseLastName'], titleOptions: true },
  { name: 'dependents', label: 'No of Dependents', type: 'digits' },
  { name: 'educationQualification', label: 'Education Qualification', type: 'select', options: ['Primary', 'Secondary', 'Graduate', 'Post Graduate', 'Other'], lookup: 'EDUCATION' },
  { name: 'nationality', label: 'Nationality', type: 'select', options: ['Indian', 'Other'], lookup: 'NATIONALITY' },
  { name: 'customerStatus', label: 'Customer Status', type: 'select', options: ['Active', 'Inactive', 'Prospect'], lookup: 'CUSTOMER_STATUS' },
  { name: 'tdsFlag', label: 'TDS Flag', type: 'select', options: ['Yes', 'No'] },
  { name: 'form121SubmissionDate', label: 'Form 121 Submission Date', type: 'date' },
]

const basicRows = [
  ['customerNo', 'homeBranch', null, 'groupCustomerNo'],
  ['kycName', 'basicActions', 'pan'],
  ['aliasName', 'aadhaar'],
  ['dateOfBirth', 'age', 'placeOfBirth', 'gender'],
  ['fatherName', null, 'maritalStatus'],
  ['motherName', null, 'seniorCitizen'],
  ['customerType', 'physicalStatus', 'religion', 'caste'],
  ['scCategory', 'passportNo', 'passportIssueDate', 'passportExpiryDate'],
  ['spouseName', null, 'minorIndicator'],
  ['noOfChildren', 'dependents', null, 'minorTurnedMajorOn'],
  ['staffIndicator', 'employeeId', 'resident', 'residentialStatus'],
  ['customerStatus', 'nationality', null, 'educationQualification'],
  ['tdsFlag', null, null, 'form121SubmissionDate'],
]

const kycFields = [
  { name: 'kycDate', label: 'KYC Date', type: 'date' },
  { name: 'kycRating', label: 'KYC Rating', type: 'select', options: ['Low', 'Medium', 'High'], lookup: 'RISK_RATING' },
  { name: 'ckycGenerationDate', label: 'CKYC Generation Date', type: 'date' },
  { name: 'amlRating', label: 'AML Rating', type: 'select', options: ['Low', 'Medium', 'High'], lookup: 'RISK_RATING' },
  { name: 'ckycStatus', label: 'CKYC Status', type: 'select', options: ['Not Registered', 'Registered', 'Pending'], lookup: 'CKYC_STATUS' },
  { name: 'pepIndicator', label: 'PEP Indicator', type: 'select', options: ['No', 'Yes', 'Related to PEP'], lookup: 'PEP_INDICATOR' },
  { name: 'amlRatingDate', label: 'AML Rating Date', type: 'date' },
  { name: 'ckycNo', label: 'CKYC No', type: 'digits', maxLength: 14 },
  { name: 'ckycFileGeneratedDate', label: 'CKYC File Generated Date', type: 'date' },
  { name: 'nextKycReviewDate', label: 'Next KYC Review Date', type: 'date' },
  { name: 'riskProfileExpiryDate', label: 'Risk Profile Expiry Date', type: 'date' },
  { name: 'kycCompliant', label: 'KYC Compliant Indicator', type: 'select', options: ['Yes', 'No'] },
]

const facilityContext = contextFields

const addressFields = [
  { name: 'addressType', label: 'Address Type', type: 'select', options: ['Residential', 'Permanent', 'Communication', 'Office'], lookup: 'ADDRESS_TYPE' },
  { name: 'addressValidFrom', label: 'Address Valid from', type: 'date' },
  { name: 'addressNoOfYears', label: 'No of yrs', type: 'digits' },
  { name: 'flatHouseNo', label: 'Flat / House No' },
  { name: 'roadStreetName', label: 'Road / Street Name' },
  { name: 'landmark', label: 'Landmark' },
  { name: 'town', label: 'Town' },
  { name: 'city', label: 'City' },
  { name: 'state', label: 'State' },
  { name: 'pinCode', label: 'PinCode', type: 'digits', maxLength: 6, inputMode: 'numeric' },
  { name: 'country', label: 'Country', type: 'select', options: ['India', 'Other'], lookup: 'COUNTRY' },
]

const phoneFields = [
  { name: 'registeredMobile', label: 'Registered Mobile', type: 'digits', maxLength: 10, inputMode: 'numeric' },
  { name: 'alternateMobile', label: 'Alternate Mobile', type: 'digits', maxLength: 10, inputMode: 'numeric' },
  { name: 'personalMailId', label: 'Personal Mail ID', type: 'email' },
]

const employmentFields = [
  { name: 'occupation', label: 'Occupation' },
  { name: 'designation', label: 'Designation' },
  { name: 'workExperience', label: 'No of years of service', type: 'number', min: 0, step: '0.1' },
  { name: 'employerName', label: 'Name of the Employer' },
  { name: 'employerLocation', label: 'Location' },
  { name: 'employeeCode', label: 'Employee Code' },
  { name: 'natureOfBusiness', label: 'Nature of Business' },
  { name: 'entityRegistered', label: 'Entity Registered', type: 'select', options: ['Yes', 'No'] },
  { name: 'companyMailId', label: 'Company Mail ID', type: 'email' },
]

const networthFields = [
  { name: 'networthDesignation', label: 'Designation', type: 'readonly' },
  { name: 'grossIncome', label: 'Gross Income', type: 'number', min: 0, step: '0.01' },
  { name: 'netIncome', label: 'Net Income', type: 'number', min: 0, step: '0.01' },
  { name: 'sourceOfIncome', label: 'Source of Income' },
  { name: 'additionalIncome', label: 'Additional Income', type: 'number', min: 0, step: '0.01' },
  { name: 'totalIncome', label: 'Total Income', type: 'number', min: 0, step: '0.01' },
  { name: 'networthRs', label: 'Networth Rs.', type: 'number', min: 0, step: '0.01' },
  { name: 'totalOutgoings', label: 'Total Outgoings', type: 'number', min: 0, step: '0.01' },
]

const fatcaFields = [
  { name: 'countryOfBirth', label: 'Country of Birth', type: 'select', options: ['India', 'Other'], lookup: 'COUNTRY' },
  { name: 'placeOfBirthFatca', label: 'Place of Birth' },
  { name: 'fatcaNationality', label: 'Nationality', type: 'select', options: ['Indian', 'Other'], lookup: 'NATIONALITY' },
  { name: 'cityOfBirth', label: 'City of Birth' },
  { name: 'citizenship', label: 'Citizenship' },
  { name: 'countryOfResidence', label: 'Country of Residence', type: 'select', options: ['India', 'Other'], lookup: 'COUNTRY' },
]

const fieldGroups = [
  [{ fields: basicFields }],
  [{ fields: [...contextFields, ...kycFields] }],
  [{ fields: facilityContext }],
  [{ fields: [...contextFields, ...addressFields, ...phoneFields] }],
  [{ fields: [...contextFields, ...employmentFields] }],
  [{ fields: [...contextFields, ...networthFields] }],
  [{ fields: [...contextFields, ...fatcaFields] }],
  [{ fields: contextFields }],
]

// ------------------------------------------------------------------ backend mapping

const DERIVED_FIELDS = new Set(['age', 'minorIndicator', 'minorTurnedMajorOn', 'resident', 'seniorCitizen', 'staffIndicator'])
const fieldKeys = (fields) => fields.flatMap((field) => field.parts || [field.name])
const BASIC_KEYS = [...fieldKeys(basicFields.filter((field) => !DERIVED_FIELDS.has(field.name))), 'customerOpenDate']
const BASIC_KEY_SET = new Set(BASIC_KEYS)
const KYC_KEYS = fieldKeys(kycFields)
const CONTACT_KEYS = fieldKeys(phoneFields)
const EMPLOYMENT_KEYS = fieldKeys(employmentFields)
const NETWORTH_KEYS = fieldKeys(networthFields).filter((key) => key !== 'networthDesignation')
const FATCA_KEYS = fieldKeys(fatcaFields)
const ADDRESS_KEYS = fieldKeys(addressFields).filter((key) => key !== 'addressNoOfYears')
const DOCUMENT_KEYS = ['documentName', 'documentNumber', 'issueDate', 'placeOfIssue', 'expiryDate', 'remarks']
const LOOKUP_TYPES = [...new Set(['TITLE', ...[...basicFields, ...kycFields, ...addressFields, ...fatcaFields]
  .map((field) => field.lookup).filter(Boolean)])]

// tab index -> section saved by its OK button (tab 3 saves addresses and contact)
const TAB_SECTIONS = ['basic', 'kyc', 'facilities', 'contact', 'employment', 'networth', 'fatca', 'documents']
const SECTION_TABS = {
  basic: 0, kyc: 1, facilities: 2, addresses: 3, contact: 3, employment: 4, networth: 5, fatca: 6, documents: 7,
}
const SECTION_ORDER = ['basic', 'kyc', 'facilities', 'addresses', 'contact', 'employment', 'networth', 'fatca', 'documents']
const SECTION_LABELS = {
  basic: 'Basic Info', kyc: 'KYC Details', facilities: 'Facilities', addresses: 'Address', contact: 'Phone / Email',
  employment: 'Employment Details', networth: 'Networth', fatca: 'Fatca Details', documents: 'Documents',
}

/** Backend field name -> the form field that shows its error (name parts share one message). */
const basicErrorKey = (key) => {
  const part = key.match(/^(kyc|father|mother|spouse)(Title|FirstName|MiddleName|LastName)$/)
  return part ? `${part[1]}Name` : key
}

const createRows = (count) => Array.from({ length: count }, (_, index) => ({ id: index + 1 }))
const createFacilityRows = () => []

export function BankingHeader({
  pageTitle,
  searchValue = '',
  searchMessage,
  onSearchChange,
  onSearch,
  onNavigateHome,
}) {
  const searchTerm = (searchValue || '').trim().toLowerCase()
  const matchingModuleOptions = useMemo(() => {
    if (!searchTerm) return []

    const moduleSearchOptions = [
      { label: 'Customer Details', searchText: 'customer details customer' },
      { label: 'Deposit Module', searchText: 'deposit module deposit' },
      { label: 'Product & Parameters', searchText: 'product & parameters product and parameters product parameters' },
      { label: 'Standing Instructions Module', searchText: 'standing instruction standing instructions module si' },
      { label: 'Cheque Book Module', searchText: 'cheque book module cheque' },
      { label: 'User Module', searchText: 'user module user' },
      { label: 'Share Module', searchText: 'share module share' },
      { label: 'Parameters Module', searchText: 'parameters module parameters' },
      { label: 'Bank Module', searchText: 'bank module bank' },
      { label: 'Locker Module', searchText: 'locker module locker' },
      { label: 'Transaction Module', searchText: 'transaction module transaction' },
      { label: 'Loan Module', searchText: 'loan module loan' },
      { label: 'Account Module', searchText: 'account module account' },
      { label: 'Charges Module', searchText: 'charges module charges tax code' },
    ]

    const matchingModules = moduleSearchOptions.filter(
      ({ label, searchText: optionText }) =>
        label.toLowerCase().includes(searchTerm) || optionText.includes(searchTerm)
    )

    const matchingSubmodules = allSubmodules
      .filter((sub) => {
        const name = sub.name.toLowerCase()
        const prog = (sub.programName || '').toLowerCase()
        const table = (sub.tableName || '').toLowerCase()
        return name.includes(searchTerm) || prog.includes(searchTerm) || table.includes(searchTerm)
      })
      .map((sub) => ({
        label: sub.name,
      }))

    const seen = new Set()
    const results = []
    for (const item of [...matchingModules, ...matchingSubmodules]) {
      if (!seen.has(item.label)) {
        seen.add(item.label)
        results.push(item)
      }
    }
    return results
  }, [searchTerm])
  const date = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date()).replaceAll(' ', '-')

  return (
    <header className="bank-header">
      <div className="bank-topline">
        <div
          className="bank-brand"
          onClick={onNavigateHome}
          style={{ cursor: onNavigateHome ? 'pointer' : 'default' }}
          title={onNavigateHome ? 'Return to Home / Dashboard' : undefined}
        >
          <div className="allianza-logo" aria-label="Allianza logo">
            <svg viewBox="0 0 42 42" role="img" aria-hidden="true">
              <path d="M21 3 39 36H3L21 3Z" fill="none" stroke="currentColor" strokeWidth="2.3" />
              <path d="m21 14 11.5 21h-23L21 14Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M15.5 25h11" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span>ALLIANZA</span>
          </div>
          <strong>Name of the Bank</strong>
        </div>
        <div className="bank-meta"><span>Operation Date</span><strong>{date}</strong></div>
        <div className="bank-meta"><span>Branch</span><strong>—</strong></div>
        <div className="bank-meta system-date"><span>System Date</span><strong>{date}</strong></div>
        <div className="bank-meta user-meta"><span>User</span><strong><span className="user-icon" aria-hidden="true">●</span> Current User</strong></div>
      </div>
      <div className="bank-titleline">
        <strong
          className="product-name"
          onClick={onNavigateHome}
          style={{ cursor: onNavigateHome ? 'pointer' : 'default' }}
          title={onNavigateHome ? 'Return to Home / Dashboard' : undefined}
        >
          NexCoreCBS
        </strong>
        <strong className="screen-title">{pageTitle}</strong>
        <form className="header-search" onSubmit={(event) => {
          event.preventDefault()
          onSearch()
        }}>
          <div className="header-search-controls">
            <input
              type="search"
              aria-label="Search modules"
              aria-autocomplete="list"
              aria-controls="header-search-results"
              aria-expanded={matchingModuleOptions.length > 0}
              placeholder="Search modules"
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
            />
            <button type="submit">Go</button>
          </div>
          {matchingModuleOptions.length > 0 && (
            <div
              className="header-search-results"
              id="header-search-results"
              role="listbox"
              aria-label="Search results"
              style={{ maxHeight: '320px', overflowY: 'auto' }}
            >
              {matchingModuleOptions.map(({ label }) => (
                <button
                  type="button"
                  role="option"
                  aria-selected="false"
                  className="header-search-result"
                  key={label}
                  onClick={() => {
                    onSearchChange(label)
                    onSearch(label)
                  }}
                >
                  <strong>{label}</strong>
                </button>
              ))}
            </div>
          )}
          {searchMessage && <span className="header-search-message" role="status">{searchMessage}</span>}
        </form>
      </div>
    </header>
  )
}

export function BackButton() {
  return null
}

function FormField({ field, value, error, onChange, onBlur, onAction, idPrefix = '', compact = false, reserveError = false }) {
  const fieldKey = field.name
  const controlId = `${idPrefix}${field.name}`
  const errorId = `${idPrefix}${field.name}-error`
  const common = {
    id: controlId,
    name: field.name,
    value: value ?? '',
    onChange: (event) => onChange(field.name, event.target.value),
    onBlur: () => onBlur(fieldKey),
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    maxLength: field.maxLength,
    inputMode: field.inputMode,
  }
  let control
  if (field.parts) {
    control = (
      <div className="name-parts">
        {field.parts.map((part, index) => (
          field.titleOptions && index === 0 ? (
            <select
              key={part}
              id={`${idPrefix}${part}`}
              name={part}
              value={value?.[part] ?? ''}
              aria-label={`${field.label} title`}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              onChange={(event) => onChange(part, event.target.value)}
              onBlur={() => onBlur(field.name)}
            >
              <option value=""> </option>
              {(field.titleChoices || ['Mr.', 'Mrs.', 'Miss.', 'Ms.', 'Dr.']).map((title) => <option key={title} value={title}>{title}</option>)}
            </select>
          ) : (
            <input
              key={part}
              id={`${idPrefix}${part}`}
              name={part}
              value={value?.[part] ?? ''}
              maxLength={field.partMaxLength}
              placeholder=""
              aria-label={`${field.label} ${['first', 'middle', 'last'][index - (field.titleOptions ? 1 : 0)] || index + 1}`}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${idPrefix}${field.name}-error` : undefined}
              onChange={(event) => onChange(part, event.target.value)}
              onBlur={() => onBlur(field.name)}
            />
          )
        ))}
      </div>
    )
  } else if (field.type === 'select') {
    control = (
      <select {...common} value={value ?? ''}>
        <option value="">-- Select --</option>
        {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    )
  } else if (field.type === 'readonly') {
    control = <input {...common} readOnly placeholder="" />
  } else {
    control = (
      <input
        {...common}
        type={field.type === 'digits' ? 'text' : field.type || 'text'}
        inputMode={field.type === 'digits' ? 'numeric' : field.inputMode}
        min={field.min}
        step={field.step}
        placeholder=""
        onChange={field.type === 'digits' ? (event) => onChange(field.name, event.target.value.replace(/\D/g, '')) : common.onChange}
        onKeyDown={field.type === 'number' || field.type === 'digits' ? (event) => {
          if (['e', 'E', '+', '-'].includes(event.key)) event.preventDefault()
        } : undefined}
      />
    )
  }
  return (
    <div className={`field ${field.wide ? 'field-wide' : ''} ${field.parts ? 'field-multipart' : ''} ${field.name === 'kycName' ? 'field-kyc-name' : ''} ${compact ? 'compact-field' : ''}`}>
      <label htmlFor={`${idPrefix}${field.parts?.[0] || field.name}`}>{field.label}{field.required && <span className="required-mark"> *</span>}</label>
      {field.action ? (
        <div className="input-action-group">
          {control}
          <button type="button" className="small-action-button" onClick={() => onAction(field.name)}>{field.action}</button>
        </div>
      ) : control}
      {error
        ? <span className="field-error" id={errorId} role="alert">{error}</span>
        : reserveError && <span className="field-error field-error-placeholder" aria-hidden="true">&nbsp;</span>}
    </div>
  )
}

function DocumentUpload({ rows, files, errors, onFieldChange, onChoose, onRemove, onAdd }) {
  const previews = useMemo(() => {
    const urls = {}
    Object.entries(files).forEach(([id, file]) => {
      if (file.type.startsWith('image/')) urls[id] = URL.createObjectURL(file)
      else if (file.type === 'application/pdf') urls[id] = URL.createObjectURL(file)
    })
    return urls
  }, [files])

  useEffect(() => () => Object.values(previews).forEach((url) => URL.revokeObjectURL(url)), [previews])

  return (
    <div className="documents-panel">
      <div className="document-toolbar">
        <span />
        <button className="small-action-button add-button" type="button" onClick={onAdd}>Add Row</button>
      </div>
      <p className="form-note">Accepted formats: PDF, JPG, JPEG, PNG. Maximum file size: 5 MB per file.</p>
      <div className="table-scroll">
        <table className="document-table">
          <thead>
            <tr>
              <th>Sr</th>
              <th>Document Name</th>
              <th>Document Number</th>
              <th>Date of issue</th>
              <th>Place of Issue</th>
              <th>Date of Expiry</th>
              <th>Remarks</th>
              <th>Upload</th>
              <th>View</th>
              <th>Remove Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const file = files[row.id]
              const errorId = `document-${row.id}-error`
              return (
                <tr key={row.id}>
                  <td>{index + 1}</td>
                  {[
                    ['documentName', 'Document Name', 'text'],
                    ['documentNumber', 'Document Number', 'text'],
                    ['issueDate', 'Date of issue', 'date'],
                    ['placeOfIssue', 'Place of Issue', 'text'],
                    ['expiryDate', 'Date of Expiry', 'date'],
                    ['remarks', 'Remarks', 'text'],
                  ].map(([name, label, type]) => (
                    <td key={name}>
                      <input
                        className="table-input"
                        type={type}
                        aria-label={`${label}, row ${index + 1}`}
                        value={row[name] ?? ''}
                        onChange={(event) => onFieldChange(row.id, name, event.target.value)}
                      />
                    </td>
                  ))}
                  <td>
                    <label className="upload-button" htmlFor={`document-upload-${row.id}`}>Upload</label>
                    <input
                      className="visually-hidden"
                      id={`document-upload-${row.id}`}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                      onChange={(event) => {
                        onChoose(row.id, event.target.files?.[0])
                        event.target.value = ''
                      }}
                      aria-describedby={errors[row.id] ? errorId : undefined}
                    />
                    {errors[row.id] && <span className="field-error document-error" id={errorId} role="alert">{errors[row.id]}</span>}
                    {(file || row.fileName) && <span className="selected-file" title={file?.name || row.fileName}>{file?.name || row.fileName}</span>}
                  </td>
                  <td>
                    <button
                      className="row-action"
                      type="button"
                      disabled={!file && !row.fileUrl}
                      onClick={() => window.open(file ? previews[row.id] : customerApi.documentFileUrl(row.fileUrl), '_blank', 'noopener,noreferrer')}
                    >
                      View
                    </button>
                  </td>
                  <td>
                    {(file || row.srNo || hasContent(row, ['documentName', 'documentNumber', 'remarks'])) && <button className="text-button remove-button" type="button" onClick={() => {
                      if (window.confirm('Are you sure you want to remove this document?')) onRemove(row.id)
                    }}>Remove</button>}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function IndividualCustomerMaster({
  page = individualPageRoutes[0],
  pageTitle = 'Individual Customer Master',
  onPageChange,
  onBack,
  searchValue,
  searchMessage,
  onSearchChange,
  onSearch,
}) {
  const routeTab = Math.max(0, individualPageRoutes.indexOf(page))
  const activeTab = routeTab
  const [operationStarted, setOperationStarted] = useState(routeTab !== 0)
  const [operationMode, setOperationMode] = useState('Create')
  const [opBranch, setOpBranch] = useState('')
  const [opCustomerNo, setOpCustomerNo] = useState('')
  const [addressSubtab, setAddressSubtab] = useState('address')
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [facilities, setFacilities] = useState(createFacilityRows)
  const [addressRows, setAddressRows] = useState([{ id: 1 }])
  const [assetRows, setAssetRows] = useState(createRows(2))
  const [loanRows, setLoanRows] = useState(createRows(2))
  const [documentRows, setDocumentRows] = useState([])
  const [nextFacilityId, setNextFacilityId] = useState(1)
  const [nextAddressId, setNextAddressId] = useState(2)
  const [nextDocumentId, setNextDocumentId] = useState(1)
  const [editingAssetId, setEditingAssetId] = useState(null)
  const [editingLoanId, setEditingLoanId] = useState(null)
  const [editingFacility, setEditingFacility] = useState(null)
  const [viewFacility, setViewFacility] = useState(null)
  const [files, setFiles] = useState({})
  const [documentErrors, setDocumentErrors] = useState({})
  const [notice, setNotice] = useState('')
  const [customer, setCustomer] = useState(null)
  const [dirty, setDirty] = useState(() => new Set())
  const [deletedDocuments, setDeletedDocuments] = useState([])
  const [signatureSrNos, setSignatureSrNos] = useState([])
  const [busy, setBusy] = useState(false)
  const lookups = useLookups(LOOKUP_TYPES)

  const markDirty = (...sections) => setDirty((current) => new Set([...current, ...sections]))
  const pick = (keys) => Object.fromEntries(keys.map((key) => [key, values[key]]))

  const selectTab = (index) => {
    setNotice('')
    onPageChange(individualPageRoutes[index])
  }

  const setField = (name, value) => {
    const formattedValue = name === 'pan' ? value.toUpperCase() : value
    const nextValues = { ...values, [name]: formattedValue }
    setValues(nextValues)
    const section = BASIC_KEY_SET.has(name) ? 'basic' : TAB_SECTIONS[activeTab]
    // Customer No only picks which customer to load; it is not an edit.
    if (section && name !== 'customerNo') markDirty(section)
    const updatedErrors = validatePage(activeTab, nextValues, facilities, addressRows, assetRows, loanRows)
    const pageFields = new Set(fieldGroups[activeTab]?.flatMap((group) =>
      group.fields.flatMap((field) => [field.name, ...(field.parts || [])]),
    ) || [])
    setErrors((current) => {
      const next = { ...current }
      Object.keys(current).forEach((key) => {
        if (!pageFields.has(key)) return
        if (key in updatedErrors) next[key] = updatedErrors[key]
        else delete next[key]
      })
      return next
    })
    if (notice) setNotice('')
  }

  const validateField = (name) => {
    const fieldErrors = validatePage(activeTab, values, facilities, addressRows, assetRows, loanRows)
    setErrors((current) => {
      const next = { ...current }
      if (fieldErrors[name]) next[name] = fieldErrors[name]
      else delete next[name]
      return next
    })
  }

  const validateIdentityFormat = (name) => {
    const fieldErrors = validatePage(0, values, facilities, addressRows, assetRows, loanRows)
    if (fieldErrors[name]) {
      setErrors((current) => ({ ...current, [name]: fieldErrors[name] }))
      setNotice(fieldErrors[name])
      return
    }
    setErrors((current) => {
      const next = { ...current }
      delete next[name]
      return next
    })
    const label = name === 'pan' ? 'PAN' : 'Aadhaar'
    setNotice(`${label} format is valid. No external verification was performed.`)
  }

  const checkTab = (tabIndex) => {
    const nextErrors = validatePage(tabIndex, values, facilities, addressRows, assetRows, loanRows, operationMode)
    if (tabIndex === 7) {
      Object.entries(documentErrors).forEach(([id, message]) => {
        nextErrors[`document-${id}`] = message
      })
    }
    const pageFields = new Set(tabIndex === 2
      ? facilities.map((facility) => `facility-${facility.id}`)
      : tabIndex === 3
        ? [
            ...addressRows.flatMap((address) => Object.keys(address).filter((key) => key !== 'id').map((key) => `address-${address.id}-${key}`)),
            ...phoneFields.map((field) => field.name),
            ...contextFields.flatMap((field) => [field.name, ...(field.parts || [])]),
          ]
        : tabIndex === 5
          ? [
              ...assetRows.flatMap((asset) => [`asset-${asset.id}-valueAsOfDate`]),
              ...loanRows.flatMap((loan) => [`loan-${loan.id}-loanAmount`, `loan-${loan.id}-emi`]),
              ...fieldGroups[tabIndex].flatMap((group) => group.fields.flatMap((field) => [field.name, ...(field.parts || [])])),
            ]
          : tabIndex === 7
            ? [
                ...contextFields.flatMap((field) => [field.name, ...(field.parts || [])]),
                ...Object.keys(documentErrors).map((id) => `document-${id}`),
              ]
        : fieldGroups[tabIndex]?.flatMap((group) => group.fields.flatMap((field) => [field.name, ...(field.parts || [])])) || [])
    setErrors((current) => {
      const updated = { ...current }
      Object.keys(updated).forEach((key) => {
        if (pageFields.has(key)) delete updated[key]
      })
      return { ...updated, ...nextErrors }
    })
    return Object.keys(nextErrors).length === 0
  }

  // ---------------------------------------------------------------- backend: load

  const documentRowsFrom = (documents, excludedSrNos) => documents
    .filter((document) => !excludedSrNos.includes(document.srNo))
    .map((document, index) => ({ ...toFormValues(document), id: index + 1, srNo: document.srNo }))

  const applyNetworth = (networth) => {
    const { assets = [], loans = [], ...fields } = networth || {}
    setValues((current) => ({ ...current, ...toFormValues(fields) }))
    setAssetRows(assets.length ? assets.map((asset, index) => ({ ...toFormValues(asset), id: index + 1 })) : createRows(2))
    setLoanRows(loans.length ? loans.map((loan, index) => ({ ...toFormValues(loan), id: index + 1 })) : createRows(2))
  }

  const applyFacilities = (items) => {
    setFacilities(items.map((item, index) => ({
      id: index + 1, srNo: item.srNo, name: item.particulars, amount: toFormValues(item).uptoAmount, remarks: item.remarks ?? '',
    })))
    setNextFacilityId(items.length + 1)
  }

  const applyAddresses = (items) => {
    setAddressRows(items.length ? items.map((item, index) => ({ ...toFormValues(item), id: index + 1 })) : [{ id: 1 }])
    setNextAddressId(Math.max(items.length, 1) + 1)
  }

  const applyProfile = (profile) => {
    setCustomer(profile.customer)
    setValues({
      ...toFormValues(profile.basic),
      ...toFormValues(profile.kyc),
      ...toFormValues(profile.contact),
      ...toFormValues(profile.employment),
      ...toFormValues(profile.fatca),
    })
    applyNetworth(profile.networth)
    applyFacilities(profile.facilities)
    applyAddresses(profile.addresses)
    const excluded = [profile.signaturePhoto?.photograph?.srNo, profile.signaturePhoto?.signature?.srNo].filter(Boolean)
    setSignatureSrNos(excluded)
    const rows = documentRowsFrom(profile.documents, excluded)
    setDocumentRows(rows)
    setNextDocumentId(rows.length + 1)
    setFiles({})
    setDocumentErrors({})
    setDeletedDocuments([])
    setErrors({})
    setDirty(new Set())
    setEditingAssetId(null)
    setEditingLoanId(null)
  }

  const loadCustomer = async () => {
    const customerNo = String(values.customerNo ?? '').trim()
    if (!customerNo) {
      setErrors((current) => ({ ...current, customerNo: 'Enter a Customer No to load.' }))
      return
    }
    if (dirty.size && !window.confirm('Discard the unsaved changes on this form and load the customer?')) return
    setBusy(true)
    setNotice(`Loading customer ${customerNo}...`)
    try {
      const header = await customerApi.byCustomerNo(customerNo)
      if (header.customerCategory !== 'INDIVIDUAL') {
        setNotice(`Customer ${customerNo} is a corporate customer. Open it in Corporate Customer Master.`)
        return
      }
      applyProfile(await customerApi.getIndividual(header.custId))
      setNotice(`Customer ${customerNo} loaded.`)
    } catch (error) {
      if (error.status === 404) setErrors((current) => ({ ...current, customerNo: error.message }))
      setNotice(error.message)
    } finally {
      setBusy(false)
    }
  }

  const handleFieldAction = (name) => (name === 'customerNo' ? loadCustomer() : validateIdentityFormat(name))

  const duplicateCheck = async () => {
    const fullName = [values.kycFirstName, values.kycMiddleName, values.kycLastName]
      .map((part) => part?.trim()).filter(Boolean).join(' ')
    const aadhaar = /^\d{12}$/.test(values.aadhaar || '') ? values.aadhaar : ''
    if (!values.pan && !aadhaar && !values.passportNo && !(fullName && values.dateOfBirth)) {
      setNotice('Enter PAN, Aadhaar, Passport No, or KYC Name with DOB to run the duplicate check.')
      return
    }
    try {
      const matches = await customerApi.duplicateCheck({
        pan: values.pan, aadhaar, passportNo: values.passportNo, fullName,
        dateOfBirth: values.dateOfBirth, excludeCustId: customer?.custId,
      })
      setNotice(describeDuplicates(matches))
    } catch (error) {
      setNotice(error.message)
    }
  }

  // ---------------------------------------------------------------- backend: save

  /** Saves one section; returns the customer header. Errors carry `fieldErrors` keyed like the form. */
  const saveSection = async (section, header) => {
    const custId = header?.custId
    const fail = (error, mapKey = (key) => key) => {
      if (error instanceof ApiError) {
        error.fieldErrors = Object.fromEntries(Object.entries(error.errors).map(([key, message]) => [mapKey(key), message]))
  const validateAll = () => {
    const combinedErrors = {}
    tabs.forEach((_, index) => Object.assign(combinedErrors, validatePage(index, values, facilities, addressRows, assetRows, loanRows, operationMode)))
    Object.entries(documentErrors).forEach(([id, message]) => {
      combinedErrors[`document-${id}`] = message
    })
    setErrors(combinedErrors)
    if (Object.keys(combinedErrors).length) {
      const firstInvalidTab = tabs.findIndex((_, index) =>
        Object.keys(validatePage(index, values, facilities, addressRows, assetRows, loanRows, operationMode)).length > 0 ||
        (index === 7 && Object.keys(documentErrors).length > 0),
      )
      if (firstInvalidTab === 3) {
        const hasAddressEntryError = Object.keys(combinedErrors).some((key) => key.startsWith('address-'))
        setAddressSubtab(hasAddressEntryError ? 'address' : 'phone')
      }
      error.section = section
      throw error
    }
    const rowKey = (pattern, rows, toKey) => (key) => {
      const match = key.match(pattern)
      return match && rows[Number(match[1])] ? toKey(rows[Number(match[1])], match[2]) : key
    }
    try {
      switch (section) {
        case 'basic': {
          const body = pick(BASIC_KEYS)
          const result = custId
            ? await customerApi.updateIndividualBasic(custId, body)
            : await customerApi.getIndividualBasic((await customerApi.createIndividual(body)).custId)
          setCustomer(result.customer)
          setValues((current) => ({ ...current, ...toFormValues(result.data) }))
          return result.customer
        }
        case 'kyc': {
          const result = await customerApi.saveKyc(custId, pick(KYC_KEYS))
          setValues((current) => ({ ...current, ...toFormValues(result.data) }))
          return result.customer
        }
        case 'facilities': {
          const sent = facilities.filter((row) => hasContent(row, ['name', 'amount', 'remarks']))
          try {
            const result = await customerApi.saveFacilities(custId,
              sent.map((row) => ({ particulars: row.name, uptoAmount: row.amount, remarks: row.remarks })))
            applyFacilities(result.data)
            return result.customer
          } catch (error) {
            return fail(error, rowKey(/^facilities\[(\d+)\]/, sent, (row) => `facility-${row.id}`))
          }
        }
        case 'addresses': {
          const sent = addressRows.filter((row) => hasContent(row, ADDRESS_KEYS))
          try {
            const result = await customerApi.saveAddresses(custId, sent.map((row) => Object.fromEntries(
              ADDRESS_KEYS.map((key) => [key, row[key]]))))
            applyAddresses(result.data)
            return result.customer
          } catch (error) {
            return fail(error, rowKey(/^addresses\[(\d+)\]\.(\w+)/, sent, (row, field) => `address-${row.id}-${field}`))
          }
        }
        case 'contact': {
          const result = await customerApi.saveContact(custId, pick(CONTACT_KEYS))
          return result.customer
        }
        case 'employment': {
          const result = await customerApi.saveEmployment(custId, pick(EMPLOYMENT_KEYS))
          return result.customer
        }
        case 'networth': {
          const assets = assetRows.filter((row) => hasContent(row, ['description', 'valueAsOfDate']))
          const loans = loanRows.filter((row) => hasContent(row, ['bankName', 'loanType', 'loanAmount', 'emi']))
          try {
            const result = await customerApi.saveNetworth(custId, {
              ...pick(NETWORTH_KEYS),
              assets: assets.map(({ description, valueAsOfDate }) => ({ description, valueAsOfDate })),
              loans: loans.map(({ bankName, loanType, loanAmount, emi }) => ({ bankName, loanType, loanAmount, emi })),
            })
            applyNetworth(result.data)
            return result.customer
          } catch (error) {
            const assetKey = rowKey(/^assets\[(\d+)\]/, assets, (row) => `asset-${row.id}-valueAsOfDate`)
            const loanKey = rowKey(/^loans\[(\d+)\]\.(\w+)/, loans, (row, field) => `loan-${row.id}-${field}`)
            return fail(error, (key) => loanKey(assetKey(key)))
          }
        }
        case 'fatca': {
          const result = await customerApi.saveIndividualFatca(custId, pick(FATCA_KEYS))
          setValues((current) => ({ ...current, ...toFormValues(result.data) }))
          return result.customer
        }
        case 'documents': {
          for (const srNo of deletedDocuments) await customerApi.deleteDocument(custId, srNo)
          setDeletedDocuments([])
          const rows = documentRows.map((row) => ({ ...row }))
          const remainingFiles = { ...files }
          try {
            for (const row of rows) {
              const file = remainingFiles[row.id]
              const fields = Object.fromEntries(DOCUMENT_KEYS.map((key) => [key, row[key]]))
              try {
                if (row.srNo) {
                  if (row.changed || file) await customerApi.updateDocument(custId, row.srNo, fields, file)
                } else if (file || hasContent(row, DOCUMENT_KEYS)) {
                  row.srNo = (await customerApi.createDocument(custId, fields, file)).srNo
                }
                row.changed = false
                delete remainingFiles[row.id]
              } catch (error) {
                setDocumentErrors((current) => ({
                  ...current, [row.id]: Object.values(error.errors || {})[0] || error.message,
                }))
                throw error
              }
            }
          } finally {
            setDocumentRows(rows)
            setFiles(remainingFiles)
          }
          const list = await customerApi.listDocuments(custId)
          const reloaded = documentRowsFrom(list.data, signatureSrNos)
          setDocumentRows(reloaded)
          setNextDocumentId(reloaded.length + 1)
          setDocumentErrors({})
          return list.customer
        }
        default:
          return header
      }
    } catch (error) {
      if (error.section) throw error
      return fail(error, section === 'basic' ? basicErrorKey : (key) => key)
    }
  }

  /** Validates, then saves the sections in order; a new customer is created first. */
  const runSave = async (requested) => {
    const sections = !customer && !requested.includes('basic') ? ['basic', ...requested] : requested
    if (!sections.length) {
      setNotice('There are no changes to save.')
      return
    }
    for (const section of sections) {
      if (!checkTab(SECTION_TABS[section])) {
        if (SECTION_TABS[section] !== activeTab) selectTab(SECTION_TABS[section])
        if (section === 'addresses' || section === 'contact') setAddressSubtab(section === 'addresses' ? 'address' : 'phone')
        setNotice('Please correct the highlighted fields.')
        return
      }
    }
    setBusy(true)
    setNotice('Saving...')
    let header = customer
    const saved = []
    try {
      for (const section of sections) {
        header = await saveSection(section, header)
        saved.push(section)
      }
      setNotice(`Customer ${header.customerNo} saved.`)
    } catch (error) {
      if (error.fieldErrors) setErrors((current) => ({ ...current, ...error.fieldErrors }))
      const tab = SECTION_TABS[error.section]
      if (tab !== undefined && tab !== activeTab) onPageChange(individualPageRoutes[tab])
      if (error.section === 'addresses' || error.section === 'contact') {
        setAddressSubtab(error.section === 'addresses' ? 'address' : 'phone')
      }
      const label = SECTION_LABELS[error.section] || 'Customer'
      setNotice(error.message === 'Validation failed'
        ? `${label}: please correct the highlighted fields.`
        : `${label}: ${error.message}`)
    } finally {
      setDirty((current) => new Set([...current].filter((section) => !saved.includes(section))))
      setBusy(false)
    }
  }

  const saveCurrentTab = () => runSave(activeTab === 3 ? ['addresses', 'contact'] : [TAB_SECTIONS[activeTab]])

  const submitAll = () => runSave(SECTION_ORDER.filter((section) => dirty.has(section)))

  const clearForm = () => {
    const defaultFacilities = createFacilityRows()
    const facilitiesChanged = facilities.length !== defaultFacilities.length ||
      facilities.some((facility, index) =>
        ['name', 'amount', 'remarks'].some((key) => facility[key] !== defaultFacilities[index]?.[key]),
      )
    const hasEnteredData = Object.values(values).some(Boolean) ||
      Object.keys(files).length > 0 ||
      facilitiesChanged ||
      addressRows.length > 1 ||
      addressRows.some((address) => Object.entries(address).some(([key, value]) => key !== 'id' && Boolean(value))) ||
      [assetRows, loanRows, documentRows].some((rows) =>
        rows.some((row) => Object.entries(row).some(([key, value]) => key !== 'id' && Boolean(value))),
      )
    if (hasEnteredData && !window.confirm('Cancel this form and clear all entered information? This cannot be undone.')) return
    selectTab(0)
    setValues({})
    setErrors({})
    setFacilities(createFacilityRows())
    setAddressRows([{ id: 1 }])
    setAssetRows(createRows(2))
    setLoanRows(createRows(2))
    setDocumentRows([])
    setNextFacilityId(1)
    setNextAddressId(2)
    setNextDocumentId(1)
    setEditingAssetId(null)
    setEditingLoanId(null)
    setEditingFacility(null)
    setViewFacility(null)
    setAddressSubtab('address')
    setFiles({})
    setDocumentErrors({})
    setNotice('')
    setCustomer(null)
    setDirty(new Set())
    setDeletedDocuments([])
    setSignatureSrNos([])
  }

  const saveFacility = () => {
    if (!editingFacility.name.trim()) {
      setErrors((current) => ({ ...current, [`facility-${editingFacility.id}`]: 'Particulars are required.' }))
      return
    }
    if (editingFacility.amount && (!/^\d+(\.\d{1,2})?$/.test(editingFacility.amount) || Number(editingFacility.amount) < 0)) {
      setErrors((current) => ({ ...current, [`facility-${editingFacility.id}`]: 'Amount must be a non-negative number.' }))
      return
    }
    setFacilities((current) => current.map((facility) =>
      facility.id === editingFacility.id ? { ...editingFacility } : facility,
    ))
    setErrors((current) => {
      const next = { ...current }
      delete next[`facility-${editingFacility.id}`]
      return next
    })
    setEditingFacility(null)
  }

  const addFacility = () => {
    markDirty('facilities')
    const newFacility = { id: nextFacilityId, name: '', amount: '', remarks: '' }
    setFacilities((current) => [...current, newFacility])
    setEditingFacility(newFacility)
    setNextFacilityId((current) => current + 1)
  }

  const removeFacility = (id) => {
    markDirty('facilities')
    setFacilities((current) => current.filter((facility) => facility.id !== id))
    if (editingFacility?.id === id) setEditingFacility(null)
    setErrors((current) => {
      const next = { ...current }
      delete next[`facility-${id}`]
      return next
    })
  }

  const addAddress = () => {
    markDirty('addresses')
    setAddressRows((current) => [...current, { id: nextAddressId }])
    setNextAddressId((current) => current + 1)
  }

  const removeAddress = (id) => {
    markDirty('addresses')
    setAddressRows((current) => current.filter((address) => address.id !== id))
    setErrors((current) => {
      const next = { ...current }
      Object.keys(next).filter((key) => key.startsWith(`address-${id}-`)).forEach((key) => delete next[key])
      return next
    })
  }

  const updateAddress = (id, name, value) => {
    const updatedRows = addressRows.map((address) =>
      address.id === id ? { ...address, [name]: value } : address,
    )
    setAddressRows(updatedRows)
    markDirty('addresses')
    const addressErrors = validatePage(3, values, facilities, updatedRows, assetRows, loanRows)
    setErrors((current) => {
      const next = { ...current }
      Object.keys(next).filter((key) => key.startsWith(`address-${id}-`)).forEach((key) => delete next[key])
      Object.entries(addressErrors)
        .filter(([key]) => key.startsWith(`address-${id}-`))
        .forEach(([key, message]) => { next[key] = message })
      return next
    })
  }

  const validateAddressField = (id) => {
    const addressErrors = validatePage(3, values, facilities, addressRows, assetRows, loanRows)
    setErrors((current) => {
      const next = { ...current }
      Object.keys(next).filter((key) => key.startsWith(`address-${id}-`)).forEach((key) => delete next[key])
      Object.entries(addressErrors)
        .filter(([key]) => key.startsWith(`address-${id}-`))
        .forEach(([key, message]) => { next[key] = message })
      return next
    })
  }

  const updateDocumentField = (id, name, value) => {
    setDocumentRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value, changed: true } : row))
    markDirty('documents')
  }

  const addDocumentRow = () => {
    markDirty('documents')
    setDocumentRows((current) => [...current, { id: nextDocumentId }])
    setNextDocumentId((current) => current + 1)
  }

  const removeDocument = (id) => {
    const removed = documentRows.find((row) => row.id === id)
    if (removed?.srNo) setDeletedDocuments((current) => [...current, removed.srNo])
    markDirty('documents')
    setDocumentRows((current) => current.filter((row) => row.id !== id))
    setFiles((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
    setDocumentErrors((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
  }

  const chooseFile = (id, file) => {
    if (!file) return
    const extension = file.name.split('.').pop()?.toLowerCase()
    const allowed = ['pdf', 'jpg', 'jpeg', 'png']
    if (!allowed.includes(extension) || (file.type && !['application/pdf', 'image/jpeg', 'image/png'].includes(file.type))) {
      setDocumentErrors((current) => ({ ...current, [id]: 'Choose a PDF, JPG, JPEG, or PNG file.' }))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setDocumentErrors((current) => ({ ...current, [id]: 'File must be 5 MB or smaller.' }))
      return
    }
    setFiles((current) => ({ ...current, [id]: file }))
    markDirty('documents')
    setDocumentErrors((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
  }

  const updateNetworthRow = (setter, prefix, id, name, value) => {
    markDirty('networth')
    setter((current) => current.map((row) => row.id === id ? { ...row, [name]: value } : row))
    setErrors((current) => {
      const next = { ...current }
      delete next[`${prefix}-${id}-${name}`]
      return next
    })
  }

  const clearCurrentPage = () => {
    markDirty(activeTab === 3 ? (addressSubtab === 'address' ? 'addresses' : 'contact') : TAB_SECTIONS[activeTab])
    if (activeTab === 3 && addressSubtab === 'address') {
      setAddressRows([{ id: 1 }])
      setNextAddressId(2)
    } else if (activeTab === 5) {
      setAssetRows(createRows(2))
      setLoanRows(createRows(2))
      setEditingAssetId(null)
      setEditingLoanId(null)
      const keys = new Set(networthFields.map((field) => field.name))
      setValues((current) => Object.fromEntries(Object.entries(current).filter(([key]) => !keys.has(key))))
    } else {
      const fieldsToClear = activeTab === 3
        ? phoneFields
        : fieldGroups[activeTab]?.flatMap((group) => group.fields) || []
      const keys = new Set(fieldsToClear.flatMap((field) => [field.name, ...(field.parts || [])]))
      setValues((current) => Object.fromEntries(Object.entries(current).filter(([key]) => !keys.has(key))))
    }
    setErrors({})
    setNotice('')
  }

  const submitCurrentPage = () => runSave([addressSubtab === 'address' ? 'addresses' : 'contact'])

  /** Uses the dropdown values from the backend (PP7003A) when they have loaded. */
  const resolveField = (field) => {
    let options = field.lookup ? lookups[field.lookup] : undefined
    if (options && field.lookupFilter) {
      const filtered = options.filter((option) => field.lookupFilter.includes(option))
      options = filtered.length ? filtered : options
    }
    const resolved = options?.length ? { ...field, options } : field
    return field.titleOptions && lookups.TITLE?.length ? { ...resolved, titleChoices: lookups.TITLE } : resolved
  }

  // Shown, not entered: the backend works these out from other fields and does not store them.
  const age = calculateAge(values.dateOfBirth)
  const derived = {
    age,
    minorIndicator: age === '' ? '' : age < 18 ? 'Yes' : 'No',
    seniorCitizen: age === '' ? '' : age >= 60 ? 'Yes' : 'No',
    resident: !values.residentialStatus ? '' : values.residentialStatus === 'Resident Individual' ? 'Yes' : 'No',
    staffIndicator: values.employeeId?.trim() ? 'Yes' : 'No',
    networthDesignation: values.designation ?? '',
  }

  const renderGroupField = (field, compact = false, value = undefined, onChange = setField, onBlur = validateField, idPrefix = '') => (
    <FormField
      key={field.name}
      field={resolveField(field)}
      value={value !== undefined
        ? value
        : field.name in derived
          ? derived[field.name]
          : field.parts
            ? values
            : values[field.name]}
      error={errors[field.name]}
      onChange={onChange}
      onBlur={onBlur}
      onAction={handleFieldAction}
      compact={compact}
      reserveError={compact}
      idPrefix={idPrefix}
    />
  )

  const renderCustomerContext = () => (
    <div className="customer-context">
      {contextFields.map((field) => renderGroupField(field))}
    </div>
  )

  const renderBasicFields = () => {
    const fieldsByName = new Map(basicFields.map((field) => [field.name, field]))
    return (
      <>
        <div className="basic-grid">
          {basicRows.map((row, rowIndex) => (
            <div className="basic-row" key={`basic-row-${rowIndex + 1}`}>
              {row.map((name, columnIndex) => {
                if (!name) return <span className="basic-slot" key={`empty-${columnIndex}`} />
                if (name === 'basicActions') {
                  return (
                    <div className="basic-check-actions" key={name}>
                      <button className="small-action-button" type="button" disabled={busy} onClick={duplicateCheck}>Duplicate Check</button>
                      <button className="small-action-button" type="button" onClick={() => setNotice('Blacklist check requires a connected screening service. No lookup was performed.')}>Blacklist Check</button>
                    </div>
                  )
                }
                return renderGroupField(fieldsByName.get(name))
              })}
            </div>
          ))}
        </div>
      </>
    )
  }

  const renderFields = (index) => {
    if (index === 0) return renderBasicFields()

    const renderPageFields = (fields, className = 'field-grid') => (
      <div className={className}>{fields.map((field) => renderGroupField(field))}</div>
    )

    if (index === 1) {
      return (
        <div className="kyc-columns">
          {renderPageFields(kycFields.slice(0, 7))}
          {renderPageFields(kycFields.slice(7))}
        </div>
      )
    }

    if (index === 4) {
      return (
        <>
          {renderCustomerContext()}
          {renderPageFields(employmentFields, 'field-grid employment-grid')}
        </>
      )
    }

    if (index === 5) {
      const topFields = networthFields.slice(0, 5)
      const totalFields = networthFields.slice(5)
      const assetColumns = [
        ['description', 'Asset Description'],
        ['valueAsOfDate', 'Value as on Date'],
      ]
      const loanColumns = [
        ['bankName', 'Bank Name'],
        ['loanType', 'Loan Type'],
        ['loanAmount', 'Loan Amount'],
        ['emi', 'EMI'],
      ]
      return (
        <>
          {renderCustomerContext()}
          <div className="networth-content">
            {renderPageFields(topFields, 'field-grid networth-entry-grid')}
            <div className="networth-table-toolbar">
              <button
                className="small-action-button add-button"
                type="button"
                onClick={() => {
                  if (!isLastRowComplete(assetRows, ['assetDescription', 'valueAsOfDate'])) {
                    setNotice(ROW_VALIDATION_MESSAGE)
                    return
                  }
                  setNotice('')
                  setAssetRows((current) => [...current, { id: Math.max(0, ...current.map((r) => r.id)) + 1 }])
                }}
              >
                + Add Row
              </button>
            </div>
            <div className="table-scroll">
              <table className="networth-table asset-table">
                <thead><tr><th>Sr</th><th>Asset Description</th><th>Value as on Date</th><th>Edit</th><th>Delete</th></tr></thead>
                <tbody>
                  {assetRows.map((row, indexInTable) => (
                    <tr key={row.id}>
                      <td>{indexInTable + 1}</td>
                      {assetColumns.map(([name, label]) => (
                        <td key={name}>
                          <input
                            className="table-input"
                            aria-label={`${label}, asset ${indexInTable + 1}`}
                            type={name === 'valueAsOfDate' ? 'date' : 'text'}
                            value={row[name] ?? ''}
                            disabled={editingAssetId !== row.id}
                            aria-invalid={Boolean(errors[`asset-${row.id}-valueAsOfDate`])}
                            onChange={(event) => updateNetworthRow(setAssetRows, 'asset', row.id, name, event.target.value)}
                          />
                          {errors[`asset-${row.id}-valueAsOfDate`] && <span className="field-error table-error" role="alert">{errors[`asset-${row.id}-valueAsOfDate`]}</span>}
                        </td>
                      ))}
                      <td><button className="row-action" type="button" onClick={() => setEditingAssetId(editingAssetId === row.id ? null : row.id)}>{editingAssetId === row.id ? 'Save' : 'Edit'}</button></td>
                      <td><button className="row-action delete-action" type="button" onClick={() => { markDirty('networth'); setAssetRows((current) => current.filter((asset) => asset.id !== row.id)) }}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="networth-table-toolbar">
              <button
                className="small-action-button add-button"
                type="button"
                onClick={() => {
                  if (!isLastRowComplete(loanRows, ['bankName', 'loanType', 'loanAmount'])) {
                    setNotice(ROW_VALIDATION_MESSAGE)
                    return
                  }
                  setNotice('')
                  setLoanRows((current) => [...current, { id: Math.max(0, ...current.map((r) => r.id)) + 1 }])
                }}
              >
                + Add Row
              </button>
            </div>
            <div className="table-scroll">
              <table className="networth-table loan-table">
                <thead><tr><th>Sr</th><th>Bank Name</th><th>Loan Type</th><th>Loan Amount</th><th>EMI</th><th>Edit</th><th>Delete</th></tr></thead>
                <tbody>
                  {loanRows.map((row, indexInTable) => (
                    <tr key={row.id}>
                      <td>{indexInTable + 1}</td>
                      {loanColumns.map(([name, label]) => (
                        <td key={name}>
                          <input
                            className="table-input"
                            aria-label={`${label}, loan ${indexInTable + 1}`}
                            type={['loanAmount', 'emi'].includes(name) ? 'number' : 'text'}
                            min={['loanAmount', 'emi'].includes(name) ? '0' : undefined}
                            value={row[name] ?? ''}
                            disabled={editingLoanId !== row.id}
                            aria-invalid={Boolean(errors[`loan-${row.id}-${name}`])}
                            onChange={(event) => updateNetworthRow(setLoanRows, 'loan', row.id, name, event.target.value)}
                          />
                          {errors[`loan-${row.id}-${name}`] && <span className="field-error table-error" role="alert">{errors[`loan-${row.id}-${name}`]}</span>}
                        </td>
                      ))}
                      <td><button className="row-action" type="button" onClick={() => setEditingLoanId(editingLoanId === row.id ? null : row.id)}>{editingLoanId === row.id ? 'Save' : 'Edit'}</button></td>
                      <td><button className="row-action delete-action" type="button" onClick={() => { markDirty('networth'); setLoanRows((current) => current.filter((loan) => loan.id !== row.id)) }}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {renderPageFields(totalFields, 'field-grid networth-total-grid')}
          </div>
        </>
      )
    }

    if (index === 6) {
      return (
        <>
          {renderCustomerContext()}
          {renderPageFields(fatcaFields, 'field-grid fatca-grid')}
        </>
      )
    }

    return null
  }

  if (activeTab === 0 && !operationStarted) {
    return (
      <main className="cif-app remaining-page customer-details-page">
        <BankingHeader
          pageTitle={pageTitle || 'Individual Customer Master'}
          searchValue={searchValue}
          searchMessage={searchMessage}
          onSearchChange={onSearchChange}
          onSearch={onSearch}
          onNavigateHome={onBack}
        />
        <section className="work-area remaining-work-area" style={{ background: '#ffffff', minHeight: '520px', padding: 0 }}>
          <div style={{ width: '100%', padding: '14px 24px', borderBottom: '1px solid #8da7b7', background: '#dcebfa', boxSizing: 'border-box' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '48px', rowGap: '8px', alignItems: 'center' }}>
              <div className="field" style={{ gridTemplateColumns: '115px 128px', minHeight: '26px' }}>
                <label htmlFor="cif-op-mode">Operation Mode</label>
                <select
                  id="cif-op-mode"
                  value={operationMode}
                  onChange={(e) => {
                    setOperationMode(e.target.value)
                    setErrors({})
                    setNotice('')
                  }}
                >
                  <option value="Create">Create</option>
                  <option value="Modify">Modify</option>
                  <option value="Verify">Verify</option>
                  <option value="View">View</option>
                </select>
              </div>
              <div className="field" style={{ gridTemplateColumns: '115px 128px', minHeight: '26px', justifyContent: 'center' }}>
                <label htmlFor="cif-op-branch">Branch</label>
                <input
                  id="cif-op-branch"
                  type="text"
                  value={opBranch}
                  onChange={(e) => setOpBranch(e.target.value)}
                />
              </div>
              <div className="field" style={{ gridTemplateColumns: '115px 128px', minHeight: '26px' }}>
                <label htmlFor="cif-op-custno">Customer No</label>
                <input
                  id="cif-op-custno"
                  type="text"
                  value={opCustomerNo}
                  onChange={(e) => setOpCustomerNo(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div style={{ padding: '10px 24px' }}>
            <button
              type="button"
              className="action-button secondary"
              style={{ minWidth: '46px', height: '26px' }}
              onClick={() => {
                setValues((prev) => ({
                  ...prev,
                  ...(opBranch ? { homeBranch: opBranch } : {}),
                  ...(opCustomerNo ? { customerNo: opCustomerNo } : {}),
                }))
                setErrors({})
                setNotice('')
                setOperationStarted(true)
              }}
            >
              Go
            </button>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className={`cif-app remaining-page customer-details-page ${activeTab === 7 ? 'document-upload-page' : ''}`}>
      <BankingHeader
        pageTitle={pageTitle || 'Individual Customer Master'}
        searchValue={searchValue}
        searchMessage={searchMessage}
        onSearchChange={onSearchChange}
        onSearch={onSearch}
      />
      <nav className="tab-bar customer-page-tabs" aria-label="Individual Customer Master pages">
        {tabs.map((tab, index) => (
          <button
            className={`tab-button ${activeTab === index ? 'active' : ''}`}
            key={tab}
            type="button"
            aria-current={activeTab === index ? 'page' : undefined}
            onClick={() => onPageChange(individualPageRoutes[index])}
          >
            {tab}
          </button>
        ))}
      </nav>
      <section className="work-area remaining-work-area">
          {notice && <div className="form-notice" role="status">{notice}</div>}
          <div className={`form-content form-content-page-${activeTab}`}>
          {activeTab === 2 ? (
            <>
              {renderCustomerContext()}
              <section className="facility-section">
                <div className="list-toolbar">
                  <span />
                  <button className="small-action-button add-button" type="button" onClick={addFacility}>+ Add</button>
                </div>
                <div className="table-scroll">
                  <table className="facility-table facility-table-compact">
                    <thead><tr><th>Sr</th><th>Particulars</th><th>Upto Amount (Rs.)</th></tr></thead>
                    <tbody>
                      {facilities.map((facility, index) => (
                        <tr key={facility.id}>
                          <td>{index + 1}</td>
                          <td>
                            <input
                              className="table-input"
                              aria-label={`${facility.name || 'New facility'} particulars`}
                              value={facility.name ?? ''}
                              aria-invalid={errors[`facility-${facility.id}`] === 'Particulars are required.'}
                              onChange={(event) => {
                                const val = event.target.value
                                setFacilities((current) => current.map((f) => f.id === facility.id ? { ...f, name: val } : f))
                                markDirty('facilities')
                                setErrors((current) => {
                                  const next = { ...current }
                                  delete next[`facility-${facility.id}`]
                                  return next
                                })
                              }}
                            />
                            {errors[`facility-${facility.id}`] === 'Particulars are required.' && <span className="field-error table-error">{errors[`facility-${facility.id}`]}</span>}
                          </td>
                          <td>
                            <input
                              className="table-input amount-input"
                              aria-label={`${facility.name || 'New facility'} upto amount`}
                              type="number"
                              min="0"
                              step="0.01"
                              value={facility.amount ?? ''}
                              aria-invalid={errors[`facility-${facility.id}`] === 'Amount must be a non-negative number.'}
                              onChange={(event) => {
                                const val = event.target.value
                                setFacilities((current) => current.map((f) => f.id === facility.id ? { ...f, amount: val } : f))
                                markDirty('facilities')
                                setErrors((current) => {
                                  const next = { ...current }
                                  delete next[`facility-${facility.id}`]
                                  return next
                                })
                              }}
                            />
                            {errors[`facility-${facility.id}`] === 'Amount must be a non-negative number.' && <span className="field-error table-error">{errors[`facility-${facility.id}`]}</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          ) : activeTab === 3 ? (
            <>
              {renderCustomerContext()}
              <section className="address-section">
                <div className="address-subtabs" role="tablist" aria-label="Address sections">
                  <button type="button" role="tab" aria-selected={addressSubtab === 'address'} className={`address-subtab ${addressSubtab === 'address' ? 'active' : ''}`} onClick={() => setAddressSubtab('address')}>Address</button>
                  <button type="button" role="tab" aria-selected={addressSubtab === 'phone'} className={`address-subtab ${addressSubtab === 'phone' ? 'active' : ''}`} onClick={() => setAddressSubtab('phone')}>Phone / Email</button>
                </div>
                {addressSubtab === 'address' ? (
                  <div className="address-entry-list" role="tabpanel">
                    {addressRows.map((address, index) => (
                      <section className="address-entry" key={address.id} aria-label={`Address entry ${index + 1}`}>
                        {index > 0 && (
                          <div className="address-entry-heading">
                            <strong>Address {index + 1}</strong>
                            <button className="small-action-button remove-button" type="button" onClick={() => removeAddress(address.id)}>Remove</button>
                          </div>
                        )}
                        <div className="field-grid address-grid">
                          {addressFields.map((field) => {
                            const errorKey = `address-${address.id}-${field.name}`
                            return (
                              <FormField
                                key={field.name}
                                field={resolveField(field)}
                                value={address[field.name]}
                                error={errors[errorKey]}
                                idPrefix={`address-${address.id}-`}
                                onChange={(name, value) => updateAddress(address.id, name, value)}
                                onBlur={() => validateAddressField(address.id)}
                                onAction={validateIdentityFormat}
                              />
                            )
                          })}
                        </div>
                      </section>
                    ))}
                    <div className="page-local-actions address-local-actions">
                      <button className="action-button" type="button" disabled={busy} onClick={submitCurrentPage}>Submit</button>
                      <button className="action-button secondary" type="button" onClick={clearCurrentPage}>Clear</button>
                      <button className="small-action-button add-button" type="button" onClick={addAddress}>+ Add</button>
                    </div>
                  </div>
                ) : (
                  <div className="phone-mail-panel" role="tabpanel">
                    <div className="field-grid phone-mail-grid">
                      {phoneFields.map((field) => renderGroupField(field))}
                    </div>
                    <div className="page-local-actions">
                      <button className="action-button" type="button" disabled={busy} onClick={submitCurrentPage}>Submit</button>
                      <button className="action-button secondary" type="button" onClick={clearCurrentPage}>Clear</button>
                    </div>
                  </div>
                )}
              </section>
            </>
          ) : activeTab === 7 ? (
            <>
              {renderCustomerContext()}
              <DocumentUpload
                rows={documentRows}
                files={files}
                errors={documentErrors}
                onFieldChange={updateDocumentField}
                onChoose={chooseFile}
                onRemove={removeDocument}
                onAdd={addDocumentRow}
              />
            </>
          ) : renderFields(activeTab)}
          <div className="section-actions-row">
            <button className="action-button" type="button" disabled={busy} onClick={saveCurrentTab}>OK</button>
          </div>
          </div>

          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary" type="button" disabled={busy} onClick={submitAll}>Submit</button>
              <button className="action-button secondary" type="button" disabled={busy} onClick={clearForm}>Cancel</button>
              {customer && <span className="form-note">Customer No {customer.customerNo} · {customer.customerName}</span>}
            </div>
          </div>
      </section>

      {viewFacility && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setViewFacility(null)
        }}>
          <section className="facility-modal" role="dialog" aria-modal="true" aria-labelledby="facility-modal-title">
            <h2 id="facility-modal-title">Facility Details</h2>
            <dl><dt>Particulars</dt><dd>{viewFacility.name}</dd><dt>Upto Amount (Rs.)</dt><dd>{viewFacility.amount || '—'}</dd><dt>Remarks</dt><dd>{viewFacility.remarks || '—'}</dd></dl>
            <button className="action-button primary" type="button" onClick={() => setViewFacility(null)}>Close</button>
          </section>
        </div>
      )}
    </main>
  )
}
