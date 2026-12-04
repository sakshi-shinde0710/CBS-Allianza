import { useState } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'
import { loanSubmodules } from './customerNavigation.js'
import { isLastRowComplete, ROW_VALIDATION_MESSAGE } from './rowValidation.js'
import './ProductModule.css'
import './LoanModule.css'

const SUBMODULE_TABS = {
  'loan-account-creation': [
    'Account Info',
    'Related Party',
    'Nomination',
    'Limit',
    'Repayment',
    'Basic Details',
    'Security Details',
    'Guarantor Details',
    'Insurance Details',
    'Mandate Management',
    'Disbursement Details',
    'NPA Details',
  ],
  'loan-gold-maintenance': [
    'Account Info',
    'Nomination',
    'Security Details',
    'Limit',
    'Basic Details',
    'Charges & Fees',
    'Disbursement Details',
  ],
  'loan-deposit-creation': [
    'Account Info',
    'Nomination',
    'Security Details',
    'Limit',
    'Repayment',
    'Basic Details',
    'Disbursement Details',
  ],
}

const SUBMODULE_TITLES = {
  'loan-account-creation': 'Account Creation',
  'loan-gold-maintenance': 'Gold Loan Maintenance',
  'loan-deposit-creation': 'Deposit Loan Account Creation',
}

const makeRows = (count, template) =>
  Array.from({ length: count }, (_, idx) => ({ id: idx + 1, ...template }))

