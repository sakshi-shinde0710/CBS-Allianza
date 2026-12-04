import { useEffect, useMemo, useRef, useState } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'
import { isLastRowComplete, ROW_VALIDATION_MESSAGE } from './rowValidation.js'
import './RemainingCustomerPages.css'

const corporateFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits' },
  { name: 'corporateName', label: 'Corporate', parts: ['corpTitle', 'corpName'], titleOnlyTwoPart: true },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Company', 'Partnership', 'Limited Liability Partnership', 'Trust', 'Society', 'Other'] },
  { name: 'pan', label: 'PAN Card', maxLength: 10, action: 'Validate' },
  { name: 'registrationNo', label: 'Registration No' },
  { name: 'groupCustomerNo', label: 'Group Customer No', type: 'digits' },
  { name: 'gstNo', label: 'GST No.' },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'freezeType', label: 'Freeze Type', type: 'select', options: ['None', 'Debit Freeze', 'Credit Freeze', 'Full Freeze'] },
  { name: 'tdsFlag', label: 'TDS Flag', type: 'select', options: ['Yes', 'No'] },
  { name: 'form121SubmissionDate', label: 'Form 121 Submission Date', type: 'date' },
  { name: 'incorporationDate', label: 'Incorporation Date', type: 'date' },
  { name: 'subSector', label: 'Sub-Sector', type: 'select', options: ['Agriculture', 'Manufacturing', 'Trading', 'Services', 'Other'] },
  { name: 'udyogAadharNo', label: 'Udyog Aadhar No.' },
  { name: 'freezeReason', label: 'Freeze Reason' },
  { name: 'customerStatus', label: 'Customer Status', type: 'select', options: ['Active', 'Inactive', 'Prospect'] },
  { name: 'fundSource', label: 'Fund Source', type: 'select', options: ['Business Income', 'Investment', 'Loan', 'Other'] },
  { name: 'businessCommencementDate', label: 'Business Commencement Date', type: 'date' },
  { name: 'annualIncome', label: 'Annual Income', type: 'number', min: 0, step: '0.01' },
  { name: 'natureOfBusiness', label: 'Nature of Business', type: 'select', options: ['Manufacturing', 'Trading', 'Services', 'Other'] },
  { name: 'baseCcy', label: 'Base CCY', type: 'select', options: ['INR', 'USD', 'EUR', 'GBP', 'Other'] },
  { name: 'customerCategory', label: 'Customer Category', type: 'select', options: ['General', 'Priority', 'Corporate', 'MSME', 'Other'] },
  { name: 'riskCategory', label: 'Risk Category', type: 'select', options: ['Low', 'Medium', 'High'] },
  { name: 'riskCategoryDate', label: 'Risk Category Date', type: 'date' },
  { name: 'hnwProfile', label: 'HNW Profile', type: 'select', options: ['Yes', 'No'] },
  { name: 'msmeRegd', label: 'MSME Regd', type: 'select', options: ['Yes', 'No'] },
]

const corporateContextFields = corporateFields.filter((field) =>
  ['customerNo', 'corporateName'].includes(field.name),
)

const kycFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits' },
  { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Individual', 'Company', 'Partnership', 'Trust', 'Other'] },
  { name: 'effectiveDate', label: 'Effective Date', type: 'date' },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'kycRating', label: 'KYC Rating', type: 'select', options: ['Low', 'Medium', 'High'] },
  { name: 'pepIndicator', label: 'PEP Indicator', type: 'select', options: ['No', 'Yes', 'Related to PEP'] },
  { name: 'kycDate', label: 'KYC Date', type: 'date' },
  { name: 'ckycNo', label: 'CKYC No', type: 'digits', maxLength: 14 },
  { name: 'amlRating', label: 'AML Rating', type: 'select', options: ['Low', 'Medium', 'High'] },
  { name: 'nextKycReviewDate', label: 'Next KYC Review Date', type: 'date' },
  { name: 'riskProfileExpiryDate', label: 'Risk Profile Expiry Date', type: 'date' },
  { name: 'ckycStatus', label: 'CKYC Status', type: 'select', options: ['Not Registered', 'Registered', 'Pending'] },
  { name: 'kycCompliantIndicator', label: 'KYC Compliant Indicator', type: 'select', options: ['Yes', 'No'] },
]

