import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'
import { ApiError, customerApi, describeDuplicates, hasContent, toFormValue, toFormValues, useLookups } from './api/cbsApi.js'
import { isLastRowComplete, ROW_VALIDATION_MESSAGE } from './rowValidation.js'
import './RemainingCustomerPages.css'

const corporateFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits', action: 'Load' },
  { name: 'corporateName', label: 'Corporate', parts: ['corpTitle', 'corpName'], titleOnlyTwoPart: true },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Private Limited Company', 'Partnership Firm', 'Limited Liability Partnership', 'Trust', 'Other'], lookup: 'CUSTOMER_TYPE', lookupExclude: ['Individual', 'Proprietary'] },
  { name: 'pan', label: 'PAN Card', maxLength: 10, action: 'Validate' },
  { name: 'registrationNo', label: 'Registration No' },
  { name: 'groupCustomerNo', label: 'Group Customer No', type: 'digits' },
  { name: 'gstNo', label: 'GST No.' },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'freezeType', label: 'Freeze Type', type: 'select', options: ['No Freeze', 'Debit Freeze', 'Credit Freeze', 'Total Freeze'], lookup: 'FREEZE_TYPE' },
  { name: 'tdsFlag', label: 'TDS Flag', type: 'select', options: ['Yes', 'No'] },
  { name: 'form121SubmissionDate', label: 'Form 121 Submission Date', type: 'date' },
  { name: 'incorporationDate', label: 'Incorporation Date', type: 'date' },
  { name: 'subSector', label: 'Sub-Sector', type: 'select', options: ['Agriculture', 'Manufacturing', 'Trading', 'Services', 'Other'], lookup: 'SUB_SECTOR' },
  { name: 'udyogAadharNo', label: 'Udyog Aadhar No.' },
  { name: 'freezeReason', label: 'Freeze Reason' },
  { name: 'customerStatus', label: 'Customer Status', type: 'select', options: ['Active', 'Inactive', 'Prospect'], lookup: 'CUSTOMER_STATUS' },
  { name: 'fundSource', label: 'Fund Source', type: 'select', options: ['Business Income', 'Investment', 'Loan', 'Other'], lookup: 'FUND_SOURCE' },
  { name: 'businessCommencementDate', label: 'Business Commencement Date', type: 'date' },
  { name: 'annualIncome', label: 'Annual Income', type: 'number', min: 0, step: '0.01' },
  { name: 'natureOfBusiness', label: 'Nature of Business', type: 'select', options: ['Manufacturing', 'Trading', 'Services', 'Other'], lookup: 'NATURE_OF_BUSINESS' },
  { name: 'baseCcy', label: 'Base CCY', type: 'select', options: ['INR', 'USD', 'EUR', 'GBP', 'Other'], lookup: 'CURRENCY' },
  { name: 'customerCategory', label: 'Customer Category', type: 'select', options: ['General', 'Priority', 'Corporate', 'MSME', 'Other'], lookup: 'CUSTOMER_SEGMENT' },
  { name: 'riskCategory', label: 'Risk Category', type: 'select', options: ['Low', 'Medium', 'High'], lookup: 'RISK_RATING' },
  { name: 'riskCategoryDate', label: 'Risk Category Date', type: 'date' },
  { name: 'hnwProfile', label: 'HNW Profile', type: 'select', options: ['Yes', 'No'] },
  { name: 'msmeRegd', label: 'MSME Regd', type: 'select', options: ['Yes', 'No'] },
]

const corporateContextFields = corporateFields.filter((field) =>
  ['customerNo', 'corporateName'].includes(field.name),
)

const kycFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits', action: 'Load' },
  { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Individual', 'Company', 'Partnership', 'Trust', 'Other'], lookup: 'CUSTOMER_TYPE' },
  { name: 'effectiveDate', label: 'Effective Date', type: 'date' },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'kycRating', label: 'KYC Rating', type: 'select', options: ['Low', 'Medium', 'High'], lookup: 'RISK_RATING' },
  { name: 'pepIndicator', label: 'PEP Indicator', type: 'select', options: ['No', 'Yes', 'Related to PEP'], lookup: 'PEP_INDICATOR' },
  { name: 'kycDate', label: 'KYC Date', type: 'date' },
  { name: 'ckycNo', label: 'CKYC No', type: 'digits', maxLength: 14 },
  { name: 'amlRating', label: 'AML Rating', type: 'select', options: ['Low', 'Medium', 'High'], lookup: 'RISK_RATING' },
  { name: 'nextKycReviewDate', label: 'Next KYC Review Date', type: 'date' },
  { name: 'riskProfileExpiryDate', label: 'Risk Profile Expiry Date', type: 'date' },
  { name: 'ckycStatus', label: 'CKYC Status', type: 'select', options: ['Not Registered', 'Registered', 'Pending'], lookup: 'CKYC_STATUS' },
  { name: 'kycCompliantIndicator', label: 'KYC Compliant Indicator', type: 'select', options: ['Yes', 'No'] },
]

const corporateKycFields = [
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
  { name: 'kycCompliantIndicator', label: 'KYC Compliant Indicator', type: 'select', options: ['Yes', 'No'] },
]

const corporateAddressFields = [
  { name: 'addressType', label: 'Address Type', type: 'select', options: ['Registered', 'Corporate', 'Communication', 'Other'], lookup: 'ADDRESS_TYPE' },
  { name: 'addressValidFrom', label: 'Address Valid from', type: 'date' },
  { name: 'flatHouseNo', label: 'Flat / House No' },
  { name: 'roadStreetName', label: 'Road / Street Name' },
  { name: 'landmark', label: 'Landmark' },
  { name: 'town', label: 'Town' },
  { name: 'city', label: 'City' },
  { name: 'state', label: 'State' },
  { name: 'pinCode', label: 'PinCode', type: 'digits', maxLength: 6 },
  { name: 'country', label: 'Country', type: 'select', options: ['India', 'Other'], lookup: 'COUNTRY' },
]

const corporatePhoneFields = [
  { name: 'registeredMobile', label: 'Registered Mobile', type: 'digits', maxLength: 10 },
  { name: 'alternateMobile', label: 'Alternate Mobile', type: 'digits', maxLength: 10 },
  { name: 'personalMailId', label: 'Personal Mail ID', type: 'email' },
]

const corporateFatcaFields = [
  { name: 'countryOfIncorporation', label: 'Country of Incorporation', type: 'select', options: ['India', 'Other'], lookup: 'COUNTRY' },
  { name: 'placeOfIncorporation', label: 'Place of Incorporation' },
  { name: 'taxResidencyCountry', label: 'Country of Tax Residence', type: 'select', options: ['India', 'Other'], lookup: 'COUNTRY' },
  { name: 'taxIdentificationNo', label: 'Tax Identification No.' },
  { name: 'businessCountry', label: 'Country of Business', type: 'select', options: ['India', 'Other'], lookup: 'COUNTRY' },
  { name: 'fatcaClassification', label: 'FATCA Classification', type: 'select', options: ['Active NFFE', 'Passive NFFE', 'Financial Institution', 'Other'], lookup: 'FATCA_CLASSIFICATION' },
]

const corporateTabs = ['Basic Info', 'Related Party', 'KYC Details', 'Facilities', 'Address', 'Documents', 'FATCA Details']
const kycTabs = ['Basic Info', 'Documents']
const tdsTabs = ['Basic Info', 'Documents']
const moduleRoutes = {
  corporate: ['corporate-basic', 'corporate-related', 'corporate-kyc', 'corporate-facilities', 'corporate-address', 'corporate-documents', 'corporate-fatca'],
  kyc: ['kyc-basic', 'kyc-documents'],
  tds: ['tds-updation', 'tds-documents'],
}

