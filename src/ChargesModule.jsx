import { useState } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'
import { isLastRowComplete, ROW_VALIDATION_MESSAGE } from './rowValidation.js'
import './ProductModule.css'
import './ChargesModule.css'

const CHARGE_SUBMODULES = [
  { id: 'charges-list', label: 'Charges List', desc: 'Effective Date, Charges Code & Description Master' },
  { id: 'charges-cheque-book', label: 'Cheque Book Issue Charges', desc: 'Free Leaves, Per-Leaf & Min/Max Charges' },
  { id: 'charges-cheque-stop', label: 'Cheque Stop Payment Charges', desc: 'Stop Payment Leaf & Min/Max Charges' },
  { id: 'charges-nach-return', label: 'NACH / ECS / Cheque Return Charges', desc: 'Return Type, Reason Code & Return Charges' },
  { id: 'charges-loan-processing', label: 'Loan Processing Charges', desc: 'Customer Type, Category, Slab & Rate Setup' },
  { id: 'charges-sms-alert', label: 'SMS Alert Charges', desc: 'Periodic SMS Alert Flat Rate & Frequency' },
  { id: 'charges-locker-rent', label: 'Locker Rent Charges', desc: 'Lock Type, Size, Status & Rental Frequency' },
  { id: 'charges-atm', label: 'ATM Charges', desc: 'Free Txns, Card Fees & ATM Usage Charges' },
]

const TAX_SUBMODULES = [
  { id: 'charges-tax-list', label: 'Tax Code', desc: 'Tax Code Listing with GST, CGST & SGST' },
  { id: 'charges-tax-form', label: 'Tax Code Setup', desc: 'Create or Update Tax Code & GST Accounts' },
]

const INITIAL_LANDING_ROWS = [
  { effectiveDate: '2026-04-01', chargesCode: 'CHQISS', description: 'Cheque Book Issue Charges', targetPage: 'charges-cheque-book' },
  { effectiveDate: '2026-04-01', chargesCode: 'CHQSTP', description: 'Cheque Stop Payment Charges', targetPage: 'charges-cheque-stop' },
  { effectiveDate: '2026-04-01', chargesCode: 'NACHRET', description: 'NACH / ECS / Cheque Return Charges', targetPage: 'charges-nach-return' },
  { effectiveDate: '2026-04-01', chargesCode: 'LNPROC', description: 'Loan Processing Charges', targetPage: 'charges-loan-processing' },
  { effectiveDate: '2026-04-01', chargesCode: 'SMSALT', description: 'SMS Alert Charges', targetPage: 'charges-sms-alert' },
  { effectiveDate: '2026-04-01', chargesCode: 'LCKRNT', description: 'Locker Rent Charges', targetPage: 'charges-locker-rent' },
  { effectiveDate: '2026-04-01', chargesCode: 'ATMCHG', description: 'ATM Charges', targetPage: 'charges-atm' },
]

const INITIAL_TAX_ROWS = [
  {
    effectiveDate: '2026-04-01',
    taxCode: 'GST18',
    taxDescription: 'Standard Banking GST 18%',
    gstPct: '18',
    cgstPct: '9',
    cgstAccountId: '21004501',
    sgstPct: '9',
    sgstAccountId: '21004502',
  },
  {
    effectiveDate: '2026-04-01',
    taxCode: 'GST00',
    taxDescription: 'Exempt Banking Services',
    gstPct: '0',
    cgstPct: '0',
    cgstAccountId: '21004503',
    sgstPct: '0',
    sgstAccountId: '21004504',
  },
]