const corporateKycFields = [
  { name: 'kycRating', label: 'KYC Rating', type: 'select', options: ['Low', 'Medium', 'High'] },
  { name: 'ckycGenerationDate', label: 'CKYC Generation Date', type: 'date' },
  { name: 'amlRating', label: 'AML Rating', type: 'select', options: ['Low', 'Medium', 'High'] },
  { name: 'ckycStatus', label: 'CKYC Status', type: 'select', options: ['Not Registered', 'Registered', 'Pending'] },
  { name: 'pepIndicator', label: 'PEP Indicator', type: 'select', options: ['No', 'Yes', 'Related to PEP'] },
  { name: 'secondaryAmlRating', label: 'AML Rating', type: 'select', options: ['Low', 'Medium', 'High'] },
  { name: 'amlRatingDate', label: 'AML Rating Date', type: 'date' },
  { name: 'ckycNo', label: 'CKYC No', type: 'digits', maxLength: 14 },
  { name: 'ckycFileGeneratedDate', label: 'CKYC File Generated Date', type: 'date' },
  { name: 'nextKycReviewDate', label: 'Next KYC Review Date', type: 'date' },
  { name: 'riskProfileExpiryDate', label: 'Risk Profile Expiry Date', type: 'date' },
  { name: 'kycCompliantIndicator', label: 'KYC Compliant Indicator', type: 'select', options: ['Yes', 'No'] },
  { name: 'secondaryNextKycReviewDate', label: 'Next KYC Review Date', type: 'date' },
  { name: 'secondaryRiskProfileExpiryDate', label: 'Risk Profile Expiry Date', type: 'date' },
]

const corporateAddressFields = [
  { name: 'addressType', label: 'Address Type', type: 'select', options: ['Registered', 'Corporate', 'Communication', 'Other'] },
  { name: 'addressValidFrom', label: 'Address Valid from', type: 'date' },
  { name: 'flatHouseNo', label: 'Flat / House No' },
  { name: 'roadStreetName', label: 'Road / Street Name' },
  { name: 'landmark', label: 'Landmark' },
  { name: 'town', label: 'Town' },
  { name: 'city', label: 'City' },
  { name: 'state', label: 'State' },
  { name: 'pinCode', label: 'PinCode', type: 'digits', maxLength: 6 },
  { name: 'country', label: 'Country', type: 'select', options: ['India', 'Other'] },
]

const corporatePhoneFields = [
  { name: 'registeredMobile', label: 'Registered Mobile', type: 'digits', maxLength: 10 },
  { name: 'alternateMobile', label: 'Alternate Mobile', type: 'digits', maxLength: 10 },
  { name: 'personalMailId', label: 'Personal Mail ID', type: 'email' },
]

const corporateFatcaFields = [
  { name: 'countryOfIncorporation', label: 'Country of Incorporation', type: 'select', options: ['India', 'Other'] },
  { name: 'placeOfIncorporation', label: 'Place of Incorporation' },
  { name: 'taxResidencyCountry', label: 'Country of Tax Residence', type: 'select', options: ['India', 'Other'] },
  { name: 'taxIdentificationNo', label: 'Tax Identification No.' },
  { name: 'businessCountry', label: 'Country of Business', type: 'select', options: ['India', 'Other'] },
  { name: 'fatcaClassification', label: 'FATCA Classification', type: 'select', options: ['Active NFFE', 'Passive NFFE', 'Financial Institution', 'Other'] },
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
    { name: 'corporateName', label: 'Entity Name', parts: ['corpTitle', 'corpFirstName', 'corpMiddleName', 'corpLastName'] },
    { name: 'customerOpenDate', label: 'Customer Open Date', type: 'date' },
  ],
  kyc: [
    { name: 'customerNo', label: 'Customer No', type: 'digits' },
    { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  ],
}

const tdsFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits' },
  { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Individual', 'Company', 'Partnership', 'Trust', 'Other'] },
  { name: 'homeBranch', label: 'Home Branch' },
  { name: 'tdsFlag', label: 'TDS [Y/N]', type: 'select', options: ['Y', 'N'] },
  { name: 'form121SubmissionDate', label: 'Form 121 Submission Date', type: 'date' },
  { name: 'tdsPercentage', label: 'TDS %', type: 'number', min: 0, max: 100, step: '0.01' },
]