export default function LoanModule({
  page,
  pageTitle,
  onPageChange,
  onBack,
  searchValue,
  searchMessage,
  onSearchChange,
  onSearch,
  onNavigateHome,
}) {
  const [prevPage, setPrevPage] = useState(page)
  const [activeTab, setActiveTab] = useState(0)
  const [values, setValues] = useState({})
  const [statusMessage, setStatusMessage] = useState('')
  const [showRepayForm, setShowRepayForm] = useState(true)

  const [relatedRows, setRelatedRows] = useState(() =>
    makeRows(5, { nameType: '', customerNo: '', firstName: '', middleName: '', lastName: '' })
  )
  const [nomineeRows, setNomineeRows] = useState(() =>
    makeRows(4, { fullName: '', relation: '', dob: '', guardian: '', place: '', documents: '', mobile: '', sharePct: '' })
  )
  const [repayRows, setRepayRows] = useState(() =>
    makeRows(2, { loanAmount: '', startDate: '', roi: '', frequency: '', instalments: '', instalmentAmt: '' })
  )
  const [repayDraft, setRepayDraft] = useState({
    loanAmount: '',
    startDate: '',
    instalments: '',
    frequency: 'Monthly',
    tenure: '',
    roi: '',
    instalmentAmt: '',
  })
  const [securityRows, setSecurityRows] = useState(() =>
    makeRows(2, {
      type: '', description: '', secValue: '', valuerCode: '', valuerName: '', valuationAmt: '', margin: '', status: '',
      itemId: '', ornamentDesc: '', grossWt: '', netWt: '', appraisalDate: '', purity: '', rate: '', amountRs: '', limitRs: '',
      accountNo: '', depositDate: '', depositAmt: '', intRate: '', maturityVal: '', maturityDate: '', sanctionedAmt: '',
    })
  )
  const [guarantorRows, setGuarantorRows] = useState(() =>
    makeRows(2, { customerNo: '', name: '', relation: '', occupation: '', income: '', expenditure: '', networth: '', pct: '', status: '' })
  )
  const [insuranceRows, setInsuranceRows] = useState(() =>
    makeRows(2, { secType: '', secAmount: '', insType: '', company: '', premium: '', sumAssured: '', issueDate: '', expiryDate: '', status: '' })
  )
  const [internalDisbRows, setInternalDisbRows] = useState(() =>
    makeRows(2, { branch: '', accountNo: '', accountType: '', accountName: '', accountStatus: '', amount: '', status: '' })
  )
  const [otherDisbRows, setOtherDisbRows] = useState(() =>
    makeRows(2, { accountNo: '', ifsc: '', accountName: '', bankName: '', branch: '', mobile: '', amount: '', status: '' })
  )

  if (page !== prevPage) {
    setPrevPage(page)
    setActiveTab(0)
    setStatusMessage('')
  }

  const headerProps = {
    searchValue,
    searchMessage,
    onSearchChange,
    onSearch,
    onNavigateHome: onBack || onNavigateHome,
  }

  const setVal = (key, val) => setValues((prev) => ({ ...prev, [key]: val }))
  const getVal = (key, fallback = '') => values[key] ?? fallback

  const showStatus = (msg) => {
    setStatusMessage(msg)
    setTimeout(() => setStatusMessage(''), 3000)
  }

  const updateRow = (setter, id, field, val) => {
    setter((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)))
  }

  const addRow = (setter, template, mandatoryKeys) => {
    setter((prev) => {
      if (!isLastRowComplete(prev, mandatoryKeys)) {
        showStatus(ROW_VALIDATION_MESSAGE)
        return prev
      }
      return [...prev, { id: (prev[prev.length - 1]?.id || 0) + 1, ...template }]
    })
  }

  const removeLastRow = (setter) => {
    setter((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev))
  }

  // Loan Module Landing Page (3 submodule boxes)
  if (page === 'loan-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle="Loan Module" {...headerProps} />
        <section className="work-area module-landing">
          <h1>Loan Module</h1>
          <p>Select a submodule to open.</p>
          <div className="module-box-grid">
            {loanSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.page}
                type="button"
                onClick={() => onPageChange(item.page, item.name)}
              >
                <strong>{item.name}</strong>
              </button>
            ))}
          </div>
        </section>
      </main>
    )
  }

  const tabs = SUBMODULE_TABS[page] || SUBMODULE_TABS['loan-account-creation']
  const currentTabName = tabs[activeTab] || tabs[0]
  const moduleHeading = pageTitle || SUBMODULE_TITLES[page] || 'Loan Module'
  const isGold = page === 'loan-gold-maintenance'
  const isDepositLoan = page === 'loan-deposit-creation'

  const renderBranchAndEffectiveContext = (leftControls) => (
    <div className="loan-form-rows loan-context-box">
      {leftControls.map((row, idx) => (
        <div className="loan-row" key={`ctx-${idx}`}>
          <div className={row.leftSpan2 ? 'loan-span-2' : ''}>
            {row.left}
          </div>
          {!row.leftSpan2 && <div>{row.mid || null}</div>}
          <div>{row.right}</div>
        </div>
      ))}
    </div>
  )

  const renderBranchField = (id = 'ln-branch') => (
    <div className="product-field">
      <label htmlFor={id}>Branch</label>
      <select id={id} value={getVal('branch', '001')} onChange={(e) => setVal('branch', e.target.value)}>
        <option value="001">001 - Head Office</option>
        <option value="002">002 - City Branch</option>
      </select>
    </div>
  )

  const renderEffectiveDateField = (id = 'ln-effdate') => (
    <div className="product-field">
      <label htmlFor={id}>Effective Date</label>
      <input id={id} type="date" value={getVal('effectiveDate')} onChange={(e) => setVal('effectiveDate', e.target.value)} />
    </div>
  )

  const renderAccountInfo = () => (
    <div className="loan-form-rows">
      <div className="loan-row">
        <div className="product-field">
          <label htmlFor="ln-custno">Customer No</label>
          <input id="ln-custno" type="text" className="loan-w-custno" value={getVal('customerNo')} onChange={(e) => setVal('customerNo', e.target.value)} />
        </div>
        <div></div>
        {renderBranchField('ln-ai-branch')}
      </div>

      <div className="loan-row">
        <div className="product-field">
          <label htmlFor="ln-accno">Account No</label>
          <input id="ln-accno" type="text" value={getVal('accountNo')} onChange={(e) => setVal('accountNo', e.target.value)} />
        </div>
        <div></div>
        <div className="product-field">
          <label htmlFor="ln-opendate">A/c Opening Date</label>
          <input id="ln-opendate" type="date" value={getVal('openingDate')} onChange={(e) => setVal('openingDate', e.target.value)} />
        </div>
      </div>

      <div className="loan-row-2">
        <div className="product-field">
          <label htmlFor="ln-prodcode">Product Code</label>
          <div className="multi-input-row">
            <input id="ln-prodcode" type="text" className="loan-code-sm" placeholder="Code" value={getVal('productCode')} onChange={(e) => setVal('productCode', e.target.value)} />
            <input type="text" className="loan-desc-lg" placeholder="Product Name" value={getVal('productDesc')} onChange={(e) => setVal('productDesc', e.target.value)} />
          </div>
        </div>
        <div className="product-field">
          <label htmlFor="ln-schemecode">Scheme Code</label>
          <div className="multi-input-row">
            <input id="ln-schemecode" type="text" className="loan-code-sm" placeholder="Code" value={getVal('schemeCode')} onChange={(e) => setVal('schemeCode', e.target.value)} />
            <input type="text" className="loan-desc-md" placeholder="Scheme Name" value={getVal('schemeDesc')} onChange={(e) => setVal('schemeDesc', e.target.value)} />
          </div>
        </div>
      </div>

      <div className="loan-row">
        <div className="product-field loan-span-2">
          <label htmlFor="ln-acname-prefix">A/c Name</label>
          <div className="multi-input-row">
            <select id="ln-acname-prefix" className="loan-prefix" value={getVal('acPrefix', 'Mr.')} onChange={(e) => setVal('acPrefix', e.target.value)}>
              <option>Mr.</option>
              <option>Ms.</option>
              <option>Mrs.</option>
              <option>M/s</option>
            </select>
            <input type="text" className="loan-name-part" placeholder="First Name" value={getVal('acFirstName')} onChange={(e) => setVal('acFirstName', e.target.value)} />
            <input type="text" className="loan-name-part" placeholder="Middle Name" value={getVal('acMiddleName')} onChange={(e) => setVal('acMiddleName', e.target.value)} />
            <input type="text" className="loan-name-part" placeholder="Last Name" value={getVal('acLastName')} onChange={(e) => setVal('acLastName', e.target.value)} />
          </div>
        </div>
        <div></div>
      </div>

      <div className="loan-row">
        <div className="product-field loan-span-2">
          <label htmlFor="ln-alias-prefix">Alias Name</label>
          <div className="multi-input-row">
            <select id="ln-alias-prefix" className="loan-prefix" value={getVal('aliasPrefix', 'Mr.')} onChange={(e) => setVal('aliasPrefix', e.target.value)}>
              <option>Mr.</option>
              <option>Ms.</option>
              <option>Mrs.</option>
              <option>M/s</option>
            </select>
            <input type="text" className="loan-alias-input" placeholder="Alias Name" value={getVal('aliasName')} onChange={(e) => setVal('aliasName', e.target.value)} />
          </div>
        </div>
        <div className="product-field">
          <label htmlFor="ln-acctype">Account Type</label>
          <select id="ln-acctype" value={getVal('accountType')} onChange={(e) => setVal('accountType', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Term Loan</option>
            <option>Gold Loan</option>
            <option>Deposit Loan</option>
            <option>Cash Credit</option>
          </select>
        </div>
      </div>

      <div className="loan-row">
        <div className="product-field">
          <label htmlFor="ln-custtype">Customer Type</label>
          <select id="ln-custtype" value={getVal('customerType')} onChange={(e) => setVal('customerType', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Individual</option>
            <option>Corporate</option>
            <option>Staff</option>
          </select>
        </div>
        <div className="product-field">
          <label htmlFor="ln-mode">Mode of Operation</label>
          <select id="ln-mode" value={getVal('modeOfOp')} onChange={(e) => setVal('modeOfOp', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Single</option>
            <option>Jointly</option>
            <option>Either or Survivor</option>
          </select>
        </div>
        <div className="product-field">
          <label htmlFor="ln-accstatus">Account Status</label>
          <select id="ln-accstatus" value={getVal('accountStatus')} onChange={(e) => setVal('accountStatus', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Active</option>
            <option>Dormant</option>
            <option>Closed</option>
          </select>
        </div>
      </div>

      <div className="loan-row">
        <div className="product-field">
          <label htmlFor="ln-freezetype">Freeze Type</label>
          <select id="ln-freezetype" value={getVal('freezeType')} onChange={(e) => setVal('freezeType', e.target.value)}>
            <option value="">-- Select --</option>
            <option>None</option>
            <option>Debit Freeze</option>
            <option>Credit Freeze</option>
            <option>Total Freeze</option>
          </select>
        </div>
        <div className="product-field">
          <label htmlFor="ln-freezereason">Freeze Reason</label>
          <input id="ln-freezereason" type="text" className="loan-w-freeze" value={getVal('freezeReason')} onChange={(e) => setVal('freezeReason', e.target.value)} />
        </div>
        <div className="product-field">
          <label htmlFor="ln-pan">PAN No</label>
          <input id="ln-pan" type="text" maxLength={10} value={getVal('panNo')} onChange={(e) => setVal('panNo', e.target.value.toUpperCase())} />
        </div>
      </div>

      <div className="loan-row">
        <div className="product-field">
          <label htmlFor="ln-collectchg">Collect Charges</label>
          <select id="ln-collectchg" value={getVal('collectCharges')} onChange={(e) => setVal('collectCharges', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div></div>
        <div className="product-field">
          <label htmlFor="ln-stmtfreq">Statement frequency</label>
          <select id="ln-stmtfreq" value={getVal('stmtFreq')} onChange={(e) => setVal('stmtFreq', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Monthly</option>
            <option>Quarterly</option>
            <option>Half Yearly</option>
            <option>Yearly</option>
          </select>
        </div>
      </div>

      <div className="loan-row">
        <div className="product-field">
          <label htmlFor="ln-allowsweep">Allow Sweep</label>
          <select id="ln-allowsweep" value={getVal('allowSweep')} onChange={(e) => setVal('allowSweep', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
        <div></div>
        <div className="product-field">
          <label htmlFor="ln-nextprint">Next Printing Date</label>
          <input id="ln-nextprint" type="date" value={getVal('nextPrintDate')} onChange={(e) => setVal('nextPrintDate', e.target.value)} />
        </div>
      </div>

      <div className="loan-row">
        <div className="product-field">
          <label htmlFor="ln-baseccy">Base CCY</label>
          <select id="ln-baseccy" value={getVal('baseCcy', 'INR')} onChange={(e) => setVal('baseCcy', e.target.value)}>
            <option value="INR">INR</option>
            <option value="USD">USD</option>
          </select>
        </div>
        <div></div>
        <div className="product-field">
          <label htmlFor="ln-lasttxndate">Last Transaction Date</label>
          <input id="ln-lasttxndate" type="date" value={getVal('lastTxnDate')} onChange={(e) => setVal('lastTxnDate', e.target.value)} />
        </div>
      </div>

      <div className="loan-row">
        <div className="product-field loan-span-2">
          <label htmlFor="ln-rm-code">Relationship Manager</label>
          <div className="multi-input-row">
            <input id="ln-rm-code" type="text" className="loan-rm-code" placeholder="Code" value={getVal('rmCode')} onChange={(e) => setVal('rmCode', e.target.value)} />
            <input type="text" className="loan-rm-name" placeholder="Relationship Manager Name" value={getVal('rmName')} onChange={(e) => setVal('rmName', e.target.value)} />
          </div>
        </div>
        <div></div>
      </div>
    </div>
  )

  const renderRelatedParty = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-rp-cust">Customer No</label>
              <input id="ln-rp-cust" type="text" className="loan-w-custno" value={getVal('customerNo')} onChange={(e) => setVal('customerNo', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-rp-branch'),
        },
        {
          leftSpan2: true,
          left: (
            <div className="product-field">
              <label htmlFor="ln-rp-name">Name</label>
              <input id="ln-rp-name" type="text" className="loan-w-name-lg" value={getVal('customerName')} onChange={(e) => setVal('customerName', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-rp-eff'),
        },
      ])}
      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th style={{ width: '50px' }}>Sr.</th>
              <th>Name Type</th>
              <th>Customer No</th>
              <th>First Name</th>
              <th>Middle Name</th>
              <th>Last Name</th>
            </tr>
          </thead>
          <tbody>
            {relatedRows.map((row, i) => (
              <tr key={row.id}>
                <td>{i + 1}</td>
                <td><input type="text" value={row.nameType} onChange={(e) => updateRow(setRelatedRows, row.id, 'nameType', e.target.value)} /></td>
                <td><input type="text" value={row.customerNo} onChange={(e) => updateRow(setRelatedRows, row.id, 'customerNo', e.target.value)} /></td>
                <td><input type="text" value={row.firstName} onChange={(e) => updateRow(setRelatedRows, row.id, 'firstName', e.target.value)} /></td>
                <td><input type="text" value={row.middleName} onChange={(e) => updateRow(setRelatedRows, row.id, 'middleName', e.target.value)} /></td>
                <td><input type="text" value={row.lastName} onChange={(e) => updateRow(setRelatedRows, row.id, 'lastName', e.target.value)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )

  const renderNomination = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-nom-cust">Customer No</label>
              <input id="ln-nom-cust" type="text" className="loan-w-custno" value={getVal('customerNo')} onChange={(e) => setVal('customerNo', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-nom-branch'),
        },
        {
          leftSpan2: true,
          left: (
            <div className="product-field">
              <label htmlFor="ln-nom-name">Name</label>
              <input id="ln-nom-name" type="text" className="loan-w-name-lg" value={getVal('customerName')} onChange={(e) => setVal('customerName', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-nom-eff'),
        },
      ])}
      <div className="loan-toolbar">
        <button type="button" className="product-btn-sm" onClick={() => addRow(setNomineeRows, { fullName: '', relation: '', dob: '', guardian: '', place: '', documents: '', mobile: '', sharePct: '' })}>
          Add Nominee Details
        </button>
        <button type="button" className="product-btn-sm" onClick={() => removeLastRow(setNomineeRows)}>
          Remove Nominee Details
        </button>
      </div>
      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th style={{ width: '40px' }}>Sr</th>
              <th>Full Name</th>
              <th>Relation</th>
              <th>Date of Birth</th>
              <th>Name of the Guardian (in case if Nominee is minor)</th>
              <th>Place</th>
              <th>Documents</th>
              <th>Upload</th>
              <th>Mobile</th>
              <th>% of Share</th>
            </tr>
          </thead>
          <tbody>
            {nomineeRows.map((row, i) => (
              <tr key={row.id}>
                <td>{i + 1}</td>
                <td><input type="text" value={row.fullName} onChange={(e) => updateRow(setNomineeRows, row.id, 'fullName', e.target.value)} /></td>
                <td><input type="text" value={row.relation} onChange={(e) => updateRow(setNomineeRows, row.id, 'relation', e.target.value)} /></td>
                <td><input type="date" value={row.dob} onChange={(e) => updateRow(setNomineeRows, row.id, 'dob', e.target.value)} /></td>
                <td><input type="text" value={row.guardian} onChange={(e) => updateRow(setNomineeRows, row.id, 'guardian', e.target.value)} /></td>
                <td><input type="text" value={row.place} onChange={(e) => updateRow(setNomineeRows, row.id, 'place', e.target.value)} /></td>
                <td><input type="text" value={row.documents} onChange={(e) => updateRow(setNomineeRows, row.id, 'documents', e.target.value)} /></td>
                <td><input type="file" style={{ fontSize: '10px', height: '24px' }} /></td>
                <td><input type="text" value={row.mobile} onChange={(e) => updateRow(setNomineeRows, row.id, 'mobile', e.target.value)} /></td>
                <td><input type="number" value={row.sharePct} onChange={(e) => updateRow(setNomineeRows, row.id, 'sharePct', e.target.value)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )

  const renderLimit = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          leftSpan2: true,
          left: (
            <div className="product-field">
              <label htmlFor="ln-lim-name">Name</label>
              <input id="ln-lim-name" type="text" className="loan-w-name-md" value={getVal('customerName')} onChange={(e) => setVal('customerName', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-lim-branch'),
        },
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-lim-sanc">Sanctioned Limit</label>
              <input id="ln-lim-sanc" type="number" value={getVal('sanctionedLimit')} onChange={(e) => setVal('sanctionedLimit', e.target.value)} />
            </div>
          ),
          mid: (
            <div className="product-field">
              <label htmlFor="ln-lim-cibil">CIBL Score</label>
              <input id="ln-lim-cibil" type="text" className="loan-w-cibil" value={getVal('cibilScore')} onChange={(e) => setVal('cibilScore', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-lim-eff'),
        },
      ])}

      <div className="loan-form-rows">
        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-lim-date">Sanctioned Date</label>
            <input id="ln-lim-date" type="date" value={getVal('sanctionedDate')} onChange={(e) => setVal('sanctionedDate', e.target.value)} />
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-lim-auth">Sanctioning Authority</label>
            <input id="ln-lim-auth" type="text" value={getVal('sanctioningAuthority')} onChange={(e) => setVal('sanctioningAuthority', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-lim-roi">Interest Rate %</label>
            <input id="ln-lim-roi" type="number" step="0.01" value={getVal('interestRate')} onChange={(e) => setVal('interestRate', e.target.value)} />
          </div>
          <div className="product-field">
            <label htmlFor="ln-lim-offset">Offset Rate %</label>
            <input id="ln-lim-offset" type="number" step="0.01" className="loan-w-offset" value={getVal('offsetRate')} onChange={(e) => setVal('offsetRate', e.target.value)} />
          </div>
          <div className="product-field">
            <label htmlFor="ln-lim-totroi">Total Interest Rate %</label>
            <input id="ln-lim-totroi" type="number" step="0.01" value={getVal('totalInterestRate')} onChange={(e) => setVal('totalInterestRate', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-lim-emifixed">EMI Date Fixed</label>
            <div className="loan-inline-suffix">
              <select id="ln-lim-emifixed" value={getVal('emiDateFixed')} onChange={(e) => setVal('emiDateFixed', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes/No</span>
            </div>
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-lim-bullet">Bullet Payment</label>
            <div className="loan-inline-suffix">
              <select id="ln-lim-bullet" value={getVal('bulletPayment')} onChange={(e) => setVal('bulletPayment', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes/No</span>
            </div>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-lim-emiyn">EMI [Y/N]</label>
            <div className="loan-inline-suffix">
              <select id="ln-lim-emiyn" value={getVal('emiYn')} onChange={(e) => setVal('emiYn', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes/No</span>
            </div>
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-lim-instamt">Instalment Amount</label>
            <input id="ln-lim-instamt" type="number" value={getVal('instalmentAmount')} onChange={(e) => setVal('instalmentAmount', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-lim-tenure">Tenure</label>
            <div className="loan-inline-suffix">
              <input id="ln-lim-tenure" type="number" value={getVal('tenure')} onChange={(e) => setVal('tenure', e.target.value)} />
              <span className="loan-suffix-text">mths</span>
            </div>
          </div>
          <div className="product-field">
            <label htmlFor="ln-lim-moryn">Moratorium [Y/N]</label>
            <select id="ln-lim-moryn" className="loan-w-mor-yn" value={getVal('moratoriumYn')} onChange={(e) => setVal('moratoriumYn', e.target.value)}>
              <option value="">--</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
          <div className="product-field">
            <label htmlFor="ln-lim-morper">Moratorium Period</label>
            <div className="loan-inline-suffix">
              <input id="ln-lim-morper" type="number" value={getVal('moratoriumPeriod')} onChange={(e) => setVal('moratoriumPeriod', e.target.value)} />
              <span className="loan-suffix-text">mths</span>
            </div>
          </div>
        </div>

        {!isGold && (
          <>
            <div className="loan-row">
              <div className="product-field">
                <label htmlFor="ln-lim-morfrom">Moratorium from</label>
                <div className="loan-inline-suffix">
                  <input id="ln-lim-morfrom" type="number" className="loan-w-mor-from" value={getVal('moratoriumFrom')} onChange={(e) => setVal('moratoriumFrom', e.target.value)} />
                  <span className="loan-suffix-text">month</span>
                </div>
              </div>
              <div></div>
              <div className="product-field">
                <label htmlFor="ln-lim-morto">Moratorium to</label>
                <div className="loan-inline-suffix">
                  <input id="ln-lim-morto" type="number" className="loan-w-mor-to" value={getVal('moratoriumTo')} onChange={(e) => setVal('moratoriumTo', e.target.value)} />
                  <span className="loan-suffix-text">month</span>
                </div>
              </div>
            </div>

            <div className="loan-row">
              <div className="product-field">
                <label htmlFor="ln-lim-morprin">Moratorium Principal</label>
                <div className="loan-inline-suffix">
                  <select id="ln-lim-morprin" value={getVal('moratoriumPrincipal')} onChange={(e) => setVal('moratoriumPrincipal', e.target.value)}>
                    <option value="">-- Select --</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                  <span className="loan-suffix-text">Yes/No</span>
                </div>
              </div>
              <div></div>
              <div className="product-field">
                <label htmlFor="ln-lim-morint">Moratorium Interest</label>
                <div className="loan-inline-suffix">
                  <select id="ln-lim-morint" value={getVal('moratoriumInterest')} onChange={(e) => setVal('moratoriumInterest', e.target.value)}>
                    <option value="">-- Select --</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                  <span className="loan-suffix-text">Yes/No</span>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-lim-start">Instalment Start Date</label>
            <input id="ln-lim-start" type="date" value={getVal('instalmentStartDate')} onChange={(e) => setVal('instalmentStartDate', e.target.value)} />
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-lim-exp">Expiry Date</label>
            <input id="ln-lim-exp" type="date" value={getVal('expiryDate')} onChange={(e) => setVal('expiryDate', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-lim-asset">Asset Classification</label>
            <select id="ln-lim-asset" value={getVal('assetClassification')} onChange={(e) => setVal('assetClassification', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Standard</option>
              <option>Sub-Standard</option>
              <option>Doubtful</option>
              <option>Loss</option>
            </select>
          </div>
          {isGold ? (
            <div className="product-field">
              <label htmlFor="ln-lim-cycle">Instalment Cycle</label>
              <select id="ln-lim-cycle" value={getVal('instalmentCycle', 'Monthly')} onChange={(e) => setVal('instalmentCycle', e.target.value)}>
                <option>Maturity</option>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Half Yearly</option>
              </select>
            </div>
          ) : <div></div>}
          <div className="product-field">
            <label htmlFor="ln-lim-resch">Rescheduled [Y/N]</label>
            <select id="ln-lim-resch" value={getVal('rescheduled')} onChange={(e) => setVal('rescheduled', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        </div>

        {isGold && (
          <div className="loan-gold-radio-bar">
            <div className="loan-radio-group">
              <strong>Customer Sourced:</strong>
              {['Walkin', 'Lead by staff', 'Referred by Customer'].map((opt) => (
                <label key={opt}>
                  <input type="radio" name="gold-sourced" checked={getVal('customerSourced', 'Walkin') === opt} onChange={() => setVal('customerSourced', opt)} />
                  {opt}
                </label>
              ))}
            </div>
            <div className="loan-radio-group">
              <strong>RePayment Type:</strong>
              {['EMI', 'Bullet', 'Partial', 'Interest Payment'].map((opt) => (
                <label key={opt}>
                  <input type="radio" name="gold-repaytype" checked={getVal('goldRepayType', 'EMI') === opt} onChange={() => setVal('goldRepayType', opt)} />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )

  const renderRepayment = () => (
    <>
      {renderBranchAndEffectiveContext([
        { left: <div></div>, right: renderBranchField('ln-rep-branch') },
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-rep-amt">Loan Amount</label>
              <input id="ln-rep-amt" type="number" value={getVal('loanAmount')} onChange={(e) => setVal('loanAmount', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-rep-eff'),
        },
      ])}

      <div className="loan-toolbar">
        <button type="button" className="product-btn-sm" onClick={() => setShowRepayForm(true)}>Add</button>
      </div>

      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th>Loan Amount</th>
              <th>Instalment Start Date</th>
              <th>Rate of Interest</th>
              <th>Instalment Frequency</th>
              <th>No. of Instalments</th>
              <th>Instalment Amount</th>
            </tr>
          </thead>
          <tbody>
            {repayRows.map((row) => (
              <tr key={row.id}>
                <td><input type="number" value={row.loanAmount} onChange={(e) => updateRow(setRepayRows, row.id, 'loanAmount', e.target.value)} /></td>
                <td><input type="date" value={row.startDate} onChange={(e) => updateRow(setRepayRows, row.id, 'startDate', e.target.value)} /></td>
                <td><input type="number" step="0.01" value={row.roi} onChange={(e) => updateRow(setRepayRows, row.id, 'roi', e.target.value)} /></td>
                <td><input type="text" value={row.frequency} onChange={(e) => updateRow(setRepayRows, row.id, 'frequency', e.target.value)} /></td>
                <td><input type="number" value={row.instalments} onChange={(e) => updateRow(setRepayRows, row.id, 'instalments', e.target.value)} /></td>
                <td><input type="number" value={row.instalmentAmt} onChange={(e) => updateRow(setRepayRows, row.id, 'instalmentAmt', e.target.value)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showRepayForm && (
        <div className="loan-repay-modal">
          <div className="loan-form-rows">
            <div className="product-field">
              <label htmlFor="rep-d-amt">Loan Amount</label>
              <input id="rep-d-amt" type="number" value={repayDraft.loanAmount} onChange={(e) => setRepayDraft((p) => ({ ...p, loanAmount: e.target.value }))} />
            </div>
            <div className="product-field">
              <label htmlFor="rep-d-start">Instalment Start Date</label>
              <input id="rep-d-start" type="date" value={repayDraft.startDate} onChange={(e) => setRepayDraft((p) => ({ ...p, startDate: e.target.value }))} />
            </div>
            <div className="product-field">
              <label htmlFor="rep-d-cnt">No. of Instalment</label>
              <input id="rep-d-cnt" type="number" value={repayDraft.instalments} onChange={(e) => setRepayDraft((p) => ({ ...p, instalments: e.target.value }))} />
            </div>
            <div className="product-field">
              <label htmlFor="rep-d-freq">Instalment Frequency</label>
              <select id="rep-d-freq" value={repayDraft.frequency} onChange={(e) => setRepayDraft((p) => ({ ...p, frequency: e.target.value }))}>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Half Yearly</option>
                <option>Yearly</option>
              </select>
            </div>
            <div className="product-field">
              <label htmlFor="rep-d-ten">Tenure</label>
              <input id="rep-d-ten" type="number" value={repayDraft.tenure} onChange={(e) => setRepayDraft((p) => ({ ...p, tenure: e.target.value }))} />
            </div>
            <div className="product-field">
              <label htmlFor="rep-d-roi">Rate of Interest</label>
              <input id="rep-d-roi" type="number" step="0.01" value={repayDraft.roi} onChange={(e) => setRepayDraft((p) => ({ ...p, roi: e.target.value }))} />
            </div>
            <div className="product-field">
              <label htmlFor="rep-d-instamt">Instalment Amount</label>
              <input id="rep-d-instamt" type="number" value={repayDraft.instalmentAmt} onChange={(e) => setRepayDraft((p) => ({ ...p, instalmentAmt: e.target.value }))} />
            </div>
          </div>
          <div className="loan-repay-modal-actions">
            <button
              type="button"
              className="action-button primary ppt-btn ppt-btn-submit"
              onClick={() => {
                setRepayRows((prev) => [
                  ...prev,
                  {
                    id: (prev[prev.length - 1]?.id || 0) + 1,
                    loanAmount: repayDraft.loanAmount,
                    startDate: repayDraft.startDate,
                    roi: repayDraft.roi,
                    frequency: repayDraft.frequency,
                    instalments: repayDraft.instalments,
                    instalmentAmt: repayDraft.instalmentAmt,
                  },
                ])
                showStatus('Repayment schedule row added.')
              }}
            >
              Submit
            </button>
            <button
              type="button"
              className="action-button secondary ppt-btn ppt-btn-cancel"
              onClick={() => setShowRepayForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  )

  const renderBasicDetails = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          leftSpan2: true,
          left: (
            <div className="product-field">
              <label htmlFor="ln-bd-name">Name</label>
              <input id="ln-bd-name" type="text" className="loan-w-name-md" value={getVal('customerName')} onChange={(e) => setVal('customerName', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-bd-branch'),
        },
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-bd-sanc">Sanctioned Limit</label>
              <input id="ln-bd-sanc" type="number" value={getVal('sanctionedLimit')} onChange={(e) => setVal('sanctionedLimit', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-bd-eff'),
        },
      ])}

      <div className="loan-form-rows">
        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-bd-term">Term Code</label>
            <select id="ln-bd-term" value={getVal('termCode')} onChange={(e) => setVal('termCode', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Short Term</option>
              <option>Medium Term</option>
              <option>Long Term</option>
            </select>
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-bd-borr">Borrower Category</label>
            <select id="ln-bd-borr" value={getVal('borrowerCat')} onChange={(e) => setVal('borrowerCat', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Individual</option>
              <option>MSME</option>
              <option>Agriculture</option>
            </select>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-bd-weaker">Weaker Section</label>
            <div className="loan-inline-suffix">
              <select id="ln-bd-weaker" value={getVal('weakerSection')} onChange={(e) => setVal('weakerSection', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes / No</span>
            </div>
          </div>
          <div className="product-field">
            <label htmlFor="ln-bd-weakercat">Weaker Category</label>
            <select id="ln-bd-weakercat" value={getVal('weakerCategory')} onChange={(e) => setVal('weakerCategory', e.target.value)}>
              <option value="">-- Select --</option>
              <option>SC/ST</option>
              <option>Minority</option>
              <option>SHG</option>
            </select>
          </div>
          <div className="product-field">
            <label htmlFor="ln-bd-women">Women Category</label>
            <div className="loan-inline-suffix">
              <select id="ln-bd-women" value={getVal('womenCategory')} onChange={(e) => setVal('womenCategory', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes / No</span>
            </div>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-bd-prio">Priority Sector</label>
            <div className="loan-inline-suffix">
              <select id="ln-bd-prio" value={getVal('prioritySector')} onChange={(e) => setVal('prioritySector', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes / No</span>
            </div>
          </div>
          <div className="product-field">
            <label htmlFor="ln-bd-priocat">Priority Category</label>
            <select id="ln-bd-priocat" value={getVal('priorityCategory')} onChange={(e) => setVal('priorityCategory', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Agriculture</option>
              <option>MSME</option>
              <option>Housing</option>
            </select>
          </div>
          <div className="product-field">
            <label htmlFor="ln-bd-priosub">Priority Sub Category</label>
            <select id="ln-bd-priosub" value={getVal('prioritySubCat')} onChange={(e) => setVal('prioritySubCat', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Direct</option>
              <option>Indirect</option>
            </select>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-bd-purp">Purpose Code</label>
            <input id="ln-bd-purp" type="text" value={getVal('purposeCode')} onChange={(e) => setVal('purposeCode', e.target.value)} />
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-bd-purpsub">Purpose Sub Code</label>
            <input id="ln-bd-purpsub" type="text" value={getVal('purposeSubCode')} onChange={(e) => setVal('purposeSubCode', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-bd-typeadv">Type of Advance</label>
            <select id="ln-bd-typeadv" value={getVal('typeOfAdvance')} onChange={(e) => setVal('typeOfAdvance', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Term Loan</option>
              <option>Demand Loan</option>
              <option>Overdraft</option>
            </select>
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-bd-natadv">Nature of Advance</label>
            <select id="ln-bd-natadv" value={getVal('natureOfAdvance')} onChange={(e) => setVal('natureOfAdvance', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Secured</option>
              <option>Unsecured</option>
            </select>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-bd-ind">Industry Type</label>
            <select id="ln-bd-ind" value={getVal('industryType')} onChange={(e) => setVal('industryType', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Manufacturing</option>
              <option>Services</option>
              <option>Trade</option>
            </select>
          </div>
          <div className="product-field">
            <label htmlFor="ln-bd-npafreq">NPA Frequency</label>
            <select id="ln-bd-npafreq" value={getVal('npaFrequency')} onChange={(e) => setVal('npaFrequency', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Monthly</option>
              <option>Quarterly</option>
            </select>
          </div>
          <div className="product-field">
            <label htmlFor="ln-bd-indsub">Industry Sub Type</label>
            <select id="ln-bd-indsub" value={getVal('industrySubType')} onChange={(e) => setVal('industrySubType', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Small</option>
              <option>Medium</option>
            </select>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-bd-secured">Secured</label>
            <div className="loan-inline-suffix">
              <select id="ln-bd-secured" value={getVal('secured')} onChange={(e) => setVal('secured', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes / No</span>
            </div>
          </div>
          <div></div>
          <div></div>
        </div>
      </div>
    </>
  )

  const renderSecurityDetails = () => {
    if (isGold) {
      return (
        <>
          {renderBranchAndEffectiveContext([
            {
              left: (
                <div className="product-field">
                  <label htmlFor="ln-gs-cust">Customer No</label>
                  <input id="ln-gs-cust" type="text" className="loan-w-custno" value={getVal('customerNo')} onChange={(e) => setVal('customerNo', e.target.value)} />
                </div>
              ),
              right: renderBranchField('ln-gs-branch'),
            },
            {
              leftSpan2: true,
              left: (
                <div className="product-field">
                  <label htmlFor="ln-gs-name">Name</label>
                  <input id="ln-gs-name" type="text" className="loan-w-name-md" value={getVal('customerName')} onChange={(e) => setVal('customerName', e.target.value)} />
                </div>
              ),
              right: renderEffectiveDateField('ln-gs-eff'),
            },
            {
              leftSpan2: true,
              left: (
                <div className="product-field">
                  <label htmlFor="ln-gs-val">Valuer Code</label>
                  <div className="multi-input-row">
                    <input id="ln-gs-val" type="text" className="loan-code-sm" placeholder="Code" value={getVal('valuerCode')} onChange={(e) => setVal('valuerCode', e.target.value)} />
                    <input type="text" className="loan-desc-md" placeholder="Valuer Name" value={getVal('valuerName')} onChange={(e) => setVal('valuerName', e.target.value)} />
                  </div>
                </div>
              ),
              right: <div></div>,
            },
          ])}
          <div className="loan-toolbar">
            <button type="button" className="product-btn-sm" onClick={() => addRow(setSecurityRows, { itemId: '', ornamentDesc: '', grossWt: '', netWt: '', appraisalDate: '', purity: '', rate: '', amountRs: '', limitRs: '' })}>
              Add Security Details
            </button>
            <button type="button" className="product-btn-sm" onClick={() => removeLastRow(setSecurityRows)}>
              Remove Security Details
            </button>
          </div>
          <div className="product-table-wrapper">
            <table className="product-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>Sr</th>
                  <th>Inventory Item ID</th>
                  <th>Ornament Description</th>
                  <th>Gross Weight</th>
                  <th>Net Weight</th>
                  <th>Appraisal Date</th>
                  <th>Assessed Purity Carat (e.g., 18K, 22K, 24K)</th>
                  <th>Rate</th>
                  <th>Amount (Rs)</th>
                  <th>Limit (Rs)</th>
                </tr>
              </thead>
              <tbody>
                {securityRows.map((row, i) => (
                  <tr key={row.id}>
                    <td>{i + 1}</td>
                    <td><input type="text" value={row.itemId} onChange={(e) => updateRow(setSecurityRows, row.id, 'itemId', e.target.value)} /></td>
                    <td><input type="text" value={row.ornamentDesc} onChange={(e) => updateRow(setSecurityRows, row.id, 'ornamentDesc', e.target.value)} /></td>
                    <td><input type="number" step="0.01" value={row.grossWt} onChange={(e) => updateRow(setSecurityRows, row.id, 'grossWt', e.target.value)} /></td>
                    <td><input type="number" step="0.01" value={row.netWt} onChange={(e) => updateRow(setSecurityRows, row.id, 'netWt', e.target.value)} /></td>
                    <td><input type="date" value={row.appraisalDate} onChange={(e) => updateRow(setSecurityRows, row.id, 'appraisalDate', e.target.value)} /></td>
                    <td><input type="text" value={row.purity} onChange={(e) => updateRow(setSecurityRows, row.id, 'purity', e.target.value)} /></td>
                    <td><input type="number" value={row.rate} onChange={(e) => updateRow(setSecurityRows, row.id, 'rate', e.target.value)} /></td>
                    <td><input type="number" value={row.amountRs} onChange={(e) => updateRow(setSecurityRows, row.id, 'amountRs', e.target.value)} /></td>
                    <td><input type="number" value={row.limitRs} onChange={(e) => updateRow(setSecurityRows, row.id, 'limitRs', e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="loan-gold-bottom-row">
            <div className="product-field">
              <label htmlFor="ln-gs-margin">Margin %</label>
              <input id="ln-gs-margin" type="number" value={getVal('goldMargin')} onChange={(e) => setVal('goldMargin', e.target.value)} />
            </div>
            <div className="product-field wide-label">
              <label htmlFor="ln-gs-limavail">Limit available for sanction</label>
              <input id="ln-gs-limavail" type="number" value={getVal('limitAvailSanction')} onChange={(e) => setVal('limitAvailSanction', e.target.value)} />
            </div>
          </div>
        </>
      )
    }

    return (
      <>
        {renderBranchAndEffectiveContext([
          {
            left: (
              <div className="product-field">
                <label htmlFor="ln-sec-id">Security ID</label>
                <input id="ln-sec-id" type="text" value={getVal('securityId')} onChange={(e) => setVal('securityId', e.target.value)} />
              </div>
            ),
            right: renderBranchField('ln-sec-branch'),
          },
          {
            left: (
              <div className="product-field">
                <label htmlFor="ln-sec-link">{isDepositLoan ? 'Account ID' : 'Link Account ID'}</label>
                <input id="ln-sec-link" type="text" value={getVal('linkAccountId')} onChange={(e) => setVal('linkAccountId', e.target.value)} />
              </div>
            ),
            right: renderEffectiveDateField('ln-sec-eff'),
          },
        ])}
        <div className="loan-toolbar">
          <button type="button" className="product-btn-sm" onClick={() => addRow(setSecurityRows, {})}>
            Add Security Details
          </button>
          <button type="button" className="product-btn-sm" onClick={() => removeLastRow(setSecurityRows)}>
            Remove Security Details
          </button>
        </div>
        <div className="product-table-wrapper">
          {isDepositLoan ? (
            <table className="product-table">
              <thead>
                <tr>
                  <th style={{ width: '36px' }}>Sr</th>
                  <th>Security Type</th>
                  <th>Security Description</th>
                  <th>Account No</th>
                  <th>Deposit Date</th>
                  <th>Deposit Amount</th>
                  <th>Int Rate</th>
                  <th>Maturity Value</th>
                  <th>Maturity Date</th>
                  <th>Margin</th>
                  <th>Sanctioned Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {securityRows.map((row, i) => (
                  <tr key={row.id}>
                    <td>{i + 1}</td>
                    <td><input type="text" value={row.type || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'type', e.target.value)} /></td>
                    <td><input type="text" value={row.description || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'description', e.target.value)} /></td>
                    <td><input type="text" value={row.accountNo || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'accountNo', e.target.value)} /></td>
                    <td><input type="date" value={row.depositDate || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'depositDate', e.target.value)} /></td>
                    <td><input type="number" value={row.depositAmt || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'depositAmt', e.target.value)} /></td>
                    <td><input type="number" step="0.01" value={row.intRate || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'intRate', e.target.value)} /></td>
                    <td><input type="number" value={row.maturityVal || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'maturityVal', e.target.value)} /></td>
                    <td><input type="date" value={row.maturityDate || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'maturityDate', e.target.value)} /></td>
                    <td><input type="number" value={row.margin || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'margin', e.target.value)} /></td>
                    <td><input type="number" value={row.sanctionedAmt || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'sanctionedAmt', e.target.value)} /></td>
                    <td><input type="text" value={row.status || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'status', e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="product-table">
              <thead>
                <tr>
                  <th style={{ width: '36px' }}>Sr</th>
                  <th>Security Type</th>
                  <th>Security Description</th>
                  <th>Sec. Value</th>
                  <th>Valuer Code</th>
                  <th>Valuer Name</th>
                  <th>Valuation Amount</th>
                  <th>Margin</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {securityRows.map((row, i) => (
                  <tr key={row.id}>
                    <td>{i + 1}</td>
                    <td><input type="text" value={row.type || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'type', e.target.value)} /></td>
                    <td><input type="text" value={row.description || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'description', e.target.value)} /></td>
                    <td><input type="number" value={row.secValue || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'secValue', e.target.value)} /></td>
                    <td><input type="text" value={row.valuerCode || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'valuerCode', e.target.value)} /></td>
                    <td><input type="text" value={row.valuerName || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'valuerName', e.target.value)} /></td>
                    <td><input type="number" value={row.valuationAmt || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'valuationAmt', e.target.value)} /></td>
                    <td><input type="number" value={row.margin || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'margin', e.target.value)} /></td>
                    <td><input type="text" value={row.status || ''} onChange={(e) => updateRow(setSecurityRows, row.id, 'status', e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </>
    )
  }

  const renderGuarantorDetails = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-gua-link">Link Account ID</label>
              <input id="ln-gua-link" type="text" value={getVal('linkAccountId')} onChange={(e) => setVal('linkAccountId', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-gua-branch'),
        },
        { left: <div></div>, right: renderEffectiveDateField('ln-gua-eff') },
      ])}
      <div className="loan-toolbar">
        <button type="button" className="product-btn-sm" onClick={() => addRow(setGuarantorRows, {})}>Add Guarantor Details</button>
        <button type="button" className="product-btn-sm" onClick={() => removeLastRow(setGuarantorRows)}>Remove Guarantor Details</button>
      </div>
      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th style={{ width: '36px' }}>Sr</th>
              <th>Customer No</th>
              <th>Guarantor&apos;s Name</th>
              <th>Relation</th>
              <th>Occupation</th>
              <th>Total Income</th>
              <th>Total Expenditure</th>
              <th>Networth</th>
              <th>Guarantor %</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {guarantorRows.map((row, i) => (
              <tr key={row.id}>
                <td>{i + 1}</td>
                <td><input type="text" value={row.customerNo || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'customerNo', e.target.value)} /></td>
                <td><input type="text" value={row.name || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'name', e.target.value)} /></td>
                <td><input type="text" value={row.relation || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'relation', e.target.value)} /></td>
                <td><input type="text" value={row.occupation || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'occupation', e.target.value)} /></td>
                <td><input type="number" value={row.income || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'income', e.target.value)} /></td>
                <td><input type="number" value={row.expenditure || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'expenditure', e.target.value)} /></td>
                <td><input type="number" value={row.networth || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'networth', e.target.value)} /></td>
                <td><input type="number" value={row.pct || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'pct', e.target.value)} /></td>
                <td><input type="text" value={row.status || ''} onChange={(e) => updateRow(setGuarantorRows, row.id, 'status', e.target.value)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )

  const renderInsuranceDetails = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-ins-link">Link Account ID</label>
              <input id="ln-ins-link" type="text" value={getVal('linkAccountId')} onChange={(e) => setVal('linkAccountId', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-ins-branch'),
        },
        { left: <div></div>, right: renderEffectiveDateField('ln-ins-eff') },
      ])}
      <div className="loan-toolbar">
        <button type="button" className="product-btn-sm" onClick={() => addRow(setInsuranceRows, {})}>Add Insurance Details</button>
        <button type="button" className="product-btn-sm" onClick={() => removeLastRow(setInsuranceRows)}>Remove Insurance Details</button>
      </div>
      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th style={{ width: '36px' }}>Sr</th>
              <th>Security Type</th>
              <th>Security Amount</th>
              <th>Insurance Type</th>
              <th>Insurance Company</th>
              <th>Premium</th>
              <th>Sum Assured</th>
              <th>Issue Date</th>
              <th>Expiry Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {insuranceRows.map((row, i) => (
              <tr key={row.id}>
                <td>{i + 1}</td>
                <td><input type="text" value={row.secType || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'secType', e.target.value)} /></td>
                <td><input type="number" value={row.secAmount || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'secAmount', e.target.value)} /></td>
                <td><input type="text" value={row.insType || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'insType', e.target.value)} /></td>
                <td><input type="text" value={row.company || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'company', e.target.value)} /></td>
                <td><input type="number" value={row.premium || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'premium', e.target.value)} /></td>
                <td><input type="number" value={row.sumAssured || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'sumAssured', e.target.value)} /></td>
                <td><input type="date" value={row.issueDate || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'issueDate', e.target.value)} /></td>
                <td><input type="date" value={row.expiryDate || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'expiryDate', e.target.value)} /></td>
                <td><input type="text" value={row.status || ''} onChange={(e) => updateRow(setInsuranceRows, row.id, 'status', e.target.value)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )

  const renderMandateManagement = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-man-link">Link Account ID</label>
              <input id="ln-man-link" type="text" value={getVal('linkAccountId')} onChange={(e) => setVal('linkAccountId', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-man-branch'),
        },
        { left: <div></div>, right: renderEffectiveDateField('ln-man-eff') },
      ])}

      <div className="loan-section-box">
        <div className="loan-section-title">Beneficiary Bank &amp; Other Details</div>
        <div className="loan-form-rows">
          <div className="loan-row">
            <div className="product-field">
              <label htmlFor="ln-man-acc">Account Number</label>
              <input id="ln-man-acc" type="text" value={getVal('manAccNo')} onChange={(e) => setVal('manAccNo', e.target.value)} />
            </div>
            <div></div>
            <div className="product-field">
              <label htmlFor="ln-man-type">Account Type</label>
              <select id="ln-man-type" value={getVal('manAccType')} onChange={(e) => setVal('manAccType', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Savings</option>
                <option>Current</option>
              </select>
            </div>
          </div>

          <div className="loan-row">
            <div className="product-field">
              <label htmlFor="ln-man-ifscno">IFSC Code No</label>
              <input id="ln-man-ifscno" type="text" value={getVal('manIfscNo')} onChange={(e) => setVal('manIfscNo', e.target.value)} />
            </div>
            <div>
              <button type="button" className="product-btn-sm" onClick={() => showStatus('Beneficiary Account Name Lookup (BANL) executed.')}>
                Beneficiary Account Name Lookup (BANL)
              </button>
            </div>
            <div></div>
          </div>

          <div className="loan-row">
            <div className="product-field">
              <label htmlFor="ln-man-micr">MICR Code</label>
              <input id="ln-man-micr" type="text" value={getVal('manMicr')} onChange={(e) => setVal('manMicr', e.target.value)} />
            </div>
            <div></div>
            <div className="product-field">
              <label htmlFor="ln-man-ifsc">IFSC Code</label>
              <input id="ln-man-ifsc" type="text" value={getVal('manIfsc')} onChange={(e) => setVal('manIfsc', e.target.value)} />
            </div>
          </div>

          <div className="loan-row">
            <div className="product-field loan-span-2">
              <label htmlFor="ln-man-bank">Bank Name</label>
              <input id="ln-man-bank" type="text" className="loan-w-bank" value={getVal('manBankName')} onChange={(e) => setVal('manBankName', e.target.value)} />
            </div>
            <div className="product-field">
              <label htmlFor="ln-man-bbranch">Branch</label>
              <input id="ln-man-bbranch" type="text" value={getVal('manBranchName')} onChange={(e) => setVal('manBranchName', e.target.value)} />
            </div>
          </div>

          <div className="loan-row">
            <div className="product-field">
              <label htmlFor="ln-man-start">Start Date</label>
              <input id="ln-man-start" type="date" value={getVal('manStartDate')} onChange={(e) => setVal('manStartDate', e.target.value)} />
            </div>
            <div></div>
            <div className="product-field">
              <label htmlFor="ln-man-freq">Frequency</label>
              <select id="ln-man-freq" value={getVal('manFreq')} onChange={(e) => setVal('manFreq', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Half Yearly</option>
              </select>
            </div>
          </div>

          <div className="loan-row">
            <div className="product-field">
              <label htmlFor="ln-man-ten">Tenure</label>
              <div className="loan-inline-suffix">
                <input id="ln-man-ten" type="number" value={getVal('manTenure')} onChange={(e) => setVal('manTenure', e.target.value)} />
                <span className="loan-suffix-text">months</span>
              </div>
            </div>
            <div></div>
            <div className="product-field">
              <label htmlFor="ln-man-exp">Expiry Date</label>
              <input id="ln-man-exp" type="date" value={getVal('manExpiryDate')} onChange={(e) => setVal('manExpiryDate', e.target.value)} />
            </div>
          </div>

          <div className="loan-row">
            <div className="product-field">
              <label htmlFor="ln-man-chg">Collect Charges</label>
              <select id="ln-man-chg" value={getVal('manCollectChg')} onChange={(e) => setVal('manCollectChg', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div></div>
            <div className="product-field">
              <label htmlFor="ln-man-chgcode">Charges Code</label>
              <input id="ln-man-chgcode" type="text" value={getVal('manChgCode')} onChange={(e) => setVal('manChgCode', e.target.value)} />
            </div>
          </div>

          <div className="loan-row">
            <div className="product-field">
              <label htmlFor="ln-man-sms">SMS reminder</label>
              <div className="loan-inline-suffix">
                <input id="ln-man-sms" type="number" value={getVal('manSmsDays')} onChange={(e) => setVal('manSmsDays', e.target.value)} />
                <span className="loan-suffix-text">days</span>
              </div>
            </div>
            <div></div>
            <div className="product-field">
              <label htmlFor="ln-man-staff">Staff Account</label>
              <select id="ln-man-staff" value={getVal('manStaffAcc')} onChange={(e) => setVal('manStaffAcc', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  )

  const renderChargesAndFees = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-chg-acc">Account ID</label>
              <input id="ln-chg-acc" type="text" value={getVal('accountNo')} onChange={(e) => setVal('accountNo', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-chg-branch'),
        },
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-chg-sanc">Sanction Amount</label>
              <input id="ln-chg-sanc" type="number" value={getVal('sanctionedLimit')} onChange={(e) => setVal('sanctionedLimit', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-chg-eff'),
        },
      ])}

      <div className="loan-charges-list">
        {[
          ['valuationFees', 'Valuation Fees'],
          ['documentationFees', 'Documentation Fees'],
          ['foreclosureCharges', 'Foreclosure Charges'],
          ['processingFees', 'Processing Fees'],
          ['stampingFees', 'Stamping Fees'],
        ].map(([key, label]) => (
          <div className="product-field" key={key}>
            <label htmlFor={`ln-chg-${key}`}>{label}</label>
            <div className="loan-inline-suffix">
              <input id={`ln-chg-${key}`} type="number" value={getVal(key)} onChange={(e) => setVal(key, e.target.value)} />
              <span className="loan-suffix-text">Yes / No</span>
            </div>
          </div>
        ))}
      </div>
    </>
  )

  const renderDisbursementDetails = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-dis-link">{isGold ? 'Account ID' : 'Link Account ID'}</label>
              <input id="ln-dis-link" type="text" value={getVal('linkAccountId')} onChange={(e) => setVal('linkAccountId', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-dis-branch'),
        },
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-dis-sanc">Sanction Amount</label>
              <input id="ln-dis-sanc" type="number" value={getVal('sanctionedLimit')} onChange={(e) => setVal('sanctionedLimit', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-dis-eff'),
        },
      ])}

      <div className="loan-section-box">
        <div className="product-field" style={{ maxWidth: '340px', marginBottom: '6px' }}>
          <label htmlFor="ln-dis-mode">Disbursement Mode</label>
          <select id="ln-dis-mode" value={getVal('disbMode')} onChange={(e) => setVal('disbMode', e.target.value)}>
            <option value="">-- Select --</option>
            <option>Internal Transfer</option>
            <option>Other Bank Transfer</option>
            <option>Both</option>
          </select>
        </div>

        <div className="loan-sub-heading-bar">
          <h4>Internal Transfer</h4>
          <button type="button" className="product-btn-sm" onClick={() => addRow(setInternalDisbRows, {})}>Add Row</button>
        </div>
        <div className="product-table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th style={{ width: '36px' }}>Sr</th>
                <th>Branch</th>
                <th>Account Number</th>
                <th>Account Type</th>
                <th>Account Name</th>
                <th>Account Status</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {internalDisbRows.map((row, i) => (
                <tr key={row.id}>
                  <td>{i + 1}</td>
                  <td><input type="text" value={row.branch || ''} onChange={(e) => updateRow(setInternalDisbRows, row.id, 'branch', e.target.value)} /></td>
                  <td><input type="text" value={row.accountNo || ''} onChange={(e) => updateRow(setInternalDisbRows, row.id, 'accountNo', e.target.value)} /></td>
                  <td><input type="text" value={row.accountType || ''} onChange={(e) => updateRow(setInternalDisbRows, row.id, 'accountType', e.target.value)} /></td>
                  <td><input type="text" value={row.accountName || ''} onChange={(e) => updateRow(setInternalDisbRows, row.id, 'accountName', e.target.value)} /></td>
                  <td><input type="text" value={row.accountStatus || ''} onChange={(e) => updateRow(setInternalDisbRows, row.id, 'accountStatus', e.target.value)} /></td>
                  <td><input type="number" value={row.amount || ''} onChange={(e) => updateRow(setInternalDisbRows, row.id, 'amount', e.target.value)} /></td>
                  <td><input type="text" value={row.status || ''} onChange={(e) => updateRow(setInternalDisbRows, row.id, 'status', e.target.value)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="loan-sub-heading-bar">
          <h4>Other Bank Transfer</h4>
          <button type="button" className="product-btn-sm" onClick={() => addRow(setOtherDisbRows, {})}>Add Row</button>
        </div>
        <div className="product-table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th style={{ width: '36px' }}>Sr</th>
                <th>Account No</th>
                <th>IFSC Code</th>
                <th>BANL</th>
                <th>Account Name</th>
                <th>Bank Name</th>
                <th>Branch</th>
                <th>Mobile</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {otherDisbRows.map((row, i) => (
                <tr key={row.id}>
                  <td>{i + 1}</td>
                  <td><input type="text" value={row.accountNo || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'accountNo', e.target.value)} /></td>
                  <td><input type="text" value={row.ifsc || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'ifsc', e.target.value)} /></td>
                  <td><button type="button" className="product-btn-sm" onClick={() => showStatus(`BANL lookup executed for row ${i + 1}.`)}>BANL</button></td>
                  <td><input type="text" value={row.accountName || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'accountName', e.target.value)} /></td>
                  <td><input type="text" value={row.bankName || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'bankName', e.target.value)} /></td>
                  <td><input type="text" value={row.branch || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'branch', e.target.value)} /></td>
                  <td><input type="text" value={row.mobile || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'mobile', e.target.value)} /></td>
                  <td><input type="number" value={row.amount || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'amount', e.target.value)} /></td>
                  <td><input type="text" value={row.status || ''} onChange={(e) => updateRow(setOtherDisbRows, row.id, 'status', e.target.value)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )

  const renderNpaDetails = () => (
    <>
      {renderBranchAndEffectiveContext([
        {
          leftSpan2: true,
          left: (
            <div className="product-field">
              <label htmlFor="ln-npa-name">Name</label>
              <input id="ln-npa-name" type="text" className="loan-w-name-md" value={getVal('customerName')} onChange={(e) => setVal('customerName', e.target.value)} />
            </div>
          ),
          right: renderBranchField('ln-npa-branch'),
        },
        {
          left: (
            <div className="product-field">
              <label htmlFor="ln-npa-sanc">Sanctioned Limit</label>
              <input id="ln-npa-sanc" type="number" value={getVal('sanctionedLimit')} onChange={(e) => setVal('sanctionedLimit', e.target.value)} />
            </div>
          ),
          right: renderEffectiveDateField('ln-npa-eff'),
        },
      ])}

      <div className="loan-form-rows">
        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-npa-date">NPA Date</label>
            <input id="ln-npa-date" type="date" value={getVal('npaDate')} onChange={(e) => setVal('npaDate', e.target.value)} />
          </div>
          <div className="product-field">
            <label htmlFor="ln-npa-dpd">Days Past Due (DPD)</label>
            <input id="ln-npa-dpd" type="number" value={getVal('npaDpd')} onChange={(e) => setVal('npaDpd', e.target.value)} />
          </div>
          <div className="product-field">
            <label htmlFor="ln-npa-reval">Revalidation [Y/N]</label>
            <select id="ln-npa-reval" value={getVal('npaReval')} onChange={(e) => setVal('npaReval', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-npa-notice">Notice sent date</label>
            <input id="ln-npa-notice" type="date" value={getVal('npaNoticeDate')} onChange={(e) => setVal('npaNoticeDate', e.target.value)} />
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-npa-suit">Suit Filed Date</label>
            <input id="ln-npa-suit" type="date" value={getVal('npaSuitDate')} onChange={(e) => setVal('npaSuitDate', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field loan-span-2">
            <label htmlFor="ln-npa-adv">Advocate Code</label>
            <div className="multi-input-row">
              <input id="ln-npa-adv" type="text" className="loan-adv-code" placeholder="Code" value={getVal('advocateCode')} onChange={(e) => setVal('advocateCode', e.target.value)} />
              <input type="text" className="loan-adv-name" placeholder="Advocate Name" value={getVal('advocateName')} onChange={(e) => setVal('advocateName', e.target.value)} />
            </div>
          </div>
          <div className="product-field">
            <label htmlFor="ln-npa-case">Case No</label>
            <input id="ln-npa-case" type="text" value={getVal('npaCaseNo')} onChange={(e) => setVal('npaCaseNo', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-npa-pet">Petition Status</label>
            <input id="ln-npa-pet" type="text" value={getVal('npaPetition')} onChange={(e) => setVal('npaPetition', e.target.value)} />
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-npa-settle">Settlement [Y/N]</label>
            <select id="ln-npa-settle" value={getVal('npaSettlement')} onChange={(e) => setVal('npaSettlement', e.target.value)}>
              <option value="">-- Select --</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-npa-prop">Property Attachment</label>
            <div className="loan-inline-suffix">
              <select id="ln-npa-prop" value={getVal('npaPropAttach')} onChange={(e) => setVal('npaPropAttach', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes / No</span>
            </div>
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-npa-attdate">Attachment Date</label>
            <input id="ln-npa-attdate" type="date" value={getVal('npaAttachDate')} onChange={(e) => setVal('npaAttachDate', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-npa-staff">Staff ID</label>
            <input id="ln-npa-staff" type="text" value={getVal('npaStaffId')} onChange={(e) => setVal('npaStaffId', e.target.value)} />
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-npa-legac">Legal Charges A/c Id</label>
            <input id="ln-npa-legac" type="text" value={getVal('npaLegalAcId')} onChange={(e) => setVal('npaLegalAcId', e.target.value)} />
          </div>
        </div>

        <div className="loan-row">
          <div className="product-field">
            <label htmlFor="ln-npa-legchg">Legal Charges</label>
            <div className="loan-inline-suffix">
              <select id="ln-npa-legchg" value={getVal('npaLegalChg')} onChange={(e) => setVal('npaLegalChg', e.target.value)}>
                <option value="">-- Select --</option>
                <option>Yes</option>
                <option>No</option>
              </select>
              <span className="loan-suffix-text">Yes / No</span>
            </div>
          </div>
          <div></div>
          <div className="product-field">
            <label htmlFor="ln-npa-aucdate">Auction Date</label>
            <input id="ln-npa-aucdate" type="date" value={getVal('npaAuctionDate')} onChange={(e) => setVal('npaAuctionDate', e.target.value)} />
          </div>
        </div>
      </div>
    </>
  )

  const renderTabBody = () => {
    switch (currentTabName) {
      case 'Account Info':
        return renderAccountInfo()
      case 'Related Party':
        return renderRelatedParty()
      case 'Nomination':
        return renderNomination()
      case 'Limit':
        return renderLimit()
      case 'Repayment':
        return renderRepayment()
      case 'Basic Details':
        return renderBasicDetails()
      case 'Security Details':
        return renderSecurityDetails()
      case 'Guarantor Details':
        return renderGuarantorDetails()
      case 'Insurance Details':
        return renderInsuranceDetails()
      case 'Mandate Management':
        return renderMandateManagement()
      case 'Charges & Fees':
        return renderChargesAndFees()
      case 'Disbursement Details':
        return renderDisbursementDetails()
      case 'NPA Details':
        return renderNpaDetails()
      default:
        return renderAccountInfo()
    }
  }

  return (
    <main className="cif-app product-page loan-page">
      <BankingHeader pageTitle={moduleHeading} {...headerProps} />
      <nav className="tab-bar product-tab-bar" aria-label={`${moduleHeading} tabs`}>
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            type="button"
            className={`tab-button ${activeTab === idx ? 'active' : ''}`}
            onClick={() => setActiveTab(idx)}
          >
            {tab}
          </button>
        ))}
      </nav>
      <section className="work-area product-work-area">
        <div className="product-form-content">
          {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
          <div className="product-form-container">
            {renderTabBody()}
            <div className="deposit-screen-actions">
              <button
                className="action-button secondary ppt-btn ppt-btn-ok"
                type="button"
                onClick={() => showStatus(`${currentTabName} details validated.`)}
              >
                OK
              </button>
            </div>
          </div>
        </div>
        <div className="form-footer">
          <div className="footer-left">
            <button
              className="action-button primary ppt-btn ppt-btn-submit"
              type="button"
              onClick={() => showStatus(`${moduleHeading} – ${currentTabName} submitted.`)}
            >
              Submit
            </button>
            <button
              className="action-button secondary ppt-btn ppt-btn-cancel"
              type="button"
              onClick={onBack}
            >
              Cancel
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