const CHARGE_SCREEN_CONFIG = {
  'charges-cheque-book': {
    title: 'Cheque Book Issue Charges',
    layout: 'bottom-execution',
    defaultCode: 'CHQISS',
    defaultName: 'Cheque Book Issue Charges',
    columns: [
      { key: 'schemeCode', label: 'Scheme Code' },
      { key: 'schemeDescription', label: 'Scheme Description' },
      { key: 'freeLeaves', label: 'Free Leaves' },
      { key: 'chargesPerLeaf', label: 'Charges Per Leaf' },
      { key: 'minimumCharges', label: 'Minimum Charges' },
      { key: 'maximumCharges', label: 'Maximum Charges' },
      { key: 'taxCode', label: 'Tax Code' },
    ],
  },
  'charges-cheque-stop': {
    title: 'Cheque Stop Payment Charges',
    layout: 'bottom-execution',
    defaultCode: 'CHQSTP',
    defaultName: 'Cheque Stop Payment Charges',
    columns: [
      { key: 'schemeCode', label: 'Scheme Code' },
      { key: 'schemeDescription', label: 'Scheme Description' },
      { key: 'chargesPerLeaf', label: 'Charges Per Leaf' },
      { key: 'minimumCharges', label: 'Minimum Charges' },
      { key: 'maximumCharges', label: 'Maximum Charges' },
      { key: 'taxCode', label: 'Tax Code' },
    ],
  },
  'charges-nach-return': {
    title: 'NACH / ECS / Cheque Return Charges',
    layout: 'bottom-execution',
    defaultCode: 'NACHRET',
    defaultName: 'NACH / ECS / Cheque Return Charges',
    columns: [
      { key: 'schemeCode', label: 'Scheme Code' },
      { key: 'schemeDescription', label: 'Scheme Description' },
      { key: 'returnType', label: 'Return Type' },
      { key: 'reasonCode', label: 'Reason Code' },
      { key: 'reasonDescription', label: 'Reason Description' },
      { key: 'chargesPerLeaf', label: 'Charges per leaf' },
      { key: 'chargesPerValue', label: 'Charges per Value' },
      { key: 'taxCode', label: 'Tax Code' },
    ],
  },
  'charges-loan-processing': {
    title: 'Loan Processing Charges',
    layout: 'top-pl-only',
    defaultCode: 'LNPROC',
    defaultName: 'Loan Processing Charges',
    columns: [
      { key: 'schemeCode', label: 'Scheme Code' },
      { key: 'schemeDescription', label: 'Scheme Description' },
      { key: 'customerType', label: 'Customer Type' },
      { key: 'customerCategory', label: 'Customer Category' },
      { key: 'uptoAmount', label: 'Upto Amount' },
      { key: 'flatRate', label: 'Flat Rate' },
      { key: 'pctRate', label: '% Rate' },
      { key: 'minimumCharges', label: 'Minimum Charges' },
      { key: 'taxCode', label: 'Tax Code' },
    ],
  },
  'charges-sms-alert': {
    title: 'SMS Alert Charges',
    layout: 'top-execution',
    defaultCode: 'SMSALT',
    defaultName: 'SMS Alert Charges',
    columns: [
      { key: 'schemeCode', label: 'Scheme Code' },
      { key: 'schemeDescription', label: 'Scheme Description' },
      { key: 'flatRate', label: 'Flat Rate' },
      { key: 'frequency', label: 'Frequency' },
      { key: 'minimumCharges', label: 'Minimum Charges' },
      { key: 'taxCode', label: 'Tax Code' },
    ],
  },
  'charges-locker-rent': {
    title: 'Locker Rent Charges',
    layout: 'top-execution',
    defaultCode: 'LCKRNT',
    defaultName: 'Locker Rent Charges',
    columns: [
      { key: 'lockType', label: 'Lock Type' },
      { key: 'lockSize', label: 'Lock Size' },
      { key: 'lockerStatus', label: 'Locker Status' },
      { key: 'flatRate', label: 'Flat Rate' },
      { key: 'frequency', label: 'Frequency' },
      { key: 'taxCode', label: 'Tax Code' },
    ],
  },
  'charges-atm': {
    title: 'ATM Charges',
    layout: 'top-execution',
    defaultCode: 'CHGATM',
    defaultName: 'ATM Charges',
    columns: [
      { key: 'schemeCode', label: 'Scheme Code' },
      { key: 'schemeDescription', label: 'Scheme Description' },
      { key: 'freeFinancialTxns', label: 'Free Financial Txns' },
      { key: 'freeNonFinancialTxns', label: 'Free Non-Financial Txns' },
      { key: 'flatRate', label: 'Flat Rate' },
      { key: 'atmCardFees', label: 'ATM Card Fees' },
      { key: 'frequency', label: 'Frequency' },
      { key: 'taxCode', label: 'Tax Code' },
    ],
  },
}