const contextFields = {
  corporate: [
    { name: 'corporateName', label: 'Entity Name', parts: ['corpTitle', 'corpName'], titleOnlyTwoPart: true },
    { name: 'customerOpenDate', label: 'Customer Open Date', type: 'date' },
  ],
  kyc: [
    { name: 'customerNo', label: 'Customer No', type: 'digits', action: 'Load' },
    { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  ],
}

const tdsFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits', action: 'Load' },
  { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Individual', 'Company', 'Partnership', 'Trust', 'Other'], lookup: 'CUSTOMER_TYPE' },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'tdsFlag', label: 'TDS [Y/N]', type: 'select', options: ['Y', 'N'] },
  { name: 'form121SubmissionDate', label: 'Form 121 Submission Date', type: 'date' },
  { name: 'tdsPercentage', label: 'TDS %', type: 'number', min: 0, max: 100, step: '0.01' },
]

const signatureFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits', action: 'Load' },
  { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Individual', 'Company', 'Partnership', 'Trust', 'Other'], lookup: 'CUSTOMER_TYPE' },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'effectiveDate', label: 'Effective Date', type: 'date' },
]

const createRows = (count) =>
  Array.from({ length: count }, (_, index) => ({ id: index + 1 }))

const documentFields = {
  corporate: [
    ['documentType', 'Document Type', 'select'],
    ['uniqueId', 'Unique ID', 'text'],
    ['placeOfIssue', 'Place of Issue', 'text'],
    ['dateOfIssue', 'Date of Issue', 'date'],
    ['expiryDate', 'Expiry Date', 'date'],
  ],
  kyc: [
    ['documentName', 'Document Name', 'text'],
    ['documentNumber', 'Document Number', 'text'],
    ['dateOfIssue', 'Date of Issue', 'date'],
    ['placeOfIssue', 'Place of Issue', 'text'],
    ['dateOfExpiry', 'Date of Expiry', 'date'],
    ['remarks', 'Remarks', 'text'],
  ],
}

const documentTypes = ['Certificate of Incorporation', 'PAN Card', 'GST Certificate', 'Udyog Aadhar', 'Other']

// Dropdown values loaded from the backend (PP7003A); fields fall back to their own options.
const LookupContext = createContext({})
// Field names shown for reference only (filled by Load, never saved from this screen).
const ReadOnlyContext = createContext(new Set())

function resolveOptions(field, lookups) {
  let options = field.lookup ? lookups[field.lookup] : undefined
  if (options && field.lookupExclude) options = options.filter((option) => !field.lookupExclude.includes(option))
  return options?.length ? options : field.options
}

function FormField({ field, value, onChange, onValidate, error, idPrefix = '' }) {
  const lookups = useContext(LookupContext)
  const readOnlyNames = useContext(ReadOnlyContext)
  const locked = readOnlyNames.has(field.name) || Boolean(field.parts?.some((part) => readOnlyNames.has(part)))
  const titles = lookups.TITLE?.length ? lookups.TITLE : null
  const controlId = `${idPrefix}${field.name}`
  if (field.parts) {
    const partValues = typeof value === 'object' && value !== null ? value : {}
    if (field.titleOnlyTwoPart) {
      const [titleKey, nameKey] = field.parts
      return (
        <div className="field field-multipart">
          <label htmlFor={`${idPrefix}${titleKey}`}>{field.label}</label>
          <div className="name-parts corp-two-part">
            <select
              id={`${idPrefix}${titleKey}`}
              aria-label={`${field.label} title`}
              value={partValues[titleKey] ?? 'M/s'}
              disabled={locked}
              onChange={(event) => onChange(titleKey, event.target.value)}
            >
              {(titles || ['M/s', 'Mr.', 'Ms.', 'Mrs.']).map((title) => <option key={title} value={title}>{title}</option>)}
            </select>
            <input
              id={`${idPrefix}${nameKey}`}
              name={nameKey}
              type="text"
              placeholder="Corporate / Entity Name"
              readOnly={locked}
              value={partValues[nameKey] ?? ''}
              onChange={(event) => onChange(nameKey, event.target.value)}
            />
          </div>
          {error && <span className="field-error" role="alert">{error}</span>}
        </div>
      )
    }
    const [titleKey, firstKey, middleKey, lastKey] = field.parts
    return (
      <div className="field field-multipart">
        <label htmlFor={`${idPrefix}${titleKey}`}>{field.label}</label>
        <div className="name-parts">
          <select
            id={`${idPrefix}${titleKey}`}
            aria-label={`${field.label} title`}
            value={partValues[titleKey] ?? ''}
            disabled={locked}
            onChange={(event) => onChange(titleKey, event.target.value)}
          >
            <option value=""> </option>
            {(titles || ['Mr.', 'Ms.', 'Mrs.', 'M/s']).map((title) => <option key={title} value={title}>{title}</option>)}
          </select>
          <input
            aria-label="First Name"
            placeholder="First Name"
            readOnly={locked}
            value={partValues[firstKey] ?? ''}
            onChange={(event) => onChange(firstKey, event.target.value)}
          />
          <input
            aria-label="Middle Name"
            placeholder="Middle Name"
            readOnly={locked}
            value={partValues[middleKey] ?? ''}
            onChange={(event) => onChange(middleKey, event.target.value)}
          />
          <input
            aria-label="Last Name"
            placeholder="Last Name"
            readOnly={locked}
            value={partValues[lastKey] ?? ''}
            onChange={(event) => onChange(lastKey, event.target.value)}
          />
        </div>
        {error && <span className="field-error" role="alert">{error}</span>}
      </div>
    )
  }

  const control = field.type === 'select' ? (
    <select
      id={controlId}
      name={field.name}
      value={value ?? ''}
      disabled={locked}
      onChange={(event) => onChange(field.name, event.target.value)}
      aria-invalid={Boolean(error)}
    >
      <option value="">-- Select --</option>
      {resolveOptions(field, lookups).map((option) => <option key={option} value={option}>{option}</option>)}
    </select>
  ) : (
    <input
      id={controlId}
      name={field.name}
      type={field.type === 'digits' ? 'text' : field.type || 'text'}
      inputMode={field.type === 'digits' ? 'numeric' : undefined}
      maxLength={field.maxLength}
      min={field.min}
      max={field.max}
      step={field.step}
      readOnly={locked}
      value={value ?? ''}
      onChange={(event) => {
        let nextValue = event.target.value
        if (field.type === 'digits') nextValue = nextValue.replace(/\D/g, '')
        if (field.name === 'pan') nextValue = nextValue.toUpperCase()
        onChange(field.name, nextValue)
      }}
      aria-invalid={Boolean(error)}
    />
  )

  return (
    <div className="field">
      <label htmlFor={controlId}>{field.label}</label>
      {field.action ? (
        <div className="input-action-group">
          {control}
          <button className="small-action-button" type="button" onClick={() => onValidate(field.name)}>{field.action}</button>
        </div>
      ) : control}
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  )
}

function FieldRows({ rows, fields, values, errors, onChange, onValidate, idPrefix = '', className = '' }) {
  const fieldsByName = new Map(fields.map((field) => [field.name, field]))
  return (
    <div className={`remaining-field-rows ${className}`}>
      {rows.map((row, rowIndex) => (
        <div className="remaining-field-row" key={`field-row-${rowIndex}`}>
          {row.map((name, columnIndex) => name
            ? (
                <FormField
                  key={name}
                  field={fieldsByName.get(name)}
                  value={fieldsByName.get(name)?.parts ? values : values[name]}
                  error={errors[name]}
                  onChange={onChange}
                  onValidate={onValidate}
                  idPrefix={idPrefix}
                />
              )
            : <span className="remaining-empty-slot" key={`empty-${columnIndex}`} />)}
        </div>
      ))}
    </div>
  )
}

function FilePreview({ upload }) {
  if (!upload) return null
  const { url, name, isImage } = upload
  if (isImage) {
    return <img className="remaining-file-preview" src={url} alt={`${name} preview`} />
  }
  return <a className="remaining-file-link" href={url} target="_blank" rel="noreferrer">{name}</a>
}

function UploadControl({ label, upload, onChoose }) {
  const inputId = `upload-${label.toLowerCase().replaceAll(' ', '-')}`
  return (
    <div className="remaining-upload-control">
      <label className="upload-button" htmlFor={inputId}>Upload</label>
      <input
        className="visually-hidden"
        id={inputId}
        type="file"
        accept=".jpg,.jpeg,.png,image/jpeg,image/png"
        onChange={(event) => {
          onChoose(event.target.files?.[0])
          event.target.value = ''
        }}
      />
      {upload && <span className="selected-file" title={upload.name}>{upload.name}</span>}
      <FilePreview upload={upload} />
    </div>
  )
}

function DocumentsTable({ kind, rows, files, onChange, onChoose, onView, selectedId, onSelect }) {
  const isCorporate = kind === 'corporate'
  const columns = documentFields[kind]
  return (
    <div className="table-scroll">
      <table className={`document-table remaining-document-table ${isCorporate ? 'corporate-document-table' : 'kyc-document-table'}`}>
        <thead>
          <tr>
            <th>Sr</th>
            {columns.map(([, label]) => <th key={label}>{label}</th>)}
            <th>Upload</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {rows.length ? rows.map((row, index) => (
            <tr
              key={row.id}
              className={selectedId === row.id ? 'selected-document-row' : ''}
              aria-selected={isCorporate ? selectedId === row.id : undefined}
              tabIndex={isCorporate ? 0 : undefined}
              onClick={isCorporate ? () => onSelect(row.id) : undefined}
              onKeyDown={isCorporate ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onSelect(row.id)
                }
              } : undefined}
            >
              <td>{index + 1}</td>
              {columns.map(([name, label, type]) => (
                <td key={name}>
                  {type === 'select' ? (
                    <select
                      className="table-input"
                      aria-label={`${label}, row ${index + 1}`}
                      value={row[name] ?? ''}
                      onChange={(event) => onChange(row.id, name, event.target.value)}
                    >
                      <option value="">-- Select --</option>
                      {documentTypes.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  ) : (
                    <input
                      className="table-input"
                      type={type}
                      aria-label={`${label}, row ${index + 1}`}
                      value={row[name] ?? ''}
                      onChange={(event) => onChange(row.id, name, event.target.value)}
                    />
                  )}
                </td>
              ))}
              <td>
                <label className="upload-button" htmlFor={`remaining-document-${kind}-${row.id}`}>Upload</label>
                <input
                  className="visually-hidden"
                  id={`remaining-document-${kind}-${row.id}`}
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={(event) => {
                    onChoose(row.id, event.target.files?.[0])
                    event.target.value = ''
                  }}
                />
                {(files[row.id] || row.fileName) && <span className="selected-file" title={files[row.id]?.name || row.fileName}>{files[row.id]?.name || row.fileName}</span>}
              </td>
              <td>
                <button
                  className="row-action"
                  type="button"
                  disabled={!files[row.id] && !row.fileUrl}
                  onClick={(event) => {
                    event.stopPropagation()
                    onView(row.id)
                  }}
                >
                  View
                </button>
              </td>
            </tr>
          )) : (
            <tr><td className="empty-table" colSpan={columns.length + 3}>No identification documents. Use Add Identification Document Details to add a row.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

// ------------------------------------------------------------------ backend mapping

const fieldKeys = (fields) => fields.flatMap((field) => field.parts || [field.name])
const CORPORATE_BASIC_KEYS = [...fieldKeys(corporateFields), 'customerOpenDate']
const CORPORATE_BASIC_KEY_SET = new Set(CORPORATE_BASIC_KEYS)
const KYC_KEYS = ['kycDate', 'kycRating', 'amlRating', 'amlRatingDate', 'pepIndicator', 'nextKycReviewDate',
  'riskProfileExpiryDate', 'ckycNo', 'ckycStatus', 'ckycGenerationDate', 'ckycFileGeneratedDate']
const ADDRESS_KEYS = fieldKeys(corporateAddressFields)
const CONTACT_KEYS = fieldKeys(corporatePhoneFields)
const FATCA_KEYS = fieldKeys(corporateFatcaFields)
// customer details shown on the KYC / TDS / Signature screens; they are edited in the customer masters
const HEADER_FIELDS = new Set(['customerNo', 'nameTitle', 'firstName', 'middleName', 'lastName', 'aliasName',
  'customerType', 'homeBranch'])
const READ_ONLY_HEADER = new Set([...HEADER_FIELDS].filter((name) => name !== 'customerNo'))
const NOTHING_READ_ONLY = new Set()
const LOOKUP_TYPES = [...new Set(['TITLE', 'DESIGNATION', ...[...corporateFields, ...kycFields, ...corporateKycFields,
  ...corporateAddressFields, ...corporateFatcaFields].map((field) => field.lookup).filter(Boolean)])]

const CORPORATE_TAB_SECTIONS = ['basic', 'related', 'kyc', 'facilities', 'contact', 'documents', 'fatca']
const CORPORATE_SECTION_TABS = {
  basic: 0, related: 1, kyc: 2, facilities: 3, addresses: 4, contact: 4, documents: 5, fatca: 6,
}
const CORPORATE_SECTION_ORDER = ['basic', 'related', 'kyc', 'facilities', 'addresses', 'contact', 'documents', 'fatca']
const SECTION_LABELS = {
  basic: 'Basic Info', related: 'Related Party', kyc: 'KYC Details', facilities: 'Facilities', addresses: 'Address',
  contact: 'Phone / Email', documents: 'Documents', fatca: 'FATCA Details', tds: 'TDS Updation',
  signature: 'Signature / Photo',
}
/** Backend field names that the screens show under another name. */
const ERROR_KEYS = {
  corpName: 'corporateName', corpTitle: 'corporateName', kycCompliant: 'kycCompliantIndicator', 'kyc.kycDate': 'kycDate',
  'kyc.nextKycReviewDate': 'nextKycReviewDate', photograph: 'effectiveDate', signature: 'effectiveDate',
}

function RemainingCustomerPages({
  page,
  pageTitle,
  onPageChange,
  onBack,
  searchValue,
  searchMessage,
  onSearchChange,
  onSearch,
}) {
  const module = page.startsWith('corporate') ? 'corporate'
    : page.startsWith('kyc') ? 'kyc' : 'tds'
  const tabs = module === 'corporate' ? corporateTabs : module === 'kyc' ? kycTabs : tdsTabs
  const kind = module === 'corporate' ? 'corporate' : 'kyc'
  const activeTab = Math.max(0, moduleRoutes[module].indexOf(page))
  const isCorporateDocs = module === 'corporate' && activeTab === 5
  const isKycDocs = module === 'kyc' && activeTab === 1
  const isTdsDocuments = module === 'tds' && activeTab === 1
  const isDocuments = isCorporateDocs || isKycDocs
  const isSignatureUpload = isTdsDocuments
  const defaultTitle = module === 'corporate' ? 'Corporate Customer Master'
    : module === 'kyc' ? 'KYC Master'
      : isSignatureUpload ? 'Signature / Photo Upload' : 'TDS Updation'
  const title = pageTitle || defaultTitle
  const fields = module === 'corporate' ? corporateFields : module === 'kyc' ? kycFields : tdsFields
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const [documentRows, setDocumentRows] = useState(() => createRows(module === 'corporate' ? 1 : 4))
  const [selectedDocumentId, setSelectedDocumentId] = useState(1)
  const [documentFiles, setDocumentFiles] = useState({})
  const [uploads, setUploads] = useState({})
  const [facilityRows, setFacilityRows] = useState([{ id: 1 }])
  const [selectedFacilityId, setSelectedFacilityId] = useState(1)
  const [relatedPartyRows, setRelatedPartyRows] = useState(() => createRows(9))
  const [addressRows, setAddressRows] = useState([{ id: 1 }])
  const [addressSubtab, setAddressSubtab] = useState('address')
  const uploadUrls = useRef(new Set())
  const documentUrls = useMemo(() => Object.fromEntries(
    Object.entries(documentFiles).map(([id, file]) => [id, URL.createObjectURL(file)]),
  ), [documentFiles])

  useEffect(() => () => Object.values(documentUrls).forEach((url) => URL.revokeObjectURL(url)), [documentUrls])
  useEffect(() => () => uploadUrls.current.forEach((url) => URL.revokeObjectURL(url)), [])

  const lookups = useLookups(LOOKUP_TYPES)
  const [customer, setCustomer] = useState(null)
  const [busy, setBusy] = useState(false)
  const [dirty, setDirty] = useState(() => new Set())
  const [deletedDocuments, setDeletedDocuments] = useState([])
  const [signatureSrNos, setSignatureSrNos] = useState([])
  const isReKyc = module === 'kyc' && /re-kyc/i.test(title)

  const markDirty = (...sections) => setDirty((current) => new Set([...current, ...sections]))
  const pick = (keys) => Object.fromEntries(keys.map((key) => [key, values[key]]))
  /** Section saved by the current tab's OK button. */
  const tabSection = module === 'corporate' ? CORPORATE_TAB_SECTIONS[activeTab]
    : module === 'kyc' ? (activeTab === 0 ? 'kyc' : 'documents')
      : activeTab === 0 ? 'tds' : 'signature'

  const setField = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[name]
      return next
    })
    setNotice('')
    // Customer No only picks which customer to load; it is not an edit.
    if (name === 'customerNo' || (module !== 'corporate' && HEADER_FIELDS.has(name))) return
    markDirty(module === 'corporate' && CORPORATE_BASIC_KEY_SET.has(name) ? 'basic'
      : module === 'corporate' && activeTab === 4 ? 'contact' : tabSection)
  }

  const validatePan = () => {
    const pan = values.pan?.trim().toUpperCase() ?? ''
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
      setErrors((current) => ({ ...current, pan: 'Enter a valid PAN (for example, ABCDE1234F).' }))
      setNotice('Enter a valid PAN before continuing.')
      return
    }
    setErrors((current) => {
      const next = { ...current }
      delete next.pan
      return next
    })
    setNotice('PAN format is valid. No external verification was performed.')
  }

  // ---------------------------------------------------------------- backend: load

  const documentRowsFrom = (documents, excludedSrNos) => documents
    .filter((document) => !excludedSrNos.includes(document.srNo))
    .map((document, index) => ({
      id: index + 1,
      srNo: document.srNo,
      fileName: document.fileName ?? '',
      fileUrl: document.fileUrl ?? '',
      ...(kind === 'corporate'
        ? {
            documentType: document.documentName ?? '', uniqueId: document.documentNumber ?? '',
            placeOfIssue: document.placeOfIssue ?? '', dateOfIssue: document.issueDate ?? '',
            expiryDate: document.expiryDate ?? '',
          }
        : {
            documentName: document.documentName ?? '', documentNumber: document.documentNumber ?? '',
            dateOfIssue: document.issueDate ?? '', placeOfIssue: document.placeOfIssue ?? '',
            dateOfExpiry: document.expiryDate ?? '', remarks: document.remarks ?? '',
          }),
    }))

  const applyDocuments = (documents, signaturePhoto) => {
    const excluded = [signaturePhoto?.photograph?.srNo, signaturePhoto?.signature?.srNo].filter(Boolean)
    setSignatureSrNos(excluded)
    const rows = documentRowsFrom(documents, excluded)
    setDocumentRows(rows.length ? rows : createRows(module === 'corporate' ? 1 : 4))
    setSelectedDocumentId(rows[0]?.id ?? 1)
    setDocumentFiles({})
    setDeletedDocuments([])
  }

  const kycFormValues = (kyc) => ({ ...toFormValues(kyc), kycCompliantIndicator: toFormValue(kyc?.kycCompliant) })

  const applyRelatedParties = (items) => {
    const rows = items.map((item, index) => ({
      id: index + 1,
      nameType: item.nameType ?? '',
      customerNo: toFormValue(item.customerNo),
      title: item.title ?? '',
      name: item.name ?? '',
      designation: item.designation ?? '',
      shareholding: toFormValue(item.shareholdingPct),
      beneficialOwnership: toFormValue(item.beneficialOwner),
    }))
    while (rows.length < 9) rows.push({ id: rows.length + 1 })
    setRelatedPartyRows(rows)
  }

  const applyFacilities = (items) => {
    setFacilityRows(items.length
      ? items.map((item, index) => ({ id: index + 1, name: item.particulars, amount: toFormValue(item.uptoAmount), remarks: item.remarks ?? '' }))
      : [{ id: 1 }])
    setSelectedFacilityId(1)
  }

  const applyAddresses = (items) => {
    setAddressRows(items.length ? items.map((item, index) => ({ ...toFormValues(item), id: index + 1 })) : [{ id: 1 }])
  }

  const serverUpload = (document) => document && {
    file: null, url: customerApi.documentFileUrl(document.fileUrl), name: document.fileName, isImage: true,
  }

  const applySignaturePhoto = (signaturePhoto) => {
    setValues((current) => ({ ...current, effectiveDate: signaturePhoto?.effectiveDate ?? '' }))
    setUploads({
      photograph: serverUpload(signaturePhoto?.photograph),
      signature: serverUpload(signaturePhoto?.signature),
    })
  }

  /** Name, alias, type and branch shown at the top of the KYC / TDS / Signature screens. */
  const headerValues = async (header) => {
    let name
    if (header.customerCategory === 'INDIVIDUAL') {
      const basic = (await customerApi.getIndividualBasic(header.custId)).data
      name = {
        nameTitle: basic.kycTitle ?? '', firstName: basic.kycFirstName ?? '',
        middleName: basic.kycMiddleName ?? '', lastName: basic.kycLastName ?? '',
      }
    } else {
      const basic = (await customerApi.getCorporateBasic(header.custId)).data
      name = { nameTitle: basic.corpTitle ?? '', firstName: basic.corpName ?? '', middleName: '', lastName: '' }
    }
    return {
      customerNo: String(header.customerNo), ...name, aliasName: header.aliasName ?? '',
      customerType: header.customerType ?? '', homeBranch: header.homeBranch ?? '',
    }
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
      if (module === 'corporate') {
        if (header.customerCategory !== 'CORPORATE') {
          setNotice(`Customer ${customerNo} is an individual customer. Open it in Individual Customer Master.`)
          return
        }
        const profile = await customerApi.getCorporate(header.custId)
        setValues({
          ...toFormValues(profile.basic),
          ...kycFormValues(profile.kyc),
          ...toFormValues(profile.contact),
          ...toFormValues(profile.fatca),
        })
        applyRelatedParties(profile.relatedParties)
        applyFacilities(profile.facilities)
        applyAddresses(profile.addresses)
        applyDocuments(profile.documents, profile.signaturePhoto)
      } else {
        const base = await headerValues(header)
        if (module === 'kyc') {
          const [kyc, documents, signaturePhoto] = await Promise.all([
            customerApi.getKyc(header.custId),
            customerApi.listDocuments(header.custId),
            customerApi.getSignaturePhoto(header.custId),
          ])
          setValues({ ...base, ...kycFormValues(kyc.data) })
          applyDocuments(documents.data, signaturePhoto.data)
        } else if (activeTab === 0) {
          const tds = (await customerApi.getTds(header.custId)).data
          setValues({
            ...base,
            tdsFlag: tds?.tdsFlag == null ? '' : tds.tdsFlag ? 'Y' : 'N',
            form121SubmissionDate: tds?.form121SubmissionDate ?? '',
            tdsPercentage: toFormValue(tds?.tdsPercentage),
          })
        } else {
          setValues(base)
          applySignaturePhoto((await customerApi.getSignaturePhoto(header.custId)).data)
        }
      }
      setCustomer(header)
      setErrors({})
      setDirty(new Set())
      setNotice(`Customer ${customerNo} loaded.`)
    } catch (error) {
      if (error.status === 404) setErrors((current) => ({ ...current, customerNo: error.message }))
      setNotice(error.message)
    } finally {
      setBusy(false)
    }
  }

  const handleAction = (name) => (name === 'customerNo' ? loadCustomer() : validatePan())

  // ---------------------------------------------------------------- backend: save

  const kycBody = () => ({ ...pick(KYC_KEYS), kycCompliant: values.kycCompliantIndicator })

  const saveSection = async (section, header) => {
    const custId = header?.custId
    switch (section) {
      case 'basic': {
        const body = { ...pick(CORPORATE_BASIC_KEYS), corpTitle: values.corpTitle || 'M/s' }
        const result = custId
          ? await customerApi.updateCorporateBasic(custId, body)
          : await customerApi.getCorporateBasic((await customerApi.createCorporate(body)).custId)
        setValues((current) => ({ ...current, ...toFormValues(result.data) }))
        return result.customer
      }
      case 'related': {
        const rows = relatedPartyRows.filter((row) => hasContent(row, ['customerNo', 'name']))
        const result = await customerApi.saveRelatedParties(custId, rows.map((row) => ({
          nameType: row.nameType, customerNo: row.customerNo, title: row.title, name: row.name,
          designation: row.designation, shareholdingPct: row.shareholding, beneficialOwner: row.beneficialOwnership,
        })))
        applyRelatedParties(result.data)
        return result.customer
      }
      case 'kyc': {
        if (isReKyc) {
          const result = await customerApi.reKyc(custId, { kyc: kycBody() })
          setNotice(`Re-KYC recorded (${result.data.length} in history).`)
          return result.customer
        }
        const result = await customerApi.saveKyc(custId, kycBody())
        setValues((current) => ({ ...current, ...kycFormValues(result.data) }))
        return result.customer
      }
      case 'facilities': {
        const rows = facilityRows.filter((row) => hasContent(row, ['name', 'amount']))
        const result = await customerApi.saveFacilities(custId,
          rows.map((row) => ({ particulars: row.name, uptoAmount: row.amount, remarks: row.remarks })))
        applyFacilities(result.data)
        return result.customer
      }
      case 'addresses': {
        const rows = addressRows.filter((row) => hasContent(row, ADDRESS_KEYS))
        const result = await customerApi.saveAddresses(custId,
          rows.map((row) => Object.fromEntries(ADDRESS_KEYS.map((key) => [key, row[key]]))))
        applyAddresses(result.data)
        return result.customer
      }
      case 'contact':
        return (await customerApi.saveContact(custId, pick(CONTACT_KEYS))).customer
      case 'fatca':
        return (await customerApi.saveCorporateFatca(custId, pick(FATCA_KEYS))).customer
      case 'tds': {
        const result = await customerApi.saveTds(custId, {
          tdsFlag: values.tdsFlag, form121SubmissionDate: values.form121SubmissionDate, tdsPercentage: values.tdsPercentage,
        })
        return result.customer
      }
      case 'signature': {
        const result = await customerApi.saveSignaturePhoto(custId, {
          effectiveDate: values.effectiveDate,
          photograph: uploads.photograph?.file,
          signature: uploads.signature?.file,
        })
        applySignaturePhoto(result.data)
        return result.customer
      }
      case 'documents': {
        for (const srNo of deletedDocuments) await customerApi.deleteDocument(custId, srNo)
        setDeletedDocuments([])
        const columns = documentFields[kind].map(([name]) => name)
        const rows = documentRows.map((row) => ({ ...row }))
        const remainingFiles = { ...documentFiles }
        try {
          for (const [index, row] of rows.entries()) {
            const file = remainingFiles[row.id]
            const fields = Object.fromEntries(columns.map((name) => [name, row[name]]))
            try {
              if (row.srNo) {
                if (row.changed || file) await customerApi.updateDocument(custId, row.srNo, fields, file)
              } else if (file || hasContent(row, columns)) {
                row.srNo = (await customerApi.createDocument(custId, fields, file)).srNo
              }
              row.changed = false
              delete remainingFiles[row.id]
            } catch (error) {
              error.rowNumber = index + 1
              throw error
            }
          }
        } finally {
          setDocumentRows(rows)
          setDocumentFiles(remainingFiles)
        }
        const list = await customerApi.listDocuments(custId)
        applyDocuments(list.data, { photograph: { srNo: signatureSrNos[0] }, signature: { srNo: signatureSrNos[1] } })
        return list.customer
      }
      default:
        return header
    }
  }

  /** Quick checks before calling the backend (the backend repeats every check). */
  const clientErrors = () => {
    const nextErrors = {}
    if (values.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(values.pan.trim().toUpperCase())) {
      nextErrors.pan = 'Enter a valid PAN (for example, ABCDE1234F).'
    }
    if (values.ckycNo && !/^\d{14}$/.test(values.ckycNo)) {
      nextErrors.ckycNo = 'CKYC number must contain exactly 14 digits.'
    }
    if (values.annualIncome && (!/^\d+(\.\d{1,2})?$/.test(values.annualIncome) || Number(values.annualIncome) < 0)) {
      nextErrors.annualIncome = 'Annual Income must be a non-negative number.'
    }
    if (values.tdsPercentage && (!/^\d+(\.\d{1,2})?$/.test(values.tdsPercentage) || Number(values.tdsPercentage) > 100)) {
      nextErrors.tdsPercentage = 'TDS % must be between 0 and 100.'
    }
    return nextErrors
  }

  const runSave = async (requested) => {
    if (module !== 'corporate' && !customer) {
      setErrors((current) => ({ ...current, customerNo: 'Enter the Customer No and click Load first.' }))
      setNotice('Enter the Customer No and click Load first.')
      return
    }
    const sections = module === 'corporate' && !customer && !requested.includes('basic') ? ['basic', ...requested] : requested
    if (!sections.length) {
      setNotice('There are no changes to save.')
      return
    }
    const nextErrors = clientErrors()
    if (Object.keys(nextErrors).length || Object.keys(errors).length) {
      setErrors((current) => ({ ...current, ...nextErrors }))
      setNotice('Please correct the highlighted fields.')
      return
    }
    setBusy(true)
    setNotice('Saving...')
    let header = customer
    const saved = []
    let failed = null
    try {
      for (const section of sections) {
        failed = section
        header = await saveSection(section, header)
        setCustomer(header)
        saved.push(section)
      }
      if (!(sections.length === 1 && sections[0] === 'kyc' && isReKyc)) setNotice(`Customer ${header.customerNo} saved.`)
    } catch (error) {
      const fieldErrors = error instanceof ApiError ? error.errors : {}
      const mapped = {}
      let rowMessage = null
      Object.entries(fieldErrors).forEach(([key, message]) => {
        const row = key.match(/\[(\d+)\]/)
        if (row) rowMessage = rowMessage || `Row ${Number(row[1]) + 1}: ${message}`
        else mapped[ERROR_KEYS[key] || key] = message
      })
      if (error.rowNumber) rowMessage = `Row ${error.rowNumber}: ${Object.values(fieldErrors)[0] || error.message}`
      setErrors((current) => ({ ...current, ...mapped }))
      const tab = module === 'corporate' ? CORPORATE_SECTION_TABS[failed] : undefined
      if (tab !== undefined && tab !== activeTab) onPageChange(moduleRoutes.corporate[tab])
      if (failed === 'addresses' || failed === 'contact') setAddressSubtab(failed === 'addresses' ? 'address' : 'phone')
      const label = SECTION_LABELS[failed] || title
      setNotice(`${label}: ${rowMessage || (error.message === 'Validation failed' ? 'please correct the highlighted fields.' : error.message)}`)
    } finally {
      setDirty((current) => new Set([...current].filter((section) => !saved.includes(section))))
      setBusy(false)
    }
  }

  const saveCurrentTab = () => runSave(module === 'corporate' && activeTab === 4 ? ['addresses', 'contact'] : [tabSection])
  const saveAddressSubtab = () => runSave([addressSubtab === 'address' ? 'addresses' : 'contact'])
  const submitAll = () => runSave(module === 'corporate'
    ? CORPORATE_SECTION_ORDER.filter((section) => dirty.has(section))
    : [tabSection])

  const cancel = () => {
    const hasData = Object.values(values).some(Boolean) ||
      Object.keys(documentFiles).length > 0 ||
      Object.values(uploads).some(Boolean) ||
      documentRows.length !== (module === 'corporate' ? 1 : 4) ||
      documentRows.some((row) => Object.entries(row).some(([key, value]) => key !== 'id' && Boolean(value))) ||
      facilityRows.some((row) => Object.entries(row).some(([key, value]) => key !== 'id' && Boolean(value))) ||
      addressRows.some((row) => Object.entries(row).some(([key, value]) => key !== 'id' && Boolean(value)))
    if (hasData && !window.confirm('Cancel this form and clear all entered information? This cannot be undone.')) return
    uploadUrls.current.forEach((url) => URL.revokeObjectURL(url))
    uploadUrls.current.clear()
    setValues({})
    setErrors({})
    setDocumentRows(createRows(module === 'corporate' ? 1 : 4))
    setSelectedDocumentId(1)
    setDocumentFiles({})
    setUploads({})
    setFacilityRows([{ id: 1 }])
    setSelectedFacilityId(1)
    setRelatedPartyRows(createRows(9))
    setAddressRows([{ id: 1 }])
    setAddressSubtab('address')
    setNotice('')
    setCustomer(null)
    setDirty(new Set())
    setDeletedDocuments([])
    setSignatureSrNos([])
  }

  const addDocument = () => {
    const id = Math.max(0, ...documentRows.map(({ id }) => id)) + 1
    setDocumentRows((current) => [...current, { id }])
    setSelectedDocumentId(id)
  }

  const removeSelectedDocument = () => {
    if (!selectedDocumentId) return
    const removed = documentRows.find((row) => row.id === selectedDocumentId)
    if (removed?.srNo) setDeletedDocuments((current) => [...current, removed.srNo])
    markDirty('documents')
    const nextRows = documentRows.filter((row) => row.id !== selectedDocumentId)
    setDocumentRows(nextRows)
    setDocumentFiles((current) => {
      const next = { ...current }
      delete next[selectedDocumentId]
      return next
    })
    setSelectedDocumentId(nextRows[nextRows.length - 1]?.id ?? null)
  }

  const updateDocument = (id, name, value) => {
    setDocumentRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value, changed: true } : row))
    markDirty('documents')
  }

  const updateRelatedParty = (id, name, value) => {
    setRelatedPartyRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value } : row))
    markDirty('related')
  }

  const addFacilityRow = () => {
    const id = Math.max(0, ...facilityRows.map(({ id }) => id)) + 1
    setFacilityRows((current) => [...current, { id }])
    setSelectedFacilityId(id)
  }

  const removeSelectedFacility = () => {
    if (!selectedFacilityId) return
    markDirty('facilities')
    const nextRows = facilityRows.filter((row) => row.id !== selectedFacilityId)
    setFacilityRows(nextRows)
    setSelectedFacilityId(nextRows[nextRows.length - 1]?.id ?? null)
  }

  const updateFacility = (id, name, value) => {
    setFacilityRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value } : row))
    markDirty('facilities')
  }

  const addAddress = () => {
    const id = Math.max(0, ...addressRows.map(({ id }) => id)) + 1
    setAddressRows((current) => [...current, { id }])
  }

  const removeAddress = (id) => {
    setAddressRows((current) => current.filter((row) => row.id !== id))
    markDirty('addresses')
  }

  const updateAddress = (id, name, value) => {
    setAddressRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value } : row))
    markDirty('addresses')
    setNotice('')
  }

  const clearAddress = () => {
    setAddressRows([{ id: 1 }])
    markDirty('addresses')
  }

  const clearPhoneFields = () => {
    setValues((current) => {
      const next = { ...current }
      corporatePhoneFields.forEach(({ name }) => delete next[name])
      return next
    })
    markDirty('contact')
  }

  const chooseDocument = (id, file) => {
    if (!file) return
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (!['pdf', 'jpg', 'jpeg', 'png'].includes(extension) ||
      (file.type && !['application/pdf', 'image/jpeg', 'image/png'].includes(file.type))) {
      setNotice('Choose a PDF, JPG, JPEG, or PNG file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setNotice('File must be 5 MB or smaller.')
      return
    }
    setDocumentFiles((current) => ({ ...current, [id]: file }))
    markDirty('documents')
    setNotice('')
  }

  const chooseUpload = (name, file) => {
    if (!file) return
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (!['image/jpeg', 'image/png'].includes(file.type) && !['png', 'jpg', 'jpeg'].includes(extension)) {
      setNotice('Choose a JPG, JPEG, or PNG image.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setNotice('File must be 5 MB or smaller.')
      return
    }
    const previousUrl = uploads[name]?.file ? uploads[name].url : null
    if (previousUrl) {
      URL.revokeObjectURL(previousUrl)
      uploadUrls.current.delete(previousUrl)
    }
    const url = URL.createObjectURL(file)
    uploadUrls.current.add(url)
    setUploads((current) => ({ ...current, [name]: { file, url, name: file.name, isImage: true } }))
    markDirty('signature')
    setNotice('')
  }

  const openDocument = (id) => {
    const url = documentUrls[id] || (() => {
      const row = documentRows.find((item) => item.id === id)
      return row?.fileUrl ? customerApi.documentFileUrl(row.fileUrl) : null
    })()
    if (url) window.open(url, '_blank', 'noopener,noreferrer')
  }

  const duplicateCheck = async () => {
    if (!values.pan?.trim()) {
      setNotice('Enter the PAN to run the duplicate check.')
      return
    }
    try {
      const matches = await customerApi.duplicateCheck({ pan: values.pan, excludeCustId: customer?.custId })
      setNotice(describeDuplicates(matches))
    } catch (error) {
      setNotice(error.message)
    }
  }

  return (
    <LookupContext.Provider value={lookups}>
    <ReadOnlyContext.Provider value={module === 'corporate' ? NOTHING_READ_ONLY : READ_ONLY_HEADER}>
    <main className="cif-app remaining-page customer-details-page">
      <BankingHeader
        pageTitle={title}
        searchValue={searchValue}
        searchMessage={searchMessage}
        onSearchChange={onSearchChange}
        onSearch={onSearch}
      />
      <nav className="tab-bar customer-page-tabs" aria-label={`${title} pages`}>
        {tabs.map((tab, index) => (
          <button
            className={`tab-button ${activeTab === index ? 'active' : ''}`}
            key={tab}
            type="button"
            aria-current={activeTab === index ? 'page' : undefined}
            onClick={() => onPageChange(moduleRoutes[module][index])}
          >
            {tab}
          </button>
        ))}
      </nav>
      <section className="work-area remaining-work-area">
        {notice && <div className="form-notice" role="status">{notice}</div>}
        <div className="form-content remaining-content">
          {isDocuments ? (
            <>
              <div className={`field-grid remaining-context-grid ${isCorporateDocs ? 'remaining-corporate-context' : ''}`}>
                {contextFields[kind].map((field) => (
                  <FormField key={field.name} field={field} value={field.parts ? values : values[field.name]} error={errors[field.name]} onChange={setField} onValidate={handleAction} />
                ))}
              </div>
              {isCorporateDocs && (
                <div className="remaining-document-toolbar">
                  <button className="small-action-button add-button" type="button" onClick={addDocument}>Add Identification Document Details</button>
                  <button className="small-action-button remove-button" type="button" onClick={removeSelectedDocument} disabled={!documentRows.length}>Remove Identification Document Details</button>
                  <span className="remaining-selection-note">Select a row to remove it.</span>
                </div>
              )}
              <DocumentsTable
                kind={kind}
                rows={documentRows}
                files={documentFiles}
                onChange={updateDocument}
                onChoose={chooseDocument}
                onView={openDocument}
                selectedId={selectedDocumentId}
                onSelect={setSelectedDocumentId}
              />
            </>
          ) : module === 'kyc' && activeTab === 0 ? (
            <>
              <FieldRows
                rows={[
                  ['customerNo', 'homeBranch', 'effectiveDate'],
                  ['name', null, null],
                  ['aliasName', null, null],
                  ['customerType', null, null],
                ]}
                fields={fields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
              />
              <div className="remaining-kyc-grid">
                <FieldRows
                  rows={[
                    ['kycRating', 'ckycNo'],
                    ['pepIndicator', 'kycDate'],
                    ['amlRating', 'nextKycReviewDate'],
                    ['ckycStatus', 'riskProfileExpiryDate'],
                    [null, 'kycCompliantIndicator'],
                  ]}
                  fields={fields}
                  values={values}
                  errors={errors}
                  onChange={setField}
                  onValidate={handleAction}
                />
              </div>
            </>
          ) : module === 'tds' && activeTab === 0 ? (
            <>
              <FieldRows
                rows={[
                  ['customerNo', 'homeBranch', null],
                  ['name', null, null],
                  ['aliasName', null, null],
                  ['customerType', null, null],
                ]}
                fields={fields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
              />
              <div className="remaining-tds-grid">
                <FieldRows
                  rows={[
                    ['tdsFlag', 'form121SubmissionDate'],
                    ['tdsPercentage', null],
                  ]}
                  fields={fields}
                  values={values}
                  errors={errors}
                  onChange={setField}
                  onValidate={handleAction}
                />
              </div>
            </>
          ) : isSignatureUpload ? (
            <>
              <FieldRows
                rows={[
                  ['customerNo', 'homeBranch', 'customerType'],
                  ['name', null, 'effectiveDate'],
                  ['aliasName', null, null],
                ]}
                fields={signatureFields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
              />
              <div className="remaining-upload-grid">
                {['Photograph', 'Signature'].map((label) => {
                  const key = label.toLowerCase()
                  return (
                    <section className="remaining-upload-card" key={key}>
                      <h2>{label}</h2>
                      <UploadControl label={label} upload={uploads[key]} onChoose={(file) => chooseUpload(key, file)} />
                    </section>
                  )
                })}
              </div>
            </>
          ) : module === 'corporate' && activeTab === 0 ? (
            <div className="remaining-corporate-grid">
              {[
                ['customerNo', 'homeBranch', 'groupCustomerNo'],
                ['corporateName', 'corporateActions', 'pan'],
                ['aliasName', null, 'customerStatus'],
                ['customerType', 'natureOfBusiness', 'subSector'],
                ['registrationNo', 'businessCommencementDate', 'incorporationDate'],
                ['gstNo', 'baseCcy', 'udyogAadharNo'],
                ['freezeType', 'freezeReason', 'customerCategory'],
                ['tdsFlag', null, 'form121SubmissionDate'],
                ['fundSource', null, 'annualIncome'],
                ['riskCategory', null, 'riskCategoryDate'],
                ['hnwProfile', null, 'msmeRegd'],
              ].map((row, rowIndex) => (
                <div className="remaining-corporate-row" key={`corporate-row-${rowIndex}`}>
                  {row.map((name, columnIndex) => {
                    if (!name) return <span className="remaining-empty-slot" key={`empty-${columnIndex}`} />
                    if (name === 'corporateActions') {
                      return (
                        <div className="remaining-check-actions" key={name}>
                          <button className="small-action-button" type="button" disabled={busy} onClick={duplicateCheck}>Duplicate Check</button>
                          <button className="small-action-button" type="button" onClick={() => setNotice('Blacklist check requires a connected screening service. No lookup was performed.')}>Blacklist Check</button>
                        </div>
                      )
                    }
                    const field = corporateFields.find((item) => item.name === name)
                    return <FormField key={name} field={field} value={field.parts ? values : values[name]} error={errors[name]} onChange={setField} onValidate={handleAction} />
                  })}
                </div>
              ))}
            </div>
          ) : module === 'corporate' && activeTab === 1 ? (
            <section className="remaining-tab-panel">
              <div className="remaining-document-toolbar">
                <button
                  className="small-action-button add-button"
                  type="button"
                  onClick={() => {
                    if (!isLastRowComplete(relatedPartyRows, ['nameType', 'name'])) {
                      setNotice(ROW_VALIDATION_MESSAGE)
                      return
                    }
                    setNotice('')
                    setRelatedPartyRows((current) => [...current, { id: Math.max(0, ...current.map((r) => r.id)) + 1 }])
                  }}
                >
                  Add Row
                </button>
              </div>
              <div className="table-scroll">
                <table className="facility-table remaining-related-table">
                  <thead>
                    <tr>
                      <th>Sr</th>
                      <th>Name Type</th>
                      <th>Customer No</th>
                      <th>Title</th>
                      <th>Name</th>
                      <th>Designation</th>
                      <th>Shareholding %</th>
                      <th>Beneficial Ownership</th>
                    </tr>
                  </thead>
                  <tbody>
                    {relatedPartyRows.map((row, index) => (
                      <tr key={row.id}>
                        <td>{index + 1}</td>
                        <td><input className="table-input" aria-label={`Name Type, row ${index + 1}`} value={row.nameType ?? ''} onChange={(e) => updateRelatedParty(row.id, 'nameType', e.target.value)} /></td>
                        <td><input className="table-input" aria-label={`Customer No, row ${index + 1}`} inputMode="numeric" value={row.customerNo ?? ''} onChange={(e) => updateRelatedParty(row.id, 'customerNo', e.target.value.replace(/\D/g, ''))} /></td>
                        <td>
                          <select className="table-input" aria-label={`Title, row ${index + 1}`} value={row.title ?? ''} onChange={(e) => updateRelatedParty(row.id, 'title', e.target.value)}>
                            <option value=""> </option>
                            {(lookups.TITLE || ['Mr', 'Ms', 'Mrs', 'M/s']).map((option) => <option key={option} value={option}>{option}</option>)}
                          </select>
                        </td>
                        <td><input className="table-input" aria-label={`Name, row ${index + 1}`} value={row.name ?? ''} onChange={(e) => updateRelatedParty(row.id, 'name', e.target.value)} /></td>
                        <td>
                          <select className="table-input" aria-label={`Designation, row ${index + 1}`} value={row.designation ?? ''} onChange={(e) => updateRelatedParty(row.id, 'designation', e.target.value)}>
                            <option value=""> </option>
                            {(lookups.DESIGNATION || ['Director', 'Partner', 'Managing Director']).map((option) => <option key={option} value={option}>{option}</option>)}
                          </select>
                        </td>
                        <td><input className="table-input" aria-label={`Shareholding %, row ${index + 1}`} type="number" min="0" max="100" step="0.01" value={row.shareholding ?? ''} onChange={(e) => updateRelatedParty(row.id, 'shareholding', e.target.value)} /></td>
                        <td>
                          <select className="table-input" aria-label={`Beneficial Ownership, row ${index + 1}`} value={row.beneficialOwnership ?? ''} onChange={(e) => updateRelatedParty(row.id, 'beneficialOwnership', e.target.value)}>
                            <option value=""> </option>
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : module === 'corporate' && activeTab === 2 ? (
            <section className="remaining-tab-panel">
              <FieldRows
                rows={[
                  ['kycDate', null],
                  ['kycRating', 'ckycNo'],
                  ['ckycGenerationDate', 'ckycFileGeneratedDate'],
                  ['amlRating', 'nextKycReviewDate'],
                  ['ckycStatus', 'riskProfileExpiryDate'],
                  ['pepIndicator', 'kycCompliantIndicator'],
                  ['amlRatingDate', null],
                ]}
                fields={corporateKycFields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
                className="remaining-two-column-fields"
              />
            </section>
          ) : module === 'corporate' && activeTab === 3 ? (
            <>
              <FieldRows
                rows={[[ 'customerNo', 'corporateName', null ]]}
                fields={corporateContextFields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
                className="remaining-customer-context remaining-two-column-fields"
              />
              <section className="facility-section remaining-tab-panel">
                <div className="remaining-document-toolbar">
                  <button className="small-action-button add-button" type="button" onClick={addFacilityRow}>Add Facility Details</button>
                </div>
                <div className="table-scroll">
                  <table className="facility-table facility-table-compact">
                    <thead><tr><th>Sr</th><th>Particulars</th><th>Upto Amount (Rs.)</th></tr></thead>
                    <tbody>
                      {facilityRows.map((row, index) => (
                        <tr
                          key={row.id}
                          className={selectedFacilityId === row.id ? 'selected-document-row' : ''}
                          onClick={() => setSelectedFacilityId(row.id)}
                        >
                          <td>{index + 1}</td>
                          <td><input className="table-input" aria-label={`Particulars, facility ${index + 1}`} value={row.name ?? ''} onChange={(event) => updateFacility(row.id, 'name', event.target.value)} /></td>
                          <td><input className="table-input amount-input" aria-label={`Upto Amount, facility ${index + 1}`} type="number" min="0" step="0.01" value={row.amount ?? ''} onChange={(event) => updateFacility(row.id, 'amount', event.target.value)} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          ) : module === 'corporate' && activeTab === 4 ? (
            <>
              <FieldRows
                rows={[[ 'customerNo', 'corporateName', null ]]}
                fields={corporateContextFields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
                className="remaining-customer-context remaining-two-column-fields"
              />
              <section className="address-section">
                <div className="address-subtabs" role="tablist" aria-label="Corporate customer address sections">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={addressSubtab === 'address'}
                    className={`address-subtab ${addressSubtab === 'address' ? 'active' : ''}`}
                    onClick={() => setAddressSubtab('address')}
                  >
                    Address
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={addressSubtab === 'phone'}
                    className={`address-subtab ${addressSubtab === 'phone' ? 'active' : ''}`}
                    onClick={() => setAddressSubtab('phone')}
                  >
                    Phone / Email
                  </button>
                </div>
                {addressSubtab === 'address' ? (
                  <div className="address-entry-list" role="tabpanel">
                    {addressRows.map((address, index) => (
                      <section className="address-entry" key={address.id} aria-label={`Corporate address ${index + 1}`}>
                        {index > 0 && (
                          <div className="address-entry-heading">
                            <strong>Address {index + 1}</strong>
                            <button className="small-action-button remove-button" type="button" onClick={() => removeAddress(address.id)}>Remove</button>
                          </div>
                        )}
                        <FieldRows
                          rows={[
                            ['addressType', 'addressValidFrom', 'flatHouseNo', 'roadStreetName'],
                            ['landmark', 'town', 'city', 'state'],
                            ['pinCode', 'country', null, null],
                          ]}
                          fields={corporateAddressFields}
                          values={address}
                          errors={errors}
                          onChange={(name, value) => updateAddress(address.id, name, value)}
                          onValidate={handleAction}
                          idPrefix={`corporate-address-${address.id}-`}
                          className="remaining-address-fields"
                        />
                      </section>
                    ))}
                    <div className="page-local-actions">
                      <button className="action-button" type="button" disabled={busy} onClick={saveAddressSubtab}>Submit</button>
                      <button className="action-button secondary" type="button" onClick={clearAddress}>Clear</button>
                      <button className="small-action-button add-button" type="button" onClick={addAddress}>+ Add</button>
                    </div>
                  </div>
                ) : (
                  <div className="phone-mail-panel" role="tabpanel">
                    <div className="field-grid phone-mail-grid">
                      {corporatePhoneFields.map((field) => (
                        <FormField key={field.name} field={field} value={values[field.name]} onChange={setField} />
                      ))}
                    </div>
                    <div className="page-local-actions">
                      <button className="action-button" type="button" disabled={busy} onClick={saveAddressSubtab}>Submit</button>
                      <button className="action-button secondary" type="button" onClick={clearPhoneFields}>Clear</button>
                    </div>
                  </div>
                )}
              </section>
            </>
          ) : module === 'corporate' && activeTab === 6 ? (
            <section className="remaining-tab-panel">
              <FieldRows
                rows={[[ 'customerNo', 'corporateName', null ]]}
                fields={corporateContextFields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
                className="remaining-customer-context remaining-two-column-fields"
              />
              <FieldRows
                rows={[
                  ['countryOfIncorporation', 'placeOfIncorporation'],
                  ['taxResidencyCountry', 'taxIdentificationNo'],
                  ['businessCountry', 'fatcaClassification'],
                ]}
                fields={corporateFatcaFields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={handleAction}
                className="remaining-two-column-fields"
              />
            </section>
          ) : null}
          <div className="section-actions-row">
            <button className="action-button" type="button" disabled={busy} onClick={saveCurrentTab}>OK</button>
          </div>
        </div>
        <div className="form-footer">
          <div className="footer-left">
            <button className="action-button primary" type="button" disabled={busy} onClick={submitAll}>Submit</button>
            <button className="action-button secondary" type="button" disabled={busy} onClick={cancel}>Cancel</button>
            {customer && <span className="form-note">Customer No {customer.customerNo} · {customer.customerName}</span>}
          </div>
        </div>
      </section>
    </main>
    </ReadOnlyContext.Provider>
    </LookupContext.Provider>
  )
}

export default RemainingCustomerPages