const signatureFields = [
  { name: 'customerNo', label: 'Customer No', type: 'digits' },
  { name: 'name', label: 'Name', parts: ['nameTitle', 'firstName', 'middleName', 'lastName'] },
  { name: 'aliasName', label: 'Alias Name' },
  { name: 'customerType', label: 'Customer Type', type: 'select', options: ['Individual', 'Company', 'Partnership', 'Trust', 'Other'] },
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

function FormField({ field, value, onChange, onValidate, error, idPrefix = '' }) {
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
              onChange={(event) => onChange(titleKey, event.target.value)}
            >
              <option value="M/s">M/s</option>
              <option value="Mr.">Mr.</option>
              <option value="Ms.">Ms.</option>
              <option value="Mrs.">Mrs.</option>
            </select>
            <input
              id={`${idPrefix}${nameKey}`}
              name={nameKey}
              type="text"
              placeholder="Corporate / Entity Name"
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
            value={partValues[titleKey] ?? 'Mr.'}
            onChange={(event) => onChange(titleKey, event.target.value)}
          >
            <option value="Mr.">Mr.</option>
            <option value="Ms.">Ms.</option>
            <option value="Mrs.">Mrs.</option>
            <option value="M/s">M/s</option>
          </select>
          <input
            aria-label="First Name"
            placeholder="First Name"
            value={partValues[firstKey] ?? ''}
            onChange={(event) => onChange(firstKey, event.target.value)}
          />
          <input
            aria-label="Middle Name"
            placeholder="Middle Name"
            value={partValues[middleKey] ?? ''}
            onChange={(event) => onChange(middleKey, event.target.value)}
          />
          <input
            aria-label="Last Name"
            placeholder="Last Name"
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
      onChange={(event) => onChange(field.name, event.target.value)}
      aria-invalid={Boolean(error)}
    >
      <option value="">-- Select --</option>
      {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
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
  const { file, url } = upload
  if (file.type.startsWith('image/')) {
    return <img className="remaining-file-preview" src={url} alt={`${file.name} preview`} />
  }
  return <a className="remaining-file-link" href={url} target="_blank" rel="noreferrer">{file.name}</a>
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
        accept="image/*,.pdf,application/pdf"
        onChange={(event) => {
          onChoose(event.target.files?.[0])
          event.target.value = ''
        }}
      />
      {upload && <span className="selected-file" title={upload.file.name}>{upload.file.name}</span>}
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
                {files[row.id] && <span className="selected-file" title={files[row.id].name}>{files[row.id].name}</span>}
              </td>
              <td>
                <button
                  className="row-action"
                  type="button"
                  disabled={!files[row.id]}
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

  const setField = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[name]
      return next
    })
    setNotice('')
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

  const save = () => {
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
    if (Object.keys(nextErrors).length) {
      setErrors((current) => ({ ...current, ...nextErrors }))
      setNotice('Please correct the highlighted fields.')
      return
    }
    if (Object.keys(errors).length) {
      setNotice('Please correct the highlighted fields.')
      return
    }
    setNotice('The entered details are ready. No backend submission was performed.')
  }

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
    setAddressRows([{ id: 1 }])
    setAddressSubtab('address')
    setNotice('')
  }

  const addDocument = () => {
    const id = Math.max(0, ...documentRows.map(({ id }) => id)) + 1
    setDocumentRows((current) => [...current, { id }])
    setSelectedDocumentId(id)
  }

  const removeSelectedDocument = () => {
    if (!selectedDocumentId) return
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
    setDocumentRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value } : row))
  }

  const addFacilityRow = () => {
    const id = Math.max(0, ...facilityRows.map(({ id }) => id)) + 1
    setFacilityRows((current) => [...current, { id }])
    setSelectedFacilityId(id)
  }

  const removeSelectedFacility = () => {
    if (!selectedFacilityId) return
    const nextRows = facilityRows.filter((row) => row.id !== selectedFacilityId)
    setFacilityRows(nextRows)
    setSelectedFacilityId(nextRows[nextRows.length - 1]?.id ?? null)
  }

  const updateFacility = (id, name, value) => {
    setFacilityRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value } : row))
  }

  const addAddress = () => {
    const id = Math.max(0, ...addressRows.map(({ id }) => id)) + 1
    setAddressRows((current) => [...current, { id }])
  }

  const removeAddress = (id) => {
    setAddressRows((current) => current.filter((row) => row.id !== id))
  }

  const updateAddress = (id, name, value) => {
    setAddressRows((current) => current.map((row) => row.id === id ? { ...row, [name]: value } : row))
    setNotice('')
  }

  const clearAddress = () => setAddressRows([{ id: 1 }])

  const clearPhoneFields = () => {
    setValues((current) => {
      const next = { ...current }
      corporatePhoneFields.forEach(({ name }) => delete next[name])
      return next
    })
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
    setNotice('')
  }

  const chooseUpload = (name, file) => {
    if (!file) return
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf' &&
      !['png', 'jpg', 'jpeg', 'gif', 'webp', 'pdf'].includes(extension)) {
      setNotice('Choose an image or PDF file.')
      return
    }
    const previousUrl = uploads[name]?.url
    if (previousUrl) {
      URL.revokeObjectURL(previousUrl)
      uploadUrls.current.delete(previousUrl)
    }
    const url = URL.createObjectURL(file)
    uploadUrls.current.add(url)
    setUploads((current) => ({ ...current, [name]: { file, url } }))
    setNotice('')
  }

  const openDocument = (id) => {
    const url = documentUrls[id]
    if (url) window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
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
                  <FormField key={field.name} field={field} value={field.parts ? values : values[field.name]} onChange={setField} />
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
                onValidate={validatePan}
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
                  onValidate={validatePan}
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
                onValidate={validatePan}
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
                  onValidate={validatePan}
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
                onValidate={validatePan}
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
                          <button className="small-action-button" type="button" onClick={() => setNotice('Duplicate check requires a connected customer service. No lookup was performed.')}>Duplicate Check</button>
                          <button className="small-action-button" type="button" onClick={() => setNotice('Blacklist check requires a connected screening service. No lookup was performed.')}>Blacklist Check</button>
                        </div>
                      )
                    }
                    const field = corporateFields.find((item) => item.name === name)
                    return <FormField key={name} field={field} value={field.parts ? values : values[name]} error={errors[name]} onChange={setField} onValidate={validatePan} />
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
                        <td><input className="table-input" aria-label={`Name Type, row ${index + 1}`} value={row.nameType ?? ''} onChange={(e) => setRelatedPartyRows((c) => c.map((r) => r.id === row.id ? { ...r, nameType: e.target.value } : r))} /></td>
                        <td><input className="table-input" aria-label={`Customer No, row ${index + 1}`} value={row.customerNo ?? ''} onChange={(e) => setRelatedPartyRows((c) => c.map((r) => r.id === row.id ? { ...r, customerNo: e.target.value } : r))} /></td>
                        <td><input className="table-input" aria-label={`Title, row ${index + 1}`} value={row.title ?? ''} onChange={(e) => setRelatedPartyRows((c) => c.map((r) => r.id === row.id ? { ...r, title: e.target.value } : r))} /></td>
                        <td><input className="table-input" aria-label={`Name, row ${index + 1}`} value={row.name ?? ''} onChange={(e) => setRelatedPartyRows((c) => c.map((r) => r.id === row.id ? { ...r, name: e.target.value } : r))} /></td>
                        <td><input className="table-input" aria-label={`Designation, row ${index + 1}`} value={row.designation ?? ''} onChange={(e) => setRelatedPartyRows((c) => c.map((r) => r.id === row.id ? { ...r, designation: e.target.value } : r))} /></td>
                        <td><input className="table-input" aria-label={`Shareholding %, row ${index + 1}`} type="number" min="0" max="100" step="0.01" value={row.shareholding ?? ''} onChange={(e) => setRelatedPartyRows((c) => c.map((r) => r.id === row.id ? { ...r, shareholding: e.target.value } : r))} /></td>
                        <td><input className="table-input" aria-label={`Beneficial Ownership, row ${index + 1}`} value={row.beneficialOwnership ?? ''} onChange={(e) => setRelatedPartyRows((c) => c.map((r) => r.id === row.id ? { ...r, beneficialOwnership: e.target.value } : r))} /></td>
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
                  ['kycRating', 'ckycNo'],
                  ['ckycGenerationDate', 'ckycFileGeneratedDate'],
                  ['amlRating', 'nextKycReviewDate'],
                  ['ckycStatus', 'riskProfileExpiryDate'],
                  ['pepIndicator', 'kycCompliantIndicator'],
                  ['secondaryAmlRating', 'secondaryNextKycReviewDate'],
                  ['amlRatingDate', 'secondaryRiskProfileExpiryDate'],
                ]}
                fields={corporateKycFields}
                values={values}
                errors={errors}
                onChange={setField}
                onValidate={validatePan}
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
                onValidate={validatePan}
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
                onValidate={validatePan}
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
                          onValidate={validatePan}
                          idPrefix={`corporate-address-${address.id}-`}
                          className="remaining-address-fields"
                        />
                      </section>
                    ))}
                    <div className="page-local-actions">
                      <button className="action-button" type="button" onClick={save}>Submit</button>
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
                      <button className="action-button" type="button" onClick={save}>Submit</button>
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
                onValidate={validatePan}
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
                onValidate={validatePan}
                className="remaining-two-column-fields"
              />
            </section>
          ) : null}
          <div className="section-actions-row">
            <button className="action-button" type="button" onClick={save}>OK</button>
          </div>
        </div>
        <div className="form-footer">
          <div className="footer-left">
            <button className="action-button primary" type="button" onClick={save}>Submit</button>
            <button className="action-button secondary" type="button" onClick={cancel}>Cancel</button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default RemainingCustomerPages