function createBlankRow(columns) {
  return columns.reduce((acc, col) => ({ ...acc, [col.key]: '' }), {})
}

function createInitialScreenState(config) {
  return {
    chargesCode: config.defaultCode,
    effectiveDate: '2026-04-01',
    chargesName: config.defaultName,
    plAccountId: '',
    narration: '',
    allowTod: 'No',
    lastExecutionDate: '',
    nextExecutionDate: '',
    rows: [createBlankRow(config.columns), createBlankRow(config.columns)],
  }
}

export default function ChargesModule({
  page,
  pageTitle,
  onPageChange,
  onBack,
  searchValue,
  onSearchChange,
  onSearch,
  searchMessage,
}) {
  const [landingRows, setLandingRows] = useState(INITIAL_LANDING_ROWS)
  const [taxRows, setTaxRows] = useState(INITIAL_TAX_ROWS)
  const [taxForm, setTaxForm] = useState({
    taxCode: '',
    effectiveDate: '2026-04-01',
    taxName: '',
    gstPct: '',
    cgstPct: '',
    sgstPct: '',
    cgstAccountId: '',
    sgstAccountId: '',
  })
  const [screenData, setScreenData] = useState(() => {
    const initial = {}
    Object.entries(CHARGE_SCREEN_CONFIG).forEach(([key, cfg]) => {
      initial[key] = createInitialScreenState(cfg)
    })
    return initial
  })
  const [statusMessage, setStatusMessage] = useState('')

  const updateScreenField = (screenKey, field, value) => {
    setScreenData((prev) => ({
      ...prev,
      [screenKey]: {
        ...prev[screenKey],
        [field]: value,
      },
    }))
  }

  const updateTableCell = (screenKey, rowIndex, colKey, value) => {
    setScreenData((prev) => {
      const nextRows = prev[screenKey].rows.map((row, idx) =>
        idx === rowIndex ? { ...row, [colKey]: value } : row
      )
      return {
        ...prev,
        [screenKey]: {
          ...prev[screenKey],
          rows: nextRows,
        },
      }
    })
  }

  const handleAddChargeRow = (screenKey, columns) => {
    const currentRows = screenData[screenKey]?.rows || []
    const mandatoryKeys = columns.slice(0, 2).map((c) => c.key)
    if (!isLastRowComplete(currentRows, mandatoryKeys)) {
      setStatusMessage(ROW_VALIDATION_MESSAGE)
      return
    }
    setStatusMessage('')
    setScreenData((prev) => ({
      ...prev,
      [screenKey]: {
        ...prev[screenKey],
        rows: [...prev[screenKey].rows, createBlankRow(columns)],
      },
    }))
  }

  const handleAddLandingRow = () => {
    if (!isLastRowComplete(landingRows, ['effectiveDate', 'chargesCode', 'description'])) {
      setStatusMessage(ROW_VALIDATION_MESSAGE)
      return
    }
    setStatusMessage('')
    setLandingRows((prev) => [
      ...prev,
      { effectiveDate: '2026-04-01', chargesCode: '', description: '', targetPage: 'charges-cheque-book' },
    ])
  }

  const handleOpenTaxForm = (existingRow) => {
    setStatusMessage('')
    if (existingRow) {
      setTaxForm({
        taxCode: existingRow.taxCode,
        effectiveDate: existingRow.effectiveDate,
        taxName: existingRow.taxDescription,
        gstPct: existingRow.gstPct,
        cgstPct: existingRow.cgstPct,
        sgstPct: existingRow.sgstPct,
        cgstAccountId: existingRow.cgstAccountId,
        sgstAccountId: existingRow.sgstAccountId,
      })
    } else {
      setTaxForm({
        taxCode: '',
        effectiveDate: '2026-04-01',
        taxName: '',
        gstPct: '',
        cgstPct: '',
        sgstPct: '',
        cgstAccountId: '',
        sgstAccountId: '',
      })
    }
    onPageChange('charges-tax-form', 'Tax Code')
  }

  const handleSaveTaxForm = (goToList) => {
    if (taxForm.taxCode.trim()) {
      setTaxRows((prev) => {
        const idx = prev.findIndex((r) => r.taxCode === taxForm.taxCode.trim())
        const nextItem = {
          effectiveDate: taxForm.effectiveDate,
          taxCode: taxForm.taxCode.trim(),
          taxDescription: taxForm.taxName,
          gstPct: taxForm.gstPct,
          cgstPct: taxForm.cgstPct,
          cgstAccountId: taxForm.cgstAccountId,
          sgstPct: taxForm.sgstPct,
          sgstAccountId: taxForm.sgstAccountId,
        }
        if (idx >= 0) {
          return prev.map((r, i) => (i === idx ? nextItem : r))
        }
        return [...prev, nextItem]
      })
    }
    setStatusMessage('Tax Code saved.')
    if (goToList) {
      onPageChange('charges-tax-list', 'Tax Code')
    }
  }

  const config = CHARGE_SCREEN_CONFIG[page]
  const currentState = config ? screenData[page] : null

  if (page === 'charges-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader
          pageTitle="Charges Module"
          onNavigateHome={onBack}
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          onSearch={onSearch}
          searchMessage={searchMessage}
        />
        <section className="work-area module-landing">
          <h1>Charges Module</h1>
          <p>Select a submodule to open.</p>
          <div className="module-box-grid">
            <button
              className="module-box"
              type="button"
              onClick={() => onPageChange('charges-charge-landing', 'Charge')}
            >
              <strong>Charge</strong>
              <span>Charges List, Cheque, Return, Loan Processing, SMS, Locker &amp; ATM Charges</span>
            </button>
            <button
              className="module-box"
              type="button"
              onClick={() => onPageChange('charges-tax-landing', 'Tax')}
            >
              <strong>Tax</strong>
              <span>Tax Code &amp; Tax Code Setup</span>
            </button>
          </div>
        </section>
      </main>
    )
  }

  if (page === 'charges-charge-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader
          pageTitle="Charge"
          onNavigateHome={onBack}
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          onSearch={onSearch}
          searchMessage={searchMessage}
        />
        <section className="work-area module-landing">
          <h1>Charge</h1>
          <p>Select a Charge submodule to open.</p>
          <div className="module-box-grid">
            {CHARGE_SUBMODULES.map((item) => (
              <button
                className="module-box"
                key={item.id}
                type="button"
                onClick={() => {
                  setStatusMessage('')
                  onPageChange(item.id, item.label)
                }}
              >
                <strong>{item.label}</strong>
                <span>{item.desc}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    )
  }

  if (page === 'charges-tax-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader
          pageTitle="Tax"
          onNavigateHome={onBack}
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          onSearch={onSearch}
          searchMessage={searchMessage}
        />
        <section className="work-area module-landing">
          <h1>Tax</h1>
          <p>Select a Tax submodule to open.</p>
          <div className="module-box-grid">
            {TAX_SUBMODULES.map((item) => (
              <button
                className="module-box"
                key={item.id}
                type="button"
                onClick={() => {
                  setStatusMessage('')
                  onPageChange(item.id, item.label)
                }}
              >
                <strong>{item.label}</strong>
                <span>{item.desc}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    )
  }

  const singlePageTabLabel =
    [...CHARGE_SUBMODULES, ...TAX_SUBMODULES].find((item) => item.id === page)?.label || pageTitle

  return (
    <main className="cif-app product-page">
      <BankingHeader
        pageTitle={pageTitle}
        onNavigateHome={onBack}
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        onSearch={onSearch}
        searchMessage={searchMessage}
      />

      <section className="cif-frame">
        <div className="tab-bar product-tab-bar" role="tablist" aria-label={singlePageTabLabel}>
          <button
            type="button"
            role="tab"
            aria-selected="true"
            className="tab-btn active"
          >
            {singlePageTabLabel}
          </button>
        </div>

        <div className="work-area product-work-area charges-work-area">
          {page === 'charges-list' && (
            <div className="charges-body">
              <div className="charges-add-row">
                <button type="button" className="charges-add-btn" onClick={handleAddLandingRow}>
                  Add New
                </button>
              </div>
              <div className="charges-table-wrap">
                <table className="charges-table">
                  <thead>
                    <tr>
                      <th>Effective Date</th>
                      <th>Charges Code</th>
                      <th>Charges Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {landingRows.map((row, index) => (
                      <tr
                        key={`${row.chargesCode}-${index}`}
                        className="charges-clickable-row"
                        onClick={() =>
                          row.targetPage &&
                          onPageChange(row.targetPage, row.description || 'Charges Module')
                        }
                      >
                        <td>{row.effectiveDate}</td>
                        <td>{row.chargesCode}</td>
                        <td>{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {page === 'charges-tax-list' && (
            <div className="charges-body">
              <div className="charges-add-row">
                <button type="button" className="charges-add-btn" onClick={() => handleOpenTaxForm(null)}>
                  Add New
                </button>
              </div>
              <div className="charges-table-wrap">
                <table className="charges-table">
                  <thead>
                    <tr>
                      <th>Effective Date</th>
                      <th>Tax Code</th>
                      <th>Tax Description</th>
                      <th>GST %</th>
                      <th>CGST%</th>
                      <th>CGST Account ID</th>
                      <th>SGST%</th>
                      <th>SGST Account ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {taxRows.map((row, index) => (
                      <tr
                        key={`${row.taxCode}-${index}`}
                        className="charges-clickable-row"
                        onClick={() => handleOpenTaxForm(row)}
                      >
                        <td>{row.effectiveDate}</td>
                        <td>{row.taxCode}</td>
                        <td>{row.taxDescription}</td>
                        <td>{row.gstPct}</td>
                        <td>{row.cgstPct}</td>
                        <td>{row.cgstAccountId}</td>
                        <td>{row.sgstPct}</td>
                        <td>{row.sgstAccountId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {page === 'charges-tax-form' && (
            <div className="charges-body">
              <div className="charges-tax-form">
                <div className="charges-tax-top-row">
                  <div className="charges-field-row">
                    <label htmlFor="tax-code">Tax Code</label>
                    <input
                      id="tax-code"
                      className="charges-input-sm"
                      value={taxForm.taxCode}
                      onChange={(e) => setTaxForm({ ...taxForm, taxCode: e.target.value })}
                    />
                  </div>
                  <div className="charges-field-row">
                    <label htmlFor="tax-effective-date">Effective Date</label>
                    <input
                      id="tax-effective-date"
                      className="charges-input-sm"
                      value={taxForm.effectiveDate}
                      onChange={(e) => setTaxForm({ ...taxForm, effectiveDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="charges-field-row">
                  <label htmlFor="tax-name">Tax Name</label>
                  <input
                    id="tax-name"
                    className="charges-input-lg"
                    value={taxForm.taxName}
                    onChange={(e) => setTaxForm({ ...taxForm, taxName: e.target.value })}
                  />
                </div>

                <div className="charges-field-row">
                  <label htmlFor="tax-gst">GST %</label>
                  <input
                    id="tax-gst"
                    className="charges-input-sm"
                    value={taxForm.gstPct}
                    onChange={(e) => setTaxForm({ ...taxForm, gstPct: e.target.value })}
                  />
                </div>

                <div className="charges-field-row">
                  <label htmlFor="tax-cgst">CGST%</label>
                  <input
                    id="tax-cgst"
                    className="charges-input-sm"
                    value={taxForm.cgstPct}
                    onChange={(e) => setTaxForm({ ...taxForm, cgstPct: e.target.value })}
                  />
                </div>

                <div className="charges-field-row">
                  <label htmlFor="tax-sgst">SGST %</label>
                  <input
                    id="tax-sgst"
                    className="charges-input-sm"
                    value={taxForm.sgstPct}
                    onChange={(e) => setTaxForm({ ...taxForm, sgstPct: e.target.value })}
                  />
                </div>

                <div className="charges-field-row">
                  <label htmlFor="tax-cgst-acc">CGST Account ID</label>
                  <input
                    id="tax-cgst-acc"
                    className="charges-input-sm"
                    value={taxForm.cgstAccountId}
                    onChange={(e) => setTaxForm({ ...taxForm, cgstAccountId: e.target.value })}
                  />
                </div>

                <div className="charges-field-row">
                  <label htmlFor="tax-sgst-acc">SGST Account ID</label>
                  <input
                    id="tax-sgst-acc"
                    className="charges-input-sm"
                    value={taxForm.sgstAccountId}
                    onChange={(e) => setTaxForm({ ...taxForm, sgstAccountId: e.target.value })}
                  />
                </div>
              </div>

              <div className="charges-ok-row">
                <button type="button" className="charges-btn" onClick={() => handleSaveTaxForm(false)}>
                  OK
                </button>
                {statusMessage && <span className="charges-status-msg">{statusMessage}</span>}
              </div>
            </div>
          )}

          {config && currentState && (
            <div className="charges-body">
              <div className="charges-field-grid">
                <div className="charges-field-row">
                  <label htmlFor={`${page}-code`}>Charges Code</label>
                  <input
                    id={`${page}-code`}
                    className="charges-input-sm"
                    value={currentState.chargesCode}
                    onChange={(e) => updateScreenField(page, 'chargesCode', e.target.value)}
                  />
                </div>
                <div className="charges-field-row">
                  <label htmlFor={`${page}-effective-date`}>Effective Date</label>
                  <input
                    id={`${page}-effective-date`}
                    className="charges-input-sm"
                    value={currentState.effectiveDate}
                    onChange={(e) => updateScreenField(page, 'effectiveDate', e.target.value)}
                  />
                </div>

                <div className="charges-field-row" style={{ gridColumn: '1 / span 2' }}>
                  <label htmlFor={`${page}-name`}>Charges Name</label>
                  <input
                    id={`${page}-name`}
                    className="charges-input-lg"
                    value={currentState.chargesName}
                    onChange={(e) => updateScreenField(page, 'chargesName', e.target.value)}
                  />
                </div>

                {(config.layout === 'top-pl-only' || config.layout === 'top-execution') && (
                  <>
                    <div className="charges-field-row">
                      <label htmlFor={`${page}-pl`}>PL Account ID</label>
                      <input
                        id={`${page}-pl`}
                        className="charges-input-sm"
                        value={currentState.plAccountId}
                        onChange={(e) => updateScreenField(page, 'plAccountId', e.target.value)}
                      />
                    </div>
                    {config.layout === 'top-execution' ? (
                      <div className="charges-field-row">
                        <label htmlFor={`${page}-narration`}>Narration</label>
                        <input
                          id={`${page}-narration`}
                          className="charges-input-sm"
                          value={currentState.narration}
                          onChange={(e) => updateScreenField(page, 'narration', e.target.value)}
                        />
                      </div>
                    ) : (
                      <div />
                    )}
                  </>
                )}

                {config.layout === 'top-execution' && (
                  <>
                    <div className="charges-field-row">
                      <label htmlFor={`${page}-last-exec`}>Last Execution Date</label>
                      <input
                        id={`${page}-last-exec`}
                        className="charges-input-sm"
                        value={currentState.lastExecutionDate}
                        onChange={(e) => updateScreenField(page, 'lastExecutionDate', e.target.value)}
                      />
                    </div>
                    <div className="charges-field-row">
                      <label htmlFor={`${page}-next-exec`}>Next Execution Date</label>
                      <input
                        id={`${page}-next-exec`}
                        className="charges-input-sm"
                        value={currentState.nextExecutionDate}
                        onChange={(e) => updateScreenField(page, 'nextExecutionDate', e.target.value)}
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="charges-add-row">
                <button
                  type="button"
                  className="charges-add-btn"
                  onClick={() => handleAddChargeRow(page, config.columns)}
                >
                  Add New
                </button>
              </div>

              <div className="charges-table-wrap">
                <table className="charges-table">
                  <thead>
                    <tr>
                      {config.columns.map((col) => (
                        <th key={col.key}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentState.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {config.columns.map((col) => (
                          <td key={col.key}>
                            <input
                              aria-label={`${col.label} row ${rowIndex + 1}`}
                              value={row[col.key] || ''}
                              onChange={(e) => updateTableCell(page, rowIndex, col.key, e.target.value)}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {config.layout === 'bottom-execution' && (
                <div className="charges-bottom-section">
                  <div className="charges-field-grid">
                    <div className="charges-field-row">
                      <label htmlFor={`${page}-pl-bottom`}>PL Account ID</label>
                      <input
                        id={`${page}-pl-bottom`}
                        className="charges-input-sm"
                        value={currentState.plAccountId}
                        onChange={(e) => updateScreenField(page, 'plAccountId', e.target.value)}
                      />
                    </div>
                    <div className="charges-field-row">
                      <label htmlFor={`${page}-allow-tod`}>Allow TOD</label>
                      <input
                        id={`${page}-allow-tod`}
                        className="charges-input-sm"
                        value={currentState.allowTod}
                        onChange={(e) => updateScreenField(page, 'allowTod', e.target.value)}
                      />
                      <select
                        aria-label="Allow TOD Yes or No"
                        className="charges-input-yesno"
                        value={currentState.allowTod}
                        onChange={(e) => updateScreenField(page, 'allowTod', e.target.value)}
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>

                    <div className="charges-field-row">
                      <label htmlFor={`${page}-last-exec-bottom`}>Last Execution Date</label>
                      <input
                        id={`${page}-last-exec-bottom`}
                        className="charges-input-sm"
                        value={currentState.lastExecutionDate}
                        onChange={(e) => updateScreenField(page, 'lastExecutionDate', e.target.value)}
                      />
                    </div>
                    <div className="charges-field-row">
                      <label htmlFor={`${page}-next-exec-bottom`}>Next Execution Date</label>
                      <input
                        id={`${page}-next-exec-bottom`}
                        className="charges-input-sm"
                        value={currentState.nextExecutionDate}
                        onChange={(e) => updateScreenField(page, 'nextExecutionDate', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="charges-ok-row">
                <button
                  type="button"
                  className="charges-btn"
                  onClick={() => setStatusMessage(`${config.title} validated.`)}
                >
                  OK
                </button>
                {statusMessage && <span className="charges-status-msg">{statusMessage}</span>}
              </div>
            </div>
          )}

          {(config || page === 'charges-tax-form') && (
            <div className="form-footer">
              <button
                type="button"
                className="charges-btn charges-btn-primary"
                onClick={() => {
                  if (page === 'charges-tax-form') {
                    handleSaveTaxForm(true)
                  } else if (config) {
                    setStatusMessage(`${config.title} submitted successfully.`)
                  }
                }}
              >
                Submit
              </button>
              <button
                type="button"
                className="charges-btn"
                onClick={() => {
                  setStatusMessage('')
                  if (page === 'charges-tax-form') {
                    onPageChange('charges-tax-list', 'Tax Code')
                  } else {
                    onPageChange('charges-charge-landing', 'Charge')
                  }
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
