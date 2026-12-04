import { useState, useEffect } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  )
}
import {
  productMainModules,
  productUserSubmodules,
  productShareSubmodules,
  productParametersSubmodules,
  productBankSubmodules,
  extendedProductPages,
} from './customerNavigation.js'
import ProductModuleExtensions from './ProductModuleExtensions.jsx'
import { isLastRowComplete, ROW_VALIDATION_MESSAGE } from './rowValidation.js'
import './ProductModule.css'

export default function ProductModule({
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
  const [activeTab, setActiveTab] = useState(() => {
    if (page === 'product-user-creation-limits' || page === 'product-user-maintenance-limits' || page === 'product-product-master-limit' || page === 'product-scheme-mapping' || page === 'product-bank-address') return 1
    if (page === 'product-scheme-limit' || page === 'product-bank-phone') return 2
    if (page === 'product-scheme-recovery' || page === 'product-bank-accounts') return 3
    if (page === 'product-scheme-int-chrgs' || page === 'product-bank-numgen') return 4
    return 0
  })
  const [activeSubTab, setActiveSubTab] = useState(0)
  const [message, setMessage] = useState('')

  // Dynamic table states
  const [recoveryRows, setRecoveryRows] = useState([
    { id: 1, sr: 1, classif: 'Standard', act: '', order: 1, rem: '' },
    { id: 2, sr: 2, classif: 'Standard', act: '', order: 2, rem: '' },
    { id: 3, sr: 3, classif: 'Standard', act: '', order: 3, rem: '' },
  ])

  const [subStandardRecoveryRows, setSubStandardRecoveryRows] = useState([
    { id: 1, sr: 1, classif: 'Sub-Standard', act: '', order: 1, rem: '' },
    { id: 2, sr: 2, classif: 'Doubtful 1', act: '', order: 2, rem: '' },
    { id: 3, sr: 3, classif: 'Loss Asset', act: '', order: 3, rem: '' },
  ])

  const [intChargesRows, setIntChargesRows] = useState([
    { id: 1, sr: 1, code: '', desc: '', charge: 'No', rem: '' },
    { id: 2, sr: 2, code: '', desc: '', charge: 'No', rem: '' },
    { id: 3, sr: 3, code: '', desc: '', charge: 'No', rem: '' },
    { id: 4, sr: 4, code: '', desc: '', charge: 'No', rem: '' },
  ])

  const [bankAccounts, setBankAccounts] = useState([])

  const [lookupSubTypes, setLookupSubTypes] = useState([
    { id: 1, code: 'IND', desc: 'Individual Resident Citizen' },
    { id: 2, code: 'NRI', desc: 'Non-Resident Indian' },
    { id: 3, code: 'HUF', desc: 'Hindu Undivided Family' },
  ])

  const [nomineeRows, setNomineeRows] = useState([
    { id: 1, sr: 1, particulars: 'Primary Nominee', custNo: '', name: '', relation: 'Spouse', place: '', share: '', docName: '' }
  ])

  const [exceptionRecords, setExceptionRecords] = useState([])
  const [pendingOnly, setPendingOnly] = useState(false)
  const [newExcForm, setNewExcForm] = useState({
    desig: 'Branch Manager',
    process: 'Manual Process',
    modtype: 'CASA',
    code: '13',
    desc: 'Overlimit in CC Account',
    nature: 'Serious Error',
    acmod: 'Permitted with Sanction',
    authreq: 2,
    excamt: '',
    auth: 'General Manager',
    valtill: '',
    remarks: '',
  })

  useEffect(() => {
    if (page === 'product-user-creation-limits' || page === 'product-user-maintenance-limits' || page === 'product-product-master-limit') {
      setActiveTab(1)
    } else if (page === 'product-user-creation' || page === 'product-user-maintenance-basic' || page === 'product-user-maintenance' || page === 'product-product-master') {
      setActiveTab(0)
    } else if (page === 'product-scheme-mapping') {
      setActiveTab(1)
    } else if (page === 'product-scheme-limit') {
      setActiveTab(2)
    } else if (page === 'product-scheme-recovery') {
      setActiveTab(3)
    } else if (page === 'product-scheme-int-chrgs') {
      setActiveTab(4)
    } else if (page === 'product-scheme-basic' || page === 'product-scheme-param') {
      setActiveTab(0)
    } else if (page === 'product-bank-address' || page === 'product-branch-address' || page === 'product-lookup-address') {
      setActiveTab(1)
      setActiveSubTab(0)
    } else if (page === 'product-bank-phone') {
      setActiveTab(1)
      setActiveSubTab(1)
    } else if (page === 'product-bank-accounts' || page === 'product-branch-accounts' || page === 'product-lookup-accounts') {
      setActiveTab(2)
    } else if (page === 'product-bank-numgen') {
      setActiveTab(3)
    } else if (page === 'product-bank-basic' || page === 'product-bank-master' || page === 'product-branch-master' || page === 'product-lookup') {
      setActiveTab(0)
    } else if (page === 'product-exception-create') {
      setActiveTab(1)
    } else if (page === 'product-exception-master') {
      setActiveTab(0)
    } else {
      setActiveTab(0)
    }
  }, [page])

  const handleAction = (act) => {
    setMessage(`Action "${act}" processed successfully.`)
    setTimeout(() => setMessage(''), 3000)
  }

  const handleAddRecoveryRow = () => {
    if (!isLastRowComplete(recoveryRows, ['act'])) {
      handleAction(ROW_VALIDATION_MESSAGE)
      return
    }
    const nextSr = recoveryRows.length + 1
    setRecoveryRows(prev => [
      ...prev,
      { id: Date.now(), sr: nextSr, classif: 'Standard', act: '', order: nextSr, rem: '' }
    ])
    handleAction('Add Recovery Row')
  }

  const handleDeleteRecoveryRow = (id) => {
    setRecoveryRows(prev => prev.filter(r => r.id !== id).map((r, i) => ({ ...r, sr: i + 1 })))
    handleAction('Delete Row')
  }

  const handleAddSubStandardRecoveryRow = () => {
    if (!isLastRowComplete(subStandardRecoveryRows, ['act'])) {
      handleAction(ROW_VALIDATION_MESSAGE)
      return
    }
    const nextSr = subStandardRecoveryRows.length + 1
    setSubStandardRecoveryRows(prev => [
      ...prev,
      { id: Date.now(), sr: nextSr, classif: 'Sub-Standard', act: '', order: nextSr, rem: '' }
    ])
    handleAction('Add Sub-Standard Recovery Row')
  }

  const handleDeleteSubStandardRecoveryRow = (id) => {
    setSubStandardRecoveryRows(prev => prev.filter(r => r.id !== id).map((r, i) => ({ ...r, sr: i + 1 })))
    handleAction('Delete Row')
  }

  const handleAddBankAccount = () => {
    if (!isLastRowComplete(bankAccounts, ['acc', 'bank'])) {
      handleAction(ROW_VALIDATION_MESSAGE)
      return
    }
    const nextSr = bankAccounts.length + 1
    setBankAccounts(prev => [
      ...prev,
      { id: Date.now(), sr: nextSr, purpose: 'Settlement Account', acc: '', bank: '', branch: '', ifsc: '', micr: '' }
    ])
    handleAction('Add Account Row')
  }

  const handleDeleteBankAccount = (id) => {
    setBankAccounts(prev => prev.filter(r => r.id !== id).map((r, i) => ({ ...r, sr: i + 1 })))
    handleAction('Delete Row')
  }

  const handleAddLookupSubType = () => {
    if (!isLastRowComplete(lookupSubTypes, ['code', 'desc'])) {
      handleAction(ROW_VALIDATION_MESSAGE)
      return
    }
    setLookupSubTypes(prev => [
      ...prev,
      { id: Date.now(), code: `SUB_${prev.length + 1}`, desc: '' }
    ])
    handleAction('Add Sub Type')
  }

  const handleDeleteLookupSubType = (id) => {
    setLookupSubTypes(prev => prev.filter(r => r.id !== id))
    handleAction('Delete Sub Type')
  }

  const handleAddNominee = () => {
    if (!isLastRowComplete(nomineeRows, ['name', 'relation'])) {
      handleAction(ROW_VALIDATION_MESSAGE)
      return
    }
    setNomineeRows(prev => [
      ...prev,
      { id: Date.now(), sr: prev.length + 1, particulars: 'Nominee', custNo: '', name: '', relation: 'Spouse', place: '', share: '', docName: '' }
    ])
    handleAction('Add Nominee')
  }

  const handleDeleteNominee = (id) => {
    setNomineeRows(prev => prev.filter(r => r.id !== id).map((r, i) => ({ ...r, sr: i + 1 })))
    handleAction('Delete Nominee')
  }

  const handleCreateException = (e) => {
    if (e && e.preventDefault) e.preventDefault()
    const nextSr = exceptionRecords.length + 1
    const nextCode = `EX${String(nextSr).padStart(2, '0')}`
    setExceptionRecords(prev => [
      ...prev,
      {
        id: Date.now(),
        sr: nextSr,
        code: nextCode,
        desc: newExcForm.desc || 'Custom Exception Rule',
        mcode: newExcForm.modtype,
        mdesc: newExcForm.modtype === 'CASA' ? 'Savings & Current' : newExcForm.modtype,
        ecode: newExcForm.code || String(nextSr),
        edesc: newExcForm.desc,
        amt: String(newExcForm.excamt),
        status: 'Pending',
        rem: newExcForm.remarks || 'Pending Review'
      }
    ])
    handleAction('Exception Form Submit')
    setActiveTab(0)
  }

  const handleClearAddress = () => {
    const fields = ['bma-flat', 'bma-road', 'bma-landmark', 'bma-town', 'bma-city', 'bma-state', 'bma-pincode', 'bma-country']
    fields.forEach(id => {
      const el = document.getElementById(id)
      if (el) el.value = ''
    })
    handleAction('Address Clear')
  }

  const handleDeleteAddress = () => {
    handleClearAddress()
    handleAction('Delete Address')
  }

  const handleClearPhone = () => {
    const fields = ['bmp-phone', 'bmp-email', 'bmp-phone1', 'bmp-email1', 'bmp-phone2', 'bmp-email2']
    fields.forEach(id => {
      const el = document.getElementById(id)
      if (el) el.value = ''
    })
    handleAction('Phone/Email Clear')
  }

  const handleDeletePhone = () => {
    handleClearPhone()
    handleAction('Delete Phone')
  }

  const headerProps = {
    searchValue,
    searchMessage,
    onSearchChange,
    onSearch,
    onNavigateHome: onBack || onNavigateHome,
  }

  // Common Reusable Address Subform Component
  const renderAddressSubForm = () => (
    <div>
      <div className="tab-bar product-tab-bar" style={{ marginBottom: '14px' }}>
        <button
          className={`tab-button ${activeSubTab === 0 ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveSubTab(0)}
        >
          Address
        </button>
        <button
          className={`tab-button ${activeSubTab === 1 ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveSubTab(1)}
        >
          Phone / Email
        </button>
      </div>

      {activeSubTab === 0 ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <button className="product-btn-sm" type="button" onClick={() => handleAction('Add Address')}>Add Address</button>
            <button className="product-btn-sm" type="button" onClick={handleDeleteAddress}>Delete Address</button>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bma-type">Address Type</label>
              <select id="bma-type" defaultValue="Registered Office">
                <option>Registered Office</option>
                <option>Head Office</option>
                <option>Branch Office</option>
                <option>Corporate Office</option>
              </select>
            </div>
            <div className="product-field">
              <label htmlFor="bma-flat">Flat / House No</label>
              <input id="bma-flat" type="text" placeholder="Flat / House No" />
            </div>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bma-road">Road / Street Name</label>
              <input id="bma-road" type="text" placeholder="Road / Street Name" />
            </div>
            <div className="product-field">
              <label htmlFor="bma-landmark">Landmark</label>
              <input id="bma-landmark" type="text" placeholder="Landmark" />
            </div>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bma-town">Town</label>
              <input id="bma-town" type="text" placeholder="Town / Village" />
            </div>
            <div className="product-field">
              <label htmlFor="bma-city">City</label>
              <input id="bma-city" type="text" placeholder="City" />
            </div>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bma-state">State</label>
              <input id="bma-state" type="text" placeholder="State" />
            </div>
            <div className="product-field">
              <label htmlFor="bma-pincode">PinCode</label>
              <input id="bma-pincode" type="text" placeholder="Pincode" />
            </div>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bma-country">Country</label>
              <input id="bma-country" type="text" placeholder="Country" />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <button className="ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Address Submit')}>Submit</button>
            <button className="ppt-btn ppt-btn-cancel" type="button" onClick={handleClearAddress}>Clear</button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <button className="product-btn-sm" type="button" onClick={() => handleAction('Add Phone')}>Add Phone</button>
            <button className="product-btn-sm" type="button" onClick={handleDeletePhone}>Delete Phone</button>
          </div>

          <div className="product-grid-1" style={{ marginBottom: '8px' }}>
            <div className="product-field">
              <label htmlFor="bmp-type">Contact Type</label>
              <select id="bmp-type" defaultValue="Head Office Contact">
                <option>Head Office Contact</option>
                <option>Branch Contact</option>
                <option>Key Official</option>
              </select>
            </div>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bmp-phone">Phone</label>
              <div className="multi-input-row">
                <input type="text" defaultValue="+91" className="input-code-sm" />
                <input id="bmp-phone" type="text" placeholder="Primary Phone Number" />
              </div>
            </div>
            <div className="product-field">
              <label htmlFor="bmp-email">Email ID</label>
              <input id="bmp-email" type="email" placeholder="Primary Email Address" />
            </div>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bmp-phone1">Phone1</label>
              <div className="multi-input-row">
                <input type="text" defaultValue="+91" className="input-code-sm" />
                <input id="bmp-phone1" type="text" placeholder="Alternate Phone 1" />
              </div>
            </div>
            <div className="product-field">
              <label htmlFor="bmp-email1">Email ID1</label>
              <input id="bmp-email1" type="email" placeholder="Alternate Email 1" />
            </div>
          </div>

          <div className="product-grid-2">
            <div className="product-field">
              <label htmlFor="bmp-phone2">Phone2</label>
              <div className="multi-input-row">
                <input type="text" defaultValue="+91" className="input-code-sm" />
                <input id="bmp-phone2" type="text" placeholder="Alternate Phone 2" />
              </div>
            </div>
            <div className="product-field">
              <label htmlFor="bmp-email2">Email ID2</label>
              <input id="bmp-email2" type="email" placeholder="Alternate Email 2" />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <button className="ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Phone/Email Submit')}>Submit</button>
            <button className="ppt-btn ppt-btn-cancel" type="button" onClick={handleClearPhone}>Clear</button>
          </div>
        </div>
      )}
    </div>
  )

  // Common Reusable Account Details Table Component
  const renderAccountDetailsTable = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
        <button className="product-btn-sm" type="button" onClick={handleAddBankAccount}>Add Row</button>
      </div>
      <div className="product-table-wrapper">
        <table className="product-table">
          <thead>
            <tr>
              <th style={{ width: '45px', textAlign: 'center' }}>Sr</th>
              <th style={{ width: '220px' }}>Purpose of Account</th>
              <th>Account No</th>
              <th>Bank Name</th>
              <th>Branch</th>
              <th style={{ width: '120px' }}>IFSC Code</th>
              <th style={{ width: '110px' }}>MICR</th>
              <th style={{ width: '60px', textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {bankAccounts.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '16px', color: '#687884', fontStyle: 'italic' }}>
                  No account records added yet. Click &quot;Add Row&quot; above to add an account.
                </td>
              </tr>
            ) : (
              bankAccounts.map((acc, index) => (
                <tr key={acc.id}>
                  <td style={{ textAlign: 'center', fontWeight: 600 }}>{index + 1}</td>
                  <td><input type="text" defaultValue={acc.purpose} placeholder="Purpose" /></td>
                  <td><input type="text" defaultValue={acc.acc} placeholder="Account Number" /></td>
                  <td><input type="text" defaultValue={acc.bank} placeholder="Bank Name" /></td>
                  <td><input type="text" defaultValue={acc.branch} placeholder="Branch" /></td>
                  <td><input type="text" defaultValue={acc.ifsc} placeholder="IFSC Code" /></td>
                  <td><input type="text" defaultValue={acc.micr} placeholder="MICR" /></td>
                  <td style={{ textAlign: 'center' }}>
                    <button
                      className="table-icon-btn delete-icon-btn"
                      type="button"
                      title="Delete account"
                      aria-label="Delete account"
                      onClick={() => handleDeleteBankAccount(acc.id)}
                    >
                      <TrashIcon />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )

  const [userMgmtTab, setUserMgmtTab] = useState('view')
  const [userMgmtRows] = useState(() =>
    Array.from({ length: 6 }, (_, idx) => ({
      id: idx + 1,
      empNo: '',
      empName: '',
      designation: '',
      mobile: '',
      email: '',
      loginBranch: '',
      userStatus: '',
    }))
  )

  // Starting Page (Screenshot: User Management + NEXT button -> product-submodules)
  if (page === 'product-landing') {
    const displayedRows =
      userMgmtTab === 'pending'
        ? userMgmtRows.filter((r) => r.userStatus.toLowerCase().includes('pending'))
        : userMgmtRows
    const paddedRows =
      displayedRows.length >= 6
        ? displayedRows
        : [
            ...displayedRows,
            ...Array.from({ length: 6 - displayedRows.length }, (_, i) => ({
              id: `empty-${i}`,
              empNo: '',
              empName: '',
              designation: '',
              mobile: '',
              email: '',
              loginBranch: '',
              userStatus: '',
            })),
          ]

    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="User Management" {...headerProps} />
        <section className="work-area product-work-area" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '520px' }}>
          <div className="product-form-content">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginTop: '18px',
                marginBottom: '0px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => setUserMgmtTab('view')}
                  style={{
                    minWidth: '54px',
                    height: '29px',
                    padding: '0 10px',
                    border: '1px solid #8da7b7',
                    borderBottom: 'none',
                    background: userMgmtTab === 'view' ? '#dcebfa' : '#f4f9fd',
                    color: '#173d66',
                    fontWeight: userMgmtTab === 'view' ? 700 : 600,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  View
                </button>
                <button
                  type="button"
                  onClick={() => setUserMgmtTab('pending')}
                  style={{
                    minWidth: '187px',
                    height: '29px',
                    padding: '0 12px',
                    border: '1px solid #8da7b7',
                    borderLeft: 'none',
                    borderBottom: 'none',
                    background: userMgmtTab === 'pending' ? '#dcebfa' : '#f4f9fd',
                    color: '#173d66',
                    fontWeight: userMgmtTab === 'pending' ? 700 : 600,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  Pending for Authorisation
                </button>
              </div>
              <button
                type="button"
                onClick={() => onPageChange('product-user-creation', 'User Creation')}
                style={{
                  minWidth: '96px',
                  height: '29px',
                  padding: '0 12px',
                  border: '1px solid #8da7b7',
                  borderBottom: 'none',
                  background: '#f4f9fd',
                  color: '#173d66',
                  fontWeight: 600,
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Create New
              </button>
            </div>

            <div className="product-table-wrapper" style={{ marginTop: 0 }}>
              <table className="product-table">
                <thead>
                  <tr>
                    <th>Emp No</th>
                    <th>Employee Name</th>
                    <th>Designation</th>
                    <th>Mobile</th>
                    <th>Email</th>
                    <th>Login Branch</th>
                    <th>User Status</th>
                  </tr>
                </thead>
                <tbody>
                  {paddedRows.map((row) => (
                    <tr key={row.id} style={{ height: '26px' }}>
                      <td>{row.empNo}</td>
                      <td>{row.empName}</td>
                      <td>{row.designation}</td>
                      <td>{row.mobile}</td>
                      <td>{row.email}</td>
                      <td>{row.loginBranch}</td>
                      <td>{row.userStatus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="deposit-overview-next-row" style={{ marginTop: '24px' }}>
              <button
                type="button"
                className="action-button primary"
                onClick={() => onPageChange('product-submodules', 'Product & Parameters')}
              >
                NEXT
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Submodule Landing Page (Level 1: Main Submodule Boxes)
  if (page === 'product-submodules') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle="Product & Parameters" {...headerProps} />
        <section className="work-area module-landing">
          <h1>Product & Parameters</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {productMainModules.map((item) => (
              <button
                className="module-box"
                key={item.name}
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

  // Level 2: User Module Submodules (4 boxes)
  if (page === 'product-user-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'User Module'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>User Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {productUserSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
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

  // Level 2: Share Module Submodules (3 boxes)
  if (page === 'product-share-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'Share Module'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>Share Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {productShareSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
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

  // Level 2: Parameters Module Submodules (4 boxes)
  if (page === 'product-parameters-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'Parameters Module'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>Parameters Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {productParametersSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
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

  // Level 2: Bank Module Submodules (2 boxes)
  if (page === 'product-bank-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'Bank Module'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>Bank Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {productBankSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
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

  // 1. User Creation (Slides 5 & 6)
  if (page === 'product-user-creation' || page === 'product-user-creation-limits') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'User Creation'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="User Creation tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            Basic Info
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Transaction Limit
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Tab 0: Basic Info (Slide 5) - Strict Left, Middle, Right PPT arrangement */}
            {activeTab === 0 && (
              <div className="product-form-container">
                <div className="user-creation-grid">
                  {/* Row 1: Employee ID | (empty) | Effective Date */}
                  <div className="product-field">
                    <label htmlFor="uc-empid">Employee ID</label>
                    <input id="uc-empid" type="text" placeholder="Emp ID" />
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-effdate">Effective Date</label>
                    <input id="uc-effdate" type="date" />
                  </div>

                  {/* Row 2: Employee Name (4 boxes spanning cols 1-2) | Date of Birth */}
                  <div className="product-field" style={{ gridColumn: '1 / span 2' }}>
                    <label htmlFor="uc-empname">Employee Name</label>
                    <div className="multi-input-row uc-name-row">
                      <select id="uc-empname" className="prefix-select" defaultValue="Shri">
                        <option>Shri</option>
                        <option>Smt</option>
                        <option>Kum</option>
                        <option>Dr</option>
                      </select>
                      <input type="text" placeholder="First Name" />
                      <input type="text" placeholder="Middle Name" />
                      <input type="text" placeholder="Last Name" />
                    </div>
                  </div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-dob">Date of Birth</label>
                    <input id="uc-dob" type="date" />
                  </div>

                  {/* Row 3: Mobile Number | (empty) | Employee Email ID */}
                  <div className="product-field">
                    <label htmlFor="uc-mobile">Mobile Number</label>
                    <input id="uc-mobile" type="text" placeholder="Mobile Number" />
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-email">Employee Email ID</label>
                    <input id="uc-email" type="email" placeholder="official@bank.com" />
                  </div>

                  {/* Row 4: User Name | (empty) | Display Name */}
                  <div className="product-field">
                    <label htmlFor="uc-username">User Name</label>
                    <input id="uc-username" type="text" placeholder="Username" />
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-displayname">Display Name</label>
                    <input id="uc-displayname" type="text" placeholder="Display Name" />
                  </div>

                  {/* Row 5: Designation | (empty) | CTS Role */}
                  <div className="product-field">
                    <label htmlFor="uc-desig">Designation</label>
                    <select id="uc-desig" defaultValue="Branch Manager">
                      <option>Branch Manager</option>
                      <option>Assistant Manager</option>
                      <option>Officer</option>
                      <option>Clerk</option>
                      <option>Cashier</option>
                      <option>System Administrator</option>
                    </select>
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-ctsrole">CTS Role</label>
                    <div className="multi-input-row">
                      <select id="uc-ctsrole" defaultValue="Maker">
                        <option>Maker</option>
                        <option>Checker</option>
                        <option>Supervisor</option>
                      </select>
                      <span className="ppt-inline-hint">Maker / Checker</span>
                    </div>
                  </div>

                  {/* Row 6: Login Branch | (empty) | Multi Branch Access */}
                  <div className="product-field">
                    <label htmlFor="uc-loginbranch">Login Branch</label>
                    <select id="uc-loginbranch" defaultValue="001">
                      <option value="001">001 - Head Office</option>
                      <option value="002">002 - City Branch</option>
                      <option value="003">003 - Suburban Branch</option>
                    </select>
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-multibranch">Multi Branch Access</label>
                    <div className="multi-input-row">
                      <select id="uc-multibranch" defaultValue="No">
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>

                  {/* Row 7: User Role | (empty) | No of Bad Login */}
                  <div className="product-field">
                    <label htmlFor="uc-userrole">User Role</label>
                    <div className="multi-input-row">
                      <select id="uc-userrole" defaultValue="Bank User">
                        <option>Bank User</option>
                        <option>System Admin</option>
                        <option>Officer</option>
                        <option>Manager</option>
                      </select>
                      <span className="ppt-inline-hint">Bank User / System Admin</span>
                    </div>
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-badlogin">No of Bad Login</label>
                    <input id="uc-badlogin" type="number" defaultValue="3" min="1" max="10" />
                  </div>

                  {/* Row 8: AML Role | (empty) | HNW Account Access */}
                  <div className="product-field">
                    <label htmlFor="uc-amlrole">AML Role</label>
                    <select id="uc-amlrole" defaultValue="Officer">
                      <option>Officer</option>
                      <option>Manager</option>
                      <option>Admin</option>
                    </select>
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-hnwaccess">HNW Account Access</label>
                    <div className="multi-input-row">
                      <select id="uc-hnwaccess" defaultValue="No">
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>

                  {/* Row 9: Cashier | Cash Account (3 boxes) | Status */}
                  <div className="product-field">
                    <label htmlFor="uc-cashier">Cashier</label>
                    <div className="multi-input-row">
                      <select id="uc-cashier" defaultValue="No">
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="uc-cashacc">Cash Account</label>
                    <div className="multi-input-row" id="uc-cashacc">
                      <input type="text" placeholder="GL" className="input-code-sm" />
                      <input type="text" placeholder="Branch" className="input-code-sm" />
                      <input type="text" placeholder="Account" className="input-code-md" />
                    </div>
                  </div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-status">Status</label>
                    <select id="uc-status" defaultValue="Active">
                      <option>Active</option>
                      <option>Suspended</option>
                      <option>Disabled</option>
                    </select>
                  </div>

                  {/* Row 10: In-Operative Date | (empty) | Operative from */}
                  <div className="product-field">
                    <label htmlFor="uc-inopdate">In-Operative Date</label>
                    <input id="uc-inopdate" type="date" />
                  </div>
                  <div></div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-opfrom">Operative from</label>
                    <input id="uc-opfrom" type="date" />
                  </div>

                  {/* Row 11: Login Time from | Login Time to | Logon on Holidays */}
                  <div className="product-field">
                    <label htmlFor="uc-logfrom">Login Time from</label>
                    <input id="uc-logfrom" type="time" defaultValue="09:00" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="uc-logto">Login Time to</label>
                    <input id="uc-logto" type="time" defaultValue="18:30" />
                  </div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-holidaylogin">Logon on Holidays</label>
                    <div className="multi-input-row">
                      <select id="uc-holidaylogin" defaultValue="No">
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>

                  {/* Row 12: 2-F-Authentication | Authentication Type | Allow back dated entry */}
                  <div className="product-field">
                    <label htmlFor="uc-2fa">2-F-Authentication</label>
                    <div className="multi-input-row">
                      <select id="uc-2fa" defaultValue="Yes">
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="uc-authtype">Authentication Type</label>
                    <select id="uc-authtype" defaultValue="SMS OTP">
                      <option>SMS OTP</option>
                      <option>Email OTP</option>
                      <option>Hard Token</option>
                      <option>Biometric</option>
                    </select>
                  </div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-backdate">Allow back dated entry</label>
                    <div className="multi-input-row">
                      <select id="uc-backdate" defaultValue="No">
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>

                  {/* Row 13: Customer ID | Staff Restrictions | Checker Access to Creation */}
                  <div className="product-field">
                    <label htmlFor="uc-custid">Customer ID</label>
                    <input id="uc-custid" type="text" placeholder="Customer ID" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="uc-staffrest">Staff Restrictions</label>
                    <div className="multi-input-row">
                      <select id="uc-staffrest" defaultValue="No">
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>
                  <div className="product-field uc-right">
                    <label htmlFor="uc-checkeraccess">Checker Access to Creation</label>
                    <div className="multi-input-row">
                      <select id="uc-checkeraccess" defaultValue="No">
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                      <span className="ppt-inline-hint">Yes/No</span>
                    </div>
                  </div>
                </div>

                {/* OK button inside the form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 1: Transaction Limit (Slide 6) with No of Authorisation column */}
            {activeTab === 1 && (
              <div className="product-form-container">
                <div className="centered-table-box w-640">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '130px' }}>Particulars</th>
                        <th style={{ width: '180px' }}>Maximum Amount of Debit</th>
                        <th style={{ width: '180px' }}>Maximum Amount of Credit</th>
                        <th style={{ width: '150px' }}>No of Authorisation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Cash</td>
                        <td><input type="number" placeholder="Debit Limit" /></td>
                        <td><input type="number" placeholder="Credit Limit" /></td>
                        <td><input type="number" defaultValue="1" min="1" max="5" /></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Transfer</td>
                        <td><input type="number" placeholder="Debit Limit" /></td>
                        <td><input type="number" placeholder="Credit Limit" /></td>
                        <td><input type="number" defaultValue="1" min="1" max="5" /></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Clearing</td>
                        <td><input type="number" placeholder="Debit Limit" /></td>
                        <td><input type="number" placeholder="Credit Limit" /></td>
                        <td><input type="number" defaultValue="1" min="1" max="5" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* OK button inside the form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Submit and Cancel buttons below the form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 2. User Password Maintenance (Slide 6)
  if (page === 'product-user-password') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'User Password Maintenance'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Form Container matching Slide 6 */}
            <div className="product-form-container form-content-spaced-top">
              {/* Row 1: User ID (2 boxes) | Effective Date */}
              <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                <div className="product-field wide-label">
                  <label htmlFor="upm-userid">User ID</label>
                  <div className="multi-input-row">
                    <input id="upm-userid" type="text" placeholder="ID" className="input-code-sm" />
                    <input type="text" placeholder="User Name" style={{ flex: 1, minWidth: '180px' }} />
                  </div>
                </div>
                <div className="product-field wide-label">
                  <label htmlFor="upm-effdate">Effective Date</label>
                  <input id="upm-effdate" type="date" />
                </div>
              </div>

              {/* Row 2: Create Password | Confirm Password */}
              <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                <div className="product-field wide-label">
                  <label htmlFor="upm-createpass">Create Password</label>
                  <input id="upm-createpass" type="password" placeholder="New Password" />
                </div>
                <div className="product-field wide-label">
                  <label htmlFor="upm-confirmpass">Confirm Password</label>
                  <input id="upm-confirmpass" type="password" placeholder="Confirm Password" />
                </div>
              </div>

              {/* Row 3: Password Created on | Next Password Change Date */}
              <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                <div className="product-field wide-label">
                  <label htmlFor="upm-createdon">Password Created on</label>
                  <input id="upm-createdon" type="date" />
                </div>
                <div className="product-field wide-label">
                  <label htmlFor="upm-nextchange">Next Password Change Date</label>
                  <input id="upm-nextchange" type="date" />
                </div>
              </div>

              {/* Row 4: No of Wrong Password */}
              <div className="product-grid-2" style={{ marginBottom: '20px' }}>
                <div className="product-field wide-label">
                  <label htmlFor="upm-wrongpass">No of Wrong Password</label>
                  <input id="upm-wrongpass" type="number" defaultValue="3" min="1" max="10" />
                </div>
                <div></div>
              </div>

              {/* Centered Password Policy Box matching Slide 6 */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <div className="password-policy-card" style={{ width: '360px', border: '1.5px solid #1f4e78' }}>
                  <h3>Password Policy</h3>
                  <ul style={{ color: '#d92d20' }}>
                    <li>User ID and Password cannot be same</li>
                    <li>Minimum Password Length should be 8 characters</li>
                    <li>Password Length cannot be more than 25 characters</li>
                    <li>
                      Password should contain :
                      <ul style={{ marginTop: '6px', paddingLeft: '18px', color: '#d92d20' }}>
                        <li>the use of both upper-case and lower-case letters</li>
                        <li>inclusion of one or more numerical digits</li>
                        <li>inclusion of special characters, such as @, #, $</li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>

              {/* OK button inside form at bottom-left */}
              <div className="deposit-screen-actions">
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
              </div>
            </div>

            {/* Submit & Cancel buttons below form at bottom-left */}
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 3. User Maintenance - Basic Info (Slide 7) & Transaction Limit (Slide 5)
  if (page === 'product-user-maintenance' || page === 'product-user-maintenance-basic' || page === 'product-user-maintenance-limits') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'User Maintenance'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="User Maintenance tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            Basic Info
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Transaction Limit
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {activeTab === 0 && (
              <div className="product-form-container">
                {/* Top Row: Effective Date on Right */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '12px' }}>
                  <div className="product-field" style={{ width: '280px' }}>
                    <label htmlFor="um-effdate">Effective Date</label>
                    <input id="um-effdate" type="date" />
                  </div>
                </div>

                {/* Row 1: User ID (2 boxes) | Status (Right) */}
                <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                  <div className="product-field">
                    <label htmlFor="um-userid">User ID</label>
                    <div className="multi-input-row">
                      <input id="um-userid" type="text" placeholder="ID" className="input-code-sm" />
                      <input type="text" placeholder="User Name" style={{ flex: 1, minWidth: '180px' }} />
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-status">Status</label>
                    <select id="um-status" defaultValue="Active">
                      <option>Active</option>
                      <option>Suspended</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: Designation | Valid upto | Reason */}
                <div className="product-grid-3" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="um-desig">Designation</label>
                    <select id="um-desig" defaultValue="Branch Manager">
                      <option>Branch Manager</option>
                      <option>Assistant Manager</option>
                      <option>Officer</option>
                      <option>Clerk</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-valid2">Valid upto</label>
                    <input id="um-valid2" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-reason2">Reason</label>
                    <input id="um-reason2" type="text" placeholder="Reason" />
                  </div>
                </div>

                {/* Row 3: User Role | Valid upto | Reason */}
                <div className="product-grid-3" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="um-role">User Role</label>
                    <select id="um-role" defaultValue="Bank User">
                      <option>Bank User</option>
                      <option>Officer</option>
                      <option>Manager</option>
                      <option>Admin</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-valid1">Valid upto</label>
                    <input id="um-valid1" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-reason1">Reason</label>
                    <input id="um-reason1" type="text" placeholder="Reason" />
                  </div>
                </div>

                {/* Row 4: Status | Valid upto | Reason */}
                <div className="product-grid-3" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="um-status2">Status</label>
                    <select id="um-status2" defaultValue="Active">
                      <option>Active</option>
                      <option>Suspended</option>
                      <option>Disabled</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-valid3">Valid upto</label>
                    <input id="um-valid3" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-reason3">Reason</label>
                    <input id="um-reason3" type="text" placeholder="Reason" />
                  </div>
                </div>

                {/* Row 5: Sanctioning Authority & Sanctioned Date */}
                <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                  <div className="product-field">
                    <label htmlFor="um-sancauth">Sanctioning Authority</label>
                    <input id="um-sancauth" type="text" placeholder="Sanctioning Authority" style={{ maxWidth: '260px' }} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="um-sancdate">Sanctioned Date</label>
                    <input id="um-sancdate" type="date" />
                  </div>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div className="product-form-container">
                <div className="centered-table-box w-640">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '130px' }}>Particulars</th>
                        <th style={{ width: '180px' }}>Maximum Amount of Debit</th>
                        <th style={{ width: '180px' }}>Maximum Amount of Credit</th>
                        <th style={{ width: '150px' }}>No of Authorisation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Cash</td>
                        <td><input type="number" placeholder="Debit Limit" /></td>
                        <td><input type="number" placeholder="Credit Limit" /></td>
                        <td><input type="number" defaultValue="1" min="1" max="5" /></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Transfer</td>
                        <td><input type="number" placeholder="Debit Limit" /></td>
                        <td><input type="number" placeholder="Credit Limit" /></td>
                        <td><input type="number" defaultValue="1" min="1" max="5" /></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Clearing</td>
                        <td><input type="number" placeholder="Debit Limit" /></td>
                        <td><input type="number" placeholder="Credit Limit" /></td>
                        <td><input type="number" defaultValue="1" min="1" max="5" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Submit & Cancel buttons below form at bottom-left */}
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 4. Designation Wise Role Maintenance (Slide 8)
  if (page === 'product-designation-role') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Designation wise Role Maintenance'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container form-content-spaced-top">
              {/* Row: Designation Code (2 boxes) & Status */}
              <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="dr-code">Designation Code</label>
                  <div className="multi-input-row">
                    <input id="dr-code" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="Designation Name" style={{ flex: 1, minWidth: '150px' }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="dr-status">Status</label>
                  <select id="dr-status" defaultValue="Active">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              {/* User Role */}
              <div className="product-grid-1" style={{ maxWidth: '420px', marginBottom: '16px' }}>
                <div className="product-field">
                  <label htmlFor="dr-role">User Role</label>
                  <select id="dr-role" defaultValue="Bank User">
                    <option>Bank User</option>
                    <option>Officer</option>
                    <option>Branch Manager</option>
                    <option>System Administrator</option>
                  </select>
                </div>
              </div>

              {/* Centered Role & Permission Checkboxes box matching Slide 9 */}
              <div className="permissions-bordered-box">
                <label className="permission-checkbox-item">
                  <input type="checkbox" defaultChecked />
                  Create
                </label>
                <label className="permission-checkbox-item">
                  <input type="checkbox" defaultChecked />
                  Modify
                </label>
                <label className="permission-checkbox-item">
                  <input type="checkbox" defaultChecked />
                  View
                </label>
                <label className="permission-checkbox-item">
                  <input type="checkbox" />
                  Authorise
                </label>
                <label className="permission-checkbox-item">
                  <input type="checkbox" />
                  Delete
                </label>
              </div>

              {/* OK button inside form at bottom-left */}
              <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
            </div>

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 5. Cheque Truncation System (Slide 10)
  if (page === 'product-cts') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Cheque Truncation System'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container form-content-spaced-top">
              {/* Row: MICR Code & Effective Date */}
              <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="cts-micr">MICR Code</label>
                  <div className="multi-input-row" id="cts-micr">
                    <input type="text" placeholder="City" className="input-code-sm" />
                    <input type="text" placeholder="Bank" className="input-code-sm" />
                    <input type="text" placeholder="Branch" className="input-code-sm" />
                    <input type="text" placeholder="Bank / Branch Name" style={{ flex: 1, minWidth: '140px' }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="cts-effdate">Effective Date</label>
                  <input id="cts-effdate" type="date" />
                </div>
              </div>

              {/* Row 2: Session Cycle */}
              <div className="product-grid-1" style={{ maxWidth: '520px', marginBottom: '8px' }}>
                <div className="product-field wide-label">
                  <label htmlFor="cts-session">Session Cycle</label>
                  <select id="cts-session" defaultValue="Morning Cycle 01">
                    <option>Morning Cycle 01</option>
                    <option>Afternoon Cycle 02</option>
                    <option>Evening Cycle 03</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Inward Contra Account */}
              <div className="product-grid-1" style={{ maxWidth: '640px', marginBottom: '8px' }}>
                <div className="product-field wide-label">
                  <label htmlFor="cts-inward">Inward Contra Account</label>
                  <div className="multi-input-row" id="cts-inward">
                    <input type="text" placeholder="Branch" className="input-code-sm" />
                    <input type="text" placeholder="GL" className="input-code-md" />
                    <input type="text" placeholder="Account" className="input-code-lg" />
                    <input type="text" placeholder="Sfx" className="input-code-sm" />
                  </div>
                </div>
              </div>

              {/* Row 4: Outward Contra Account */}
              <div className="product-grid-1" style={{ maxWidth: '640px', marginBottom: '8px' }}>
                <div className="product-field wide-label">
                  <label htmlFor="cts-outward">Outward Contra Account</label>
                  <div className="multi-input-row" id="cts-outward">
                    <input type="text" placeholder="Branch" className="input-code-sm" />
                    <input type="text" placeholder="GL" className="input-code-md" />
                    <input type="text" placeholder="Account" className="input-code-lg" />
                    <input type="text" placeholder="Sfx" className="input-code-sm" />
                  </div>
                </div>
              </div>

              {/* OK button inside form at bottom-left */}
              <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
            </div>

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 6. Share Parameter (Slide 10)
  if (page === 'product-share-param') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Share Parameter'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container form-content-spaced-top">
              {/* Row 1: Share Product Code (2 boxes) | Status */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-prodcode">Share Product Code</label>
                  <div className="multi-input-row">
                    <input id="sp-prodcode" type="text" placeholder="Code" style={{ width: '75px', flex: '0 0 75px' }} />
                    <input type="text" placeholder="Product Description" style={{ maxWidth: '340px', flex: 1 }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="sp-status">Status</label>
                  <select id="sp-status" defaultValue="Active" style={{ maxWidth: '175px' }}>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Share Min. Amount | Share Max. Amount */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-minamt">Share Min. Amount</label>
                  <input id="sp-minamt" type="number" placeholder="Min Amount" style={{ maxWidth: '175px' }} />
                </div>
                <div className="product-field">
                  <label htmlFor="sp-maxamt">Share Max. Amount</label>
                  <input id="sp-maxamt" type="number" placeholder="Max Amount" style={{ maxWidth: '175px' }} />
                </div>
              </div>

              {/* Row 3: Share Min. Age | Share Max. Age */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-minage">Share Min. Age</label>
                  <input id="sp-minage" type="number" placeholder="Min Age" style={{ maxWidth: '175px' }} />
                </div>
                <div className="product-field">
                  <label htmlFor="sp-maxage">Share Max. Age</label>
                  <input id="sp-maxage" type="number" placeholder="Max Age" style={{ maxWidth: '175px' }} />
                </div>
              </div>

              {/* Row 4: Dividend Payable | Dividend % */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-divpay">Dividend Payable</label>
                  <div className="multi-input-row">
                    <input id="sp-divpay" type="text" style={{ width: '139px' }} />
                    <select aria-label="Dividend Payable Yes or No" defaultValue="Yes" style={{ width: '64px' }}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="sp-div">Dividend %</label>
                  <input id="sp-div" type="number" step="0.01" placeholder="Dividend %" style={{ width: '139px' }} />
                </div>
              </div>

              {/* Row 5: Lock in Period | Partial Surrender Allowed */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-lockin">Lock in Period</label>
                  <div className="multi-input-row">
                    <input id="sp-lockin" type="number" placeholder="Period" style={{ width: '139px' }} />
                    <span className="suffix-unit">mths</span>
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="sp-partial">Partial Surrender Allowed</label>
                  <div className="multi-input-row">
                    <input id="sp-partial-val" type="text" style={{ width: '139px' }} />
                    <select id="sp-partial" defaultValue="No" style={{ width: '64px' }}>
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 6: Min period dividend payable | Face Value */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-mindiv">Min period dividend payable</label>
                  <div className="multi-input-row">
                    <input id="sp-mindiv" type="text" style={{ width: '139px' }} />
                    <select aria-label="Min period dividend payable Yes or No" defaultValue="Yes" style={{ width: '64px' }}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="sp-faceval">Face Value</label>
                  <input id="sp-faceval" type="number" placeholder="Face Value" style={{ width: '139px' }} />
                </div>
              </div>

              {/* Row 7: Share Application A/c ID | Last Dividend Applied upto */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-appac">Share Application A/c ID</label>
                  <input id="sp-appac" type="text" style={{ width: '139px' }} />
                </div>
                <div className="product-field">
                  <label htmlFor="sp-lastdiv">Last Dividend Applied upto</label>
                  <input id="sp-lastdiv" type="date" style={{ width: '139px' }} />
                </div>
              </div>

              {/* Row 8: Share Capital A/c ID | Application Fees */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="sp-capac">Share Capital A/c ID</label>
                  <input id="sp-capac" type="text" style={{ width: '139px' }} />
                </div>
                <div className="product-field">
                  <label htmlFor="sp-appfee">Application Fees</label>
                  <input id="sp-appfee" type="number" style={{ width: '139px' }} />
                </div>
              </div>

              {/* Row 9: Application Fees A/c ID */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="sp-appfeeac">Application Fees A/c ID</label>
                  <input id="sp-appfeeac" type="text" style={{ width: '139px' }} />
                </div>
                <div></div>
              </div>

              {/* OK button inside form at bottom-left */}
              <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
            </div>

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 7. Share Member Master (Slide 11 & Screenshot 3)
  if (page === 'product-share-member') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Share Member Master'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container">
              {/* Row 1: Customer No & Effective Date */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-custno">Customer No</label>
                  <input id="sm-custno" type="text" placeholder="Customer No" style={{ maxWidth: '175px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-effdate">Effective Date</label>
                  <input id="sm-effdate" type="date" style={{ maxWidth: '175px' }} />
                </div>
              </div>

              {/* Row 2: Name spanning 4 compact boxes (Prefix + First + Middle + Last) */}
              <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-name">Name</label>
                  <div className="multi-input-row" style={{ maxWidth: '580px' }}>
                    <select id="sm-name" className="prefix-select" defaultValue="Shri" style={{ width: '58px', flex: '0 0 58px' }}>
                      <option>Shri</option>
                      <option>Smt</option>
                      <option>Kum</option>
                      <option>Dr</option>
                    </select>
                    <input type="text" placeholder="First Name" style={{ maxWidth: '165px' }} />
                    <input type="text" placeholder="Middle Name" style={{ maxWidth: '165px' }} />
                    <input type="text" placeholder="Last Name" style={{ maxWidth: '165px' }} />
                  </div>
                </div>
              </div>

              {/* Row 3: Membership Type | Member Status */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-memtype">Membership Type</label>
                  <select id="sm-memtype" defaultValue="Regular Member" style={{ maxWidth: '175px' }}>
                    <option>Regular Member</option>
                    <option>Nominal Member</option>
                    <option>Associate Member</option>
                  </select>
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-status">Member Status</label>
                  <select id="sm-status" defaultValue="Active" style={{ maxWidth: '175px' }}>
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Suspended</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Date of Birth | Age | Customer Branch */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px 142px' }}>
                    <label htmlFor="sm-dob">Date of Birth</label>
                    <input id="sm-dob" type="date" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '38px 60px' }}>
                    <label htmlFor="sm-age">Age</label>
                    <input id="sm-age" type="number" placeholder="Age" />
                  </div>
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-cbranch">Customer Branch</label>
                  <select id="sm-cbranch" defaultValue="001" style={{ maxWidth: '142px' }}>
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
              </div>

              {/* Row 5: PAN No | Aadhar No */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-pan">PAN No</label>
                  <input id="sm-pan" type="text" placeholder="PAN Number" maxLength="10" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-aadhar">Aadhar No</label>
                  <input id="sm-aadhar" type="text" placeholder="Aadhar Number" maxLength="12" style={{ maxWidth: '142px' }} />
                </div>
              </div>

              {/* Row 6: Purpose | Membership Date */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-purpose">Purpose</label>
                  <input id="sm-purpose" type="text" placeholder="Purpose" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-memdate">Membership Date</label>
                  <input id="sm-memdate" type="date" style={{ maxWidth: '142px' }} />
                </div>
              </div>

              {/* Row 7: Mailing Address | No of Shares */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-address">Mailing Address</label>
                  <input id="sm-address" type="text" placeholder="Mailing Address" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-noshares">No of Shares</label>
                  <input id="sm-noshares" type="number" placeholder="No of Shares" style={{ maxWidth: '142px' }} />
                </div>
              </div>

              {/* Row 8: Last Div. Paid on | Shares Amount */}
              <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-lastdiv">Last Div. Paid on</label>
                  <input id="sm-lastdiv" type="date" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sm-shramt">Shares Amount</label>
                  <input id="sm-shramt" type="number" placeholder="Shares Amount" style={{ maxWidth: '142px' }} />
                </div>
              </div>

              {/* Nominee Details Table (Slide 11) */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', marginTop: '8px', marginBottom: '6px' }}>
                <div></div>
                <h3 style={{ margin: 0, fontSize: '12px', color: '#111', fontWeight: 700, textAlign: 'center' }}>Nominee Details</h3>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="product-btn-sm" type="button" onClick={handleAddNominee}>Add Nominee</button>
                </div>
              </div>

              <div className="product-table-wrapper">
                <table className="product-table">
                  <thead>
                    <tr>
                      <th style={{ width: '40px', textAlign: 'center' }}>Sr</th>
                      <th style={{ width: '110px' }}>Particulars</th>
                      <th style={{ width: '120px' }}>Customer No</th>
                      <th>Name</th>
                      <th style={{ width: '110px' }}>Relation</th>
                      <th>Place</th>
                      <th style={{ width: '80px' }}>% of Share</th>
                      <th>Document Name</th>
                      <th style={{ width: '130px' }}>Document Upload</th>
                      <th style={{ width: '50px', textAlign: 'center' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nomineeRows.map((nom, idx) => (
                      <tr key={nom.id}>
                        <td style={{ textAlign: 'center', fontWeight: 600 }}>{idx + 1}</td>
                        <td><input type="text" defaultValue={nom.particulars} placeholder="Particulars" /></td>
                        <td><input type="text" defaultValue={nom.custNo} placeholder="Cust No" /></td>
                        <td><input type="text" defaultValue={nom.name} placeholder="Nominee Name" /></td>
                        <td>
                          <select defaultValue={nom.relation}>
                            <option>Spouse</option>
                            <option>Son</option>
                            <option>Daughter</option>
                            <option>Father</option>
                            <option>Mother</option>
                            <option>Other</option>
                          </select>
                        </td>
                        <td><input type="text" defaultValue={nom.place} placeholder="Place" /></td>
                        <td><input type="number" defaultValue={nom.share} placeholder="%" /></td>
                        <td><input type="text" defaultValue={nom.docName} placeholder="Doc Name" /></td>
                        <td>
                          <input type="file" style={{ fontSize: '10px', height: 'auto', padding: '2px' }} />
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <button
                            className="table-icon-btn delete-icon-btn"
                            type="button"
                            title="Delete nominee"
                            aria-label="Delete nominee"
                            onClick={() => handleDeleteNominee(nom.id)}
                          >
                            <TrashIcon />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* OK button inside form at bottom-left */}
              <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
            </div>

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 8. Share Application Master (Slide 12)
  if (page === 'product-share-app') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Share Application Master'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container form-content-spaced-top">
              {/* Row 1: Application No & Effective Date */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-appno">Application No.</label>
                  <input id="sa-appno" type="text" placeholder="Application No." style={{ maxWidth: '175px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-effdate">Effective Date</label>
                  <input id="sa-effdate" type="date" style={{ maxWidth: '175px' }} />
                </div>
              </div>

              {/* Row 2: Application Type | Branch */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-apptype">Application Type</label>
                  <select id="sa-apptype" defaultValue="New Share Application" style={{ maxWidth: '144px' }}>
                    <option>New Share Application</option>
                    <option>Additional Shares</option>
                    <option>Transfer of Shares</option>
                  </select>
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-branch">Branch</label>
                  <select id="sa-branch" defaultValue="001" style={{ maxWidth: '142px' }}>
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Customer No | Membership No | Member Status */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px 142px' }}>
                    <label htmlFor="sa-custno">Customer No</label>
                    <input id="sa-custno" type="text" placeholder="Customer No" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '100px 142px' }}>
                    <label htmlFor="sa-memno">Membership No</label>
                    <input id="sa-memno" type="text" placeholder="Membership No" />
                  </div>
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-status">Member Status</label>
                  <select id="sa-status" defaultValue="Approved" style={{ maxWidth: '142px' }}>
                    <option>Approved</option>
                    <option>Pending</option>
                    <option>Rejected</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Member Date (right) / Member Name (wide) | Customer Branch */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-name">Member Name</label>
                  <input id="sa-name" type="text" placeholder="Member Name" style={{ maxWidth: '446px' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="sa-memdate">Member Date</label>
                    <input id="sa-memdate" type="date" style={{ maxWidth: '142px' }} />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="sa-cbranch">Customer Branch</label>
                    <input id="sa-cbranch" type="text" placeholder="Customer Branch" style={{ maxWidth: '142px' }} />
                  </div>
                </div>
              </div>

              {/* Row 5: No. of Shares | Face Value */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-shares">No. of Shares</label>
                  <input id="sa-shares" type="number" placeholder="No. of Shares" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-faceval">Face Value</label>
                  <input id="sa-faceval" type="number" placeholder="Face Value" style={{ maxWidth: '142px' }} />
                </div>
              </div>

              {/* Row 6: Meeting Date | Shares Amount */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-meetdate">Meeting Date</label>
                  <input id="sa-meetdate" type="date" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-shramt">Shares Amount</label>
                  <input id="sa-shramt" type="number" placeholder="Shares Amount" style={{ maxWidth: '142px' }} />
                </div>
              </div>

              {/* Row 7: Allotment Date | Purpose of Shares */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-allotdate">Allotment Date</label>
                  <input id="sa-allotdate" type="date" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-purpose">Purpose of Shares</label>
                  <input id="sa-purpose" type="text" placeholder="Purpose of Shares" style={{ maxWidth: '142px' }} />
                </div>
              </div>

              {/* Row 8: Certificate No | Voting Rights */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-certno">Certificate No</label>
                  <input id="sa-certno" type="text" placeholder="Certificate No" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-voting">Voting Rights</label>
                  <div className="multi-input-row">
                    <input id="sa-voting" type="text" style={{ width: '139px' }} />
                    <select aria-label="Voting Rights Yes or No" defaultValue="Yes" style={{ width: '67px' }}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 9: Staff Indicator + Employee ID | Designation */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px 214px' }}>
                    <label htmlFor="sa-staff">Staff Indicator</label>
                    <div className="multi-input-row">
                      <input id="sa-staff" type="text" style={{ width: '142px' }} />
                      <select aria-label="Staff Indicator Yes or No" defaultValue="No" style={{ width: '67px' }}>
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                    </div>
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '90px 139px' }}>
                    <label htmlFor="sa-empid">Employee ID</label>
                    <input id="sa-empid" type="text" />
                  </div>
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-desig">Designation</label>
                  <input id="sa-desig" type="text" style={{ maxWidth: '139px' }} />
                </div>
              </div>

              {/* Row 10: Date of Birth + Age | Customer Type */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px 142px' }}>
                    <label htmlFor="sa-dob">Date of Birth</label>
                    <input id="sa-dob" type="date" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '38px 60px' }}>
                    <label htmlFor="sa-age">Age</label>
                    <input id="sa-age" type="number" />
                  </div>
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-ctype">Customer Type</label>
                  <input id="sa-ctype" type="text" style={{ maxWidth: '139px' }} />
                </div>
              </div>

              {/* Row 11: Ref A/c ID | Dividend Credit A/c ID */}
              <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-refac">Ref A/c ID</label>
                  <input id="sa-refac" type="text" style={{ maxWidth: '142px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                  <label htmlFor="sa-divac">Dividend Credit A/c ID</label>
                  <input id="sa-divac" type="text" style={{ maxWidth: '139px' }} />
                </div>
              </div>

              {/* OK button inside form at bottom-left */}
              <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
            </div>

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 9. Cash Parameters (Slide 18)
  if (page === 'product-cash-param') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Cash Parameters'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container form-content-spaced-top">
              <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                <div className="product-field" style={{ gridTemplateColumns: '160px minmax(0, 1fr)' }}>
                  <label htmlFor="csh-prodcode">Cash Product Code</label>
                  <input id="csh-prodcode" type="text" style={{ width: '149px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '160px minmax(0, 1fr)' }}>
                  <label htmlFor="csh-transit">Cash Transit A/c ID</label>
                  <input id="csh-transit" type="text" style={{ width: '149px' }} />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '160px minmax(0, 1fr)' }}>
                  <label htmlFor="csh-atmac">ATM A/c ID</label>
                  <input id="csh-atmac" type="text" style={{ width: '149px' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', marginTop: '16px', marginBottom: '8px' }}>
                <div>
                  <button className="ppt-btn" type="button" onClick={() => handleAction('Add New')}>Add New</button>
                </div>
                <strong style={{ fontSize: '13px', color: '#173d66' }}>Cash Retention Limit</strong>
                <div />
              </div>

              <div className="product-table-wrapper">
                <table className="product-table">
                  <thead>
                    <tr>
                      <th>Branch</th>
                      <th>Vault Limit</th>
                      <th>Counter Limit</th>
                      <th>ATM Limit</th>
                      <th>Total Limit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5, 6].map((idx) => (
                      <tr key={idx}>
                        <td><input aria-label={`Branch row ${idx}`} /></td>
                        <td><input aria-label={`Vault Limit row ${idx}`} /></td>
                        <td><input aria-label={`Counter Limit row ${idx}`} /></td>
                        <td><input aria-label={`ATM Limit row ${idx}`} /></td>
                        <td><input aria-label={`Total Limit row ${idx}`} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 10. Product Master (Slide 15)
  if (page === 'product-product-master' || page === 'product-product-master-limit') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Product Master'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Product Master tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            Basic Info
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Limit
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Tab 0: Basic Info (Slide 15) */}
            {activeTab === 0 && (
              <div className="product-form-container product-master-form">
                {/* Row 1: Product Code (2 boxes) | Effective Date */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="pm-prodcode">Product Code</label>
                  <div className="multi-input-row">
                    <input id="pm-prodcode" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="Product Description" style={{ flex: 1, minWidth: '160px' }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="pm-effdate">Effective Date</label>
                  <input id="pm-effdate" type="date" />
                </div>
              </div>

              {/* Row 2: Module Code | Product Status */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="pm-modcode">Module Code</label>
                  <select id="pm-modcode" defaultValue="SBA">
                    <option value="SBA">SBA - Savings</option>
                    <option value="CA">CA - Current</option>
                    <option value="CCA">CCA - Cash Credit</option>
                    <option value="ODA">ODA - Overdraft</option>
                    <option value="LOAN">LOAN - Term Loan</option>
                    <option value="TDA">TDA - Term Deposit</option>
                    <option value="RDA">RDA - Recurring Deposit</option>
                    <option value="IOA">IOA - Internal Office</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="pm-status">Product Status</label>
                  <select id="pm-status" defaultValue="Active">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              {/* Row 3: GL Category | GL Balance */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="pm-glcat">GL Category</label>
                  <select id="pm-glcat" defaultValue="Asset">
                    <option>Asset</option>
                    <option>Liability</option>
                    <option>Income</option>
                    <option>Expense</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="pm-glbal">GL Balance</label>
                  <input id="pm-glbal" type="number" placeholder="GL Balance" />
                </div>
              </div>

              {/* Row 4: Allow Account | Base CCY */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="pm-allowacc">Allow Account</label>
                  <select id="pm-allowacc" defaultValue="Yes">
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="pm-ccy">Base CCY</label>
                  <select id="pm-ccy" defaultValue="INR">
                    <option>INR</option>
                    <option>USD</option>
                    <option>EUR</option>
                  </select>
                </div>
              </div>

              {/* Row 5: Customer / Internal | Allow back dated period entry */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="pm-custinternal">Customer / Internal</label>
                  <select id="pm-custinternal" defaultValue="Customer">
                    <option>Customer</option>
                    <option>Internal</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="pm-backdate">Allow back dated period entry</label>
                  <select id="pm-backdate" defaultValue="No">
                    <option>No</option>
                    <option>Yes</option>
                  </select>
                </div>
              </div>

              {/* Row 6: Auto Gen A/c No | Reconciliation required */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="pm-autogen">Auto Gen A/c No</label>
                  <select id="pm-autogen" defaultValue="Yes">
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="pm-recon">Reconciliation required</label>
                  <select id="pm-recon" defaultValue="Yes">
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
              </div>

              {/* Row 7: GL Type (Left) */}
              <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                <div className="product-field">
                  <label htmlFor="pm-gltype">GL Type</label>
                  <select id="pm-gltype" defaultValue="Balance Sheet">
                    <option>Balance Sheet</option>
                    <option>Profit & Loss</option>
                  </select>
                </div>
                <div></div>
              </div>

              {/* Row 8: No of Authorisation (Left) */}
              <div className="product-grid-2" style={{ marginBottom: '14px' }}>
                <div className="product-field">
                  <label htmlFor="pm-authno">No of Authorisation</label>
                  <input id="pm-authno" type="number" defaultValue="1" min="1" max="5" />
                </div>
                <div></div>
              </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 1: Limit (Slide 15) */}
            {activeTab === 1 && (
              <div className="product-form-container product-master-form">
                {/* Row 1: EMI Date Fixed (Yes / No) | Product Status */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="pml-emifixed">EMI Date Fixed</label>
                    <select id="pml-emifixed" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="pml-status">Product Status</label>
                    <select id="pml-status" defaultValue="Active">
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: GL Category | GL Balance */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="pml-glcat">GL Category</label>
                    <select id="pml-glcat" defaultValue="Asset">
                      <option>Asset</option>
                      <option>Liability</option>
                      <option>Income</option>
                      <option>Expense</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="pml-glbal">GL Balance</label>
                    <input id="pml-glbal" type="number" placeholder="GL Balance" />
                  </div>
                </div>

                {/* Row 3: Allow Account | Base CCY */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="pml-allowacc">Allow Account</label>
                    <select id="pml-allowacc" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="pml-ccy">Base CCY</label>
                    <select id="pml-ccy" defaultValue="INR">
                      <option>INR</option>
                      <option>USD</option>
                      <option>EUR</option>
                    </select>
                  </div>
                </div>

                {/* Row 4: Customer / Internal | Allow back dated period entry */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="pml-custinternal">Customer / Internal</label>
                    <select id="pml-custinternal" defaultValue="Customer">
                      <option>Customer</option>
                      <option>Internal</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="pml-backdate">Allow back dated period entry</label>
                    <select id="pml-backdate" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Auto Gen A/c No | Reconciliation required */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="pml-autogen">Auto Gen A/c No</label>
                    <select id="pml-autogen" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="pml-recon">Reconciliation required</label>
                    <select id="pml-recon" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>

                {/* Row 6: GL Type (Left) */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="pml-gltype">GL Type</label>
                    <select id="pml-gltype" defaultValue="Balance Sheet">
                      <option>Balance Sheet</option>
                      <option>Profit & Loss</option>
                    </select>
                  </div>
                  <div></div>
                </div>

                {/* Row 7: No of Authorisation (Left) */}
                <div className="product-grid-2" style={{ marginBottom: '14px' }}>
                  <div className="product-field">
                    <label htmlFor="pml-authno">No of Authorisation</label>
                    <input id="pml-authno" type="number" defaultValue="1" min="1" max="5" />
                  </div>
                  <div></div>
                </div>

                {/* Full-width Branch Table (Slide 15) */}
                <div className="product-table-wrapper" style={{ marginTop: '12px' }}>
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '60px', textAlign: 'center' }}>Sr</th>
                        <th>Branch</th>
                        <th style={{ width: '220px' }}>Last A/c No</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ textAlign: 'center' }}>1</td>
                        <td>001 - Head Office Main Branch</td>
                        <td><input type="text" placeholder="Last A/c No" /></td>
                      </tr>
                      <tr>
                        <td style={{ textAlign: 'center' }}>2</td>
                        <td>002 - City Commercial Branch</td>
                        <td><input type="text" placeholder="Last A/c No" /></td>
                      </tr>
                      <tr>
                        <td style={{ textAlign: 'center' }}>3</td>
                        <td>003 - Suburban Retail Branch</td>
                        <td><input type="text" placeholder="Last A/c No" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 11. Scheme Parameter (Slides 16–20)
  if (page === 'product-scheme-param' || page === 'product-scheme-basic' || page === 'product-scheme-mapping' || page === 'product-scheme-limit' || page === 'product-scheme-recovery' || page === 'product-scheme-int-chrgs') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Scheme Parameter'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Scheme Parameter tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            Basic Info
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Account Mapping
          </button>
          <button
            className={`tab-button ${activeTab === 2 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(2)}
          >
            Limit
          </button>
          <button
            className={`tab-button ${activeTab === 3 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(3)}
          >
            Recovery
          </button>
          <button
            className={`tab-button ${activeTab === 4 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(4)}
          >
            Int &amp; Chrgs
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Tab 0: Basic Info (Slide 16) */}
            {activeTab === 0 && (
              <div className="product-form-container">
                {/* Row 1: Scheme Code (2 boxes) | Effective Date */}
                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-code">Scheme Code</label>
                    <div className="multi-input-row">
                      <input id="sc-code" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="Scheme Name" style={{ flex: 1, minWidth: '160px' }} />
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-effdate">Effective Date</label>
                    <input id="sc-effdate" type="date" />
                  </div>
                </div>

                {/* Row 2: Product Code (2 boxes) | Scheme Status */}
                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-prodcode">Product Code</label>
                    <div className="multi-input-row">
                      <input id="sc-prodcode" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="Product Name" style={{ flex: 1, minWidth: '160px' }} />
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-status">Scheme Status</label>
                    <select id="sc-status" defaultValue="Active">
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Allow Sweep | Account Profile Category | Base CCY */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-sweep">Allow Sweep</label>
                    <select id="sc-sweep" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-profcat">Account Profile Category</label>
                    <select id="sc-profcat" defaultValue="Retail Banking">
                      <option>Retail Banking</option>
                      <option>Corporate</option>
                      <option>Priority Sector</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-ccy">Base CCY</label>
                    <select id="sc-ccy" defaultValue="INR">
                      <option>INR</option>
                      <option>USD</option>
                      <option>EUR</option>
                    </select>
                  </div>
                </div>

                {/* Row 4: Customer Type | Scheme Trf Allowed | Pre-Mature Closure Allowed */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-custtype">Customer Type</label>
                    <select id="sc-custtype" defaultValue="Individual">
                      <option>Individual</option>
                      <option>Corporate</option>
                      <option>Senior Citizen</option>
                      <option>Staff</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-trfallw">Scheme Trf Allowed</label>
                    <select id="sc-trfallw" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-premature">Pre-Mature Closure Allowed</label>
                    <select id="sc-premature" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>

                {/* Row 5: Cheque Book | Cheque Book Charges | Interest After Maturity */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-chqbook">Cheque Book</label>
                    <select id="sc-chqbook" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-chqcharges">Cheque Book Charges</label>
                    <select id="sc-chqcharges" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-intmat">Interest After Maturity</label>
                    <select id="sc-intmat" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                {/* Row 6: Min Period Interest | Minimum Tenure | Maximum Tenure */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-minperint">Min Period Interest</label>
                    <input id="sc-minperint" type="number" placeholder="Min Period" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-mintenure">Minimum Tenure</label>
                    <input id="sc-mintenure" type="number" placeholder="Min Tenure" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-maxtenure">Maximum Tenure</label>
                    <input id="sc-maxtenure" type="number" placeholder="Max Tenure" />
                  </div>
                </div>

                {/* Row 7: Interest Calculation | Interest Frequency | Interest Withdrawal */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-intcalc">Interest Calculation</label>
                    <select id="sc-intcalc" defaultValue="Daily Balance">
                      <option>Daily Balance</option>
                      <option>Monthly Minimum</option>
                      <option>Simple Interest</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-intfreq">Interest Frequency</label>
                    <select id="sc-intfreq" defaultValue="Quarterly">
                      <option>Monthly</option>
                      <option>Quarterly</option>
                      <option>Half Yearly</option>
                      <option>Yearly</option>
                      <option>On Maturity</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-intwithdr">Interest Withdrawal</label>
                    <select id="sc-intwithdr" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>

                {/* Row 8: TDS % (No PAN) | TDS % (PAN) | TOD Charges */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-tdsnopan">TDS % (No PAN)</label>
                    <input id="sc-tdsnopan" type="number" step="0.1" defaultValue="20" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-tdspan">TDS % (PAN)</label>
                    <input id="sc-tdspan" type="number" step="0.1" defaultValue="10" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-todcharges">TOD Charges</label>
                    <select id="sc-todcharges" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                {/* Row 9: Auto Renewal | Backdated Renewal upto | Backdated Reciept Open */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-autorenew">Auto Renewal</label>
                    <select id="sc-autorenew" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-backrenew">Backdated Renewal upto</label>
                    <div className="multi-input-row">
                      <input id="sc-backrenew" type="number" placeholder="days" />
                      <span className="suffix-unit">days</span>
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-backrec">Backdated Reciept Open</label>
                    <div className="multi-input-row">
                      <input id="sc-backrec" type="number" placeholder="days" />
                      <span className="suffix-unit">days</span>
                    </div>
                  </div>
                </div>

                {/* Row 10: From Age Group | To Age Group | Rounding Off */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-fromage">From Age Group</label>
                    <input id="sc-fromage" type="number" placeholder="From Age" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-toage">To Age Group</label>
                    <input id="sc-toage" type="number" placeholder="To Age" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-roundoff">Rounding Off</label>
                    <select id="sc-roundoff" defaultValue="Nearest Rupee">
                      <option>Nearest Rupee</option>
                      <option>Round Up</option>
                      <option>Round Down</option>
                    </select>
                  </div>
                </div>

                {/* Row 11: Margin Rate Editable | Minimum Amount | Maximum Amount */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-marginrate">Margin Rate Editable</label>
                    <select id="sc-marginrate" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-minamt">Minimum Amount</label>
                    <input id="sc-minamt" type="number" placeholder="Min Amount" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-maxamt">Maximum Amount</label>
                    <input id="sc-maxamt" type="number" placeholder="Max Amount" />
                  </div>
                </div>

                {/* Row 12: Auto Closure of FD | RD Delay Instal Chrgs | Cheque Book Stock Concept */}
                <div className="product-grid-3" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-autoclose">Auto Closure of FD</label>
                    <select id="sc-autoclose" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-rddelay">RD Delay Instal Chrgs</label>
                    <select id="sc-rddelay" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-chqstock">Cheque Book Stock Concept</label>
                    <select id="sc-chqstock" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>

                {/* Row 13: Staff Account | EMI Fixed Date | Interest Accrual */}
                <div className="product-grid-3" style={{ marginBottom: '14px' }}>
                  <div className="product-field">
                    <label htmlFor="sc-staffacc">Staff Account</label>
                    <select id="sc-staffacc" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-emifixed">EMI Fixed Date</label>
                    <select id="sc-emifixed" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="sc-intaccrual">Interest Accrual</label>
                    <select id="sc-intaccrual" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 1: Account Mapping (Slide 17) */}
            {activeTab === 1 && (
              <div className="product-form-container">
                {/* Row 0: Scheme Code (2 boxes) & Effective Date */}
                <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '160px minmax(0, 1fr)' }}>
                    <label htmlFor="am-schemecode">Scheme Code</label>
                    <div className="multi-input-row">
                      <input id="am-schemecode" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="Scheme Name" style={{ flex: 1, minWidth: '150px' }} />
                    </div>
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '160px minmax(0, 1fr)' }}>
                    <label htmlFor="am-effdate">Effective Date</label>
                    <input id="am-effdate" type="date" style={{ maxWidth: '220px' }} />
                  </div>
                </div>

                {/* 2-Column Exact PPT Pairs (Slide 16) */}
                {/* Row 1: Interest on Principal | Penal Charges on Principal Demand */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-chk1">Interest on Principal</label>
                    <select id="am-chk1" defaultValue="Yes"><option>Yes</option><option>No</option></select>
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-chk2">Penal Charges on Principal Demand</label>
                    <select id="am-chk2" defaultValue="Yes"><option>Yes</option><option>No</option></select>
                  </div>
                </div>

                {/* Row 2: Penal Charges on Interest | Late Payment Fee for delayed payment */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-chk3">Penal Charges on Interest</label>
                    <select id="am-chk3" defaultValue="Yes"><option>Yes</option><option>No</option></select>
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-chk4">Late Payment Fee for delayed payment</label>
                    <select id="am-chk4" defaultValue="Yes"><option>Yes</option><option>No</option></select>
                  </div>
                </div>

                {/* Row 3: Int. Debit A/c ID | Account Renewal Charges */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-intdr">Int. Debit A/c ID</label>
                    <div className="multi-input-row">
                      <input id="am-intdr" type="text" placeholder="A/c ID" className="input-code-sm" />
                      <input type="text" placeholder="Account Name" style={{ flex: 1, minWidth: '140px' }} />
                    </div>
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-chk5">Account Renewal Charges</label>
                    <select id="am-chk5" defaultValue="No"><option>Yes</option><option>No</option></select>
                  </div>
                </div>

                {/* Row 4: Int. Credit A/c ID | Adhoc Limit Charges */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-intcr">Int. Credit A/c ID</label>
                    <div className="multi-input-row">
                      <input id="am-intcr" type="text" placeholder="A/c ID" className="input-code-sm" />
                      <input type="text" placeholder="Account Name" style={{ flex: 1, minWidth: '140px' }} />
                    </div>
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-chk6">Adhoc Limit Charges</label>
                    <select id="am-chk6" defaultValue="No"><option>Yes</option><option>No</option></select>
                  </div>
                </div>

                {/* Row 5: NPA Int. Debit A/c ID | Inspection Charges */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-npadr">NPA Int. Debit A/c ID</label>
                    <div className="multi-input-row">
                      <input id="am-npadr" type="text" placeholder="A/c ID" className="input-code-sm" />
                      <input type="text" placeholder="Account Name" style={{ flex: 1, minWidth: '140px' }} />
                    </div>
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-chk7">Inspection Charges</label>
                    <select id="am-chk7" defaultValue="No"><option>Yes</option><option>No</option></select>
                  </div>
                </div>

                {/* Row 6: NPA Int. Credit A/c ID | Valuation Charges */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-npacr">NPA Int. Credit A/c ID</label>
                    <div className="multi-input-row">
                      <input id="am-npacr" type="text" placeholder="A/c ID" className="input-code-sm" />
                      <input type="text" placeholder="Account Name" style={{ flex: 1, minWidth: '140px' }} />
                    </div>
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-chk8">Valuation Charges</label>
                    <select id="am-chk8" defaultValue="No"><option>Yes</option><option>No</option></select>
                  </div>
                </div>

                {/* Row 7: Penal Charge A/c ID | CIBIL Charges */}
                <div className="account-mapping-grid" style={{ marginBottom: '10px' }}>
                  <div className="left-field">
                    <label htmlFor="am-penal">Penal Charge A/c ID</label>
                    <div className="multi-input-row">
                      <input id="am-penal" type="text" placeholder="A/c ID" className="input-code-sm" />
                      <input type="text" placeholder="Account Name" style={{ flex: 1, minWidth: '140px' }} />
                    </div>
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-chk9">CIBIL Charges</label>
                    <select id="am-chk9" defaultValue="No"><option>Yes</option><option>No</option></select>
                  </div>
                </div>

                {/* Row 7b: TDS Credit A/c ID */}
                <div className="account-mapping-grid" style={{ marginBottom: '10px' }}>
                  <div className="left-field">
                    <label htmlFor="am-tdscr">TDS Credit A/c ID</label>
                    <div className="multi-input-row">
                      <input id="am-tdscr" type="text" placeholder="A/c ID" className="input-code-sm" />
                      <input type="text" placeholder="Account Name" style={{ flex: 1, minWidth: '140px' }} />
                    </div>
                  </div>
                  <div />
                </div>

                {/* Row 8: Last Interest Calculated Date | Next Interest Calculation Date */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-lastint">Last Interest Calculated Date</label>
                    <input id="am-lastint" type="date" style={{ maxWidth: '180px' }} />
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-nextint">Next Interest Calculation Date</label>
                    <input id="am-nextint" type="date" style={{ maxWidth: '180px' }} />
                  </div>
                </div>

                {/* Row 9: Last TOD Int Calculated Date | Next TOD Int Calculation Date */}
                <div className="account-mapping-grid">
                  <div className="left-field">
                    <label htmlFor="am-lasttod">Last TOD Int Calculated Date</label>
                    <input id="am-lasttod" type="date" style={{ maxWidth: '180px' }} />
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-nexttod">Next TOD Int Calculation Date</label>
                    <input id="am-nexttod" type="date" style={{ maxWidth: '180px' }} />
                  </div>
                </div>

                {/* Row 10: Last Penal Chrgs Calculated Date | Next Penal Charges Calculation Date */}
                <div className="account-mapping-grid" style={{ marginBottom: '14px' }}>
                  <div className="left-field">
                    <label htmlFor="am-lastpenal">Last Penal Chrgs Calculated Date</label>
                    <input id="am-lastpenal" type="date" style={{ maxWidth: '180px' }} />
                  </div>
                  <div className="right-field">
                    <label htmlFor="am-nextpenal">Next Penal Charges Calculation Date</label>
                    <input id="am-nextpenal" type="date" style={{ maxWidth: '180px' }} />
                  </div>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 2: Limit (Slide 18) */}
            {activeTab === 2 && (
              <div className="product-form-container">
                {/* Unified 4-Column Limits Table (Slide 17) */}
                <div className="centered-table-box w-750">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '220px' }}>Particulars</th>
                        <th style={{ width: '140px' }}>Limit (Rs)</th>
                        <th style={{ width: '220px' }}>Particulars</th>
                        <th style={{ width: '140px' }}>Limit (Rs)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Cash Limit Exception (Dr)</td>
                        <td><input type="number" placeholder="Amount" /></td>
                        <td style={{ fontWeight: 600 }}>Cash Limit Exception (Cr)</td>
                        <td><input type="number" placeholder="Amount" /></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Clearing Exception Limit (Dr)</td>
                        <td><input type="number" placeholder="Amount" /></td>
                        <td style={{ fontWeight: 600 }}>Clearing Exception Limit (Cr)</td>
                        <td><input type="number" placeholder="Amount" /></td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Transfer Exception Limit (Dr)</td>
                        <td><input type="number" placeholder="Amount" /></td>
                        <td style={{ fontWeight: 600 }}>Transfer Exception Limit (Cr)</td>
                        <td><input type="number" placeholder="Amount" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Periods below table (Slide 17) */}
                <div className="product-grid-2" style={{ marginTop: '16px' }}>
                  <div className="product-field">
                    <label htmlFor="scl-newop">New to Operative period</label>
                    <div className="multi-input-row">
                      <input id="scl-newop" type="number" placeholder="Months" />
                      <span className="suffix-unit">mths</span>
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="scl-inop">Account In-Operative period</label>
                    <div className="multi-input-row">
                      <input id="scl-inop" type="number" placeholder="Months" />
                      <span className="suffix-unit">mths</span>
                    </div>
                  </div>
                </div>

                <div className="product-grid-2">
                  <div className="product-field">
                    <label htmlFor="scl-trfdeaf">Account Trf to Deaf period</label>
                    <div className="multi-input-row">
                      <input id="scl-trfdeaf" type="number" placeholder="Months" />
                      <span className="suffix-unit">mths</span>
                    </div>
                  </div>
                  <div></div>
                </div>

                <div className="product-grid-1" style={{ maxWidth: '640px', marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="scl-deafprod">Trf to Deaf Product</label>
                    <div className="multi-input-row" id="scl-deafprod">
                      <input type="text" placeholder="Branch" className="input-code-sm" />
                      <input type="text" placeholder="GL" className="input-code-sm" />
                      <input type="text" placeholder="Product" className="input-code-md" />
                      <input type="text" placeholder="Description" style={{ flex: 1, minWidth: '160px' }} />
                    </div>
                  </div>
                </div>

                <div className="product-grid-1" style={{ maxWidth: '640px' }}>
                  <div className="product-field">
                    <label htmlFor="scl-deafrec">Deaf Recovery Account</label>
                    <div className="multi-input-row" id="scl-deafrec">
                      <input type="text" placeholder="Branch" className="input-code-sm" />
                      <input type="text" placeholder="GL" className="input-code-sm" />
                      <input type="text" placeholder="Account" className="input-code-md" />
                      <input type="text" placeholder="Account Name" style={{ flex: 1, minWidth: '160px' }} />
                    </div>
                  </div>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 3: Recovery (Slide 19) */}
            {activeTab === 3 && (
              <div className="product-form-container">
                <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '8px' }}>
                  <button className="product-btn-sm" type="button" onClick={handleAddRecoveryRow}>Add Rows</button>
                </div>
                <div className="product-table-wrapper" style={{ marginBottom: '18px' }}>
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '45px', textAlign: 'center' }}>Sr</th>
                        <th style={{ width: '180px' }}>Standard Accounts</th>
                        <th>Activity</th>
                        <th style={{ width: '80px', textAlign: 'center' }}>Order</th>
                        <th>Remarks</th>
                        <th style={{ width: '60px', textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recoveryRows.map((row, idx) => (
                        <tr key={row.id}>
                          <td style={{ textAlign: 'center', fontWeight: 600 }}>{idx + 1}</td>
                          <td>
                            <select defaultValue={row.classif}>
                              <option>Standard</option>
                              <option>Special Mention</option>
                            </select>
                          </td>
                          <td><input type="text" defaultValue={row.act} placeholder="Recovery Action" /></td>
                          <td><input type="number" defaultValue={idx + 1} style={{ textAlign: 'center' }} /></td>
                          <td><input type="text" defaultValue={row.rem} placeholder="Remarks" /></td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              className="table-icon-btn delete-icon-btn"
                              type="button"
                              title="Delete recovery row"
                              aria-label="Delete recovery row"
                              onClick={() => handleDeleteRecoveryRow(row.id)}
                            >
                              <TrashIcon />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '8px' }}>
                  <button className="product-btn-sm" type="button" onClick={handleAddSubStandardRecoveryRow}>Add Rows</button>
                </div>
                <div className="product-table-wrapper">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '45px', textAlign: 'center' }}>Sr</th>
                        <th style={{ width: '180px' }}>Sub-Standard Accounts</th>
                        <th>Activity</th>
                        <th style={{ width: '80px', textAlign: 'center' }}>Order</th>
                        <th>Remarks</th>
                        <th style={{ width: '60px', textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subStandardRecoveryRows.map((row, idx) => (
                        <tr key={row.id}>
                          <td style={{ textAlign: 'center', fontWeight: 600 }}>{idx + 1}</td>
                          <td>
                            <select defaultValue={row.classif}>
                              <option>Sub-Standard</option>
                              <option>Doubtful 1</option>
                              <option>Doubtful 2</option>
                              <option>Loss Asset</option>
                            </select>
                          </td>
                          <td><input type="text" defaultValue={row.act} placeholder="Recovery Action" /></td>
                          <td><input type="number" defaultValue={idx + 1} style={{ textAlign: 'center' }} /></td>
                          <td><input type="text" defaultValue={row.rem} placeholder="Remarks" /></td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              className="table-icon-btn delete-icon-btn"
                              type="button"
                              title="Delete recovery row"
                              aria-label="Delete recovery row"
                              onClick={() => handleDeleteSubStandardRecoveryRow(row.id)}
                            >
                              <TrashIcon />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 4: Int & Chrgs (Slide 20) */}
            {activeTab === 4 && (
              <div className="product-form-container">
                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="ic-lds">Limit Dropping Scheme</label>
                    <select id="ic-lds" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="ic-ldsmths">Period</label>
                    <div className="multi-input-row">
                      <input id="ic-ldsmths" type="number" placeholder="Months" />
                      <span className="suffix-unit">mths</span>
                    </div>
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="ic-intcalc">Interest Calculation</label>
                    <select id="ic-intcalc" defaultValue="Daily Balance">
                      <option>Daily Balance</option>
                      <option>Monthly Minimum</option>
                      <option>Simple Interest</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="ic-plr">PLR Link</label>
                    <select id="ic-plr" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="ic-intfreq">Interest Frequency</label>
                    <select id="ic-intfreq" defaultValue="Monthly">
                      <option>Monthly</option>
                      <option>Quarterly</option>
                      <option>Half Yearly</option>
                      <option>Yearly</option>
                    </select>
                  </div>
                  <div></div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="ic-tod">TOD Charges</label>
                    <select id="ic-tod" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div></div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="ic-intaccrual">Interest Accrual</label>
                    <select id="ic-intaccrual" defaultValue="Yes">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div></div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '14px' }}>
                  <div className="product-field">
                    <label htmlFor="ic-intfunded">Interest Funded</label>
                    <select id="ic-intfunded" defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                  <div></div>
                </div>

                <div className="product-table-wrapper">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '50px', textAlign: 'center' }}>Sr</th>
                        <th style={{ width: '160px' }}>Charges Code</th>
                        <th>Charges Description</th>
                        <th style={{ width: '120px' }}>Charge [Y/N]</th>
                        <th>Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {intChargesRows.map((row, idx) => (
                        <tr key={row.id}>
                          <td style={{ textAlign: 'center', fontWeight: 600 }}>{idx + 1}</td>
                          <td><input type="text" defaultValue={row.code} placeholder="Code" /></td>
                          <td><input type="text" defaultValue={row.desc} placeholder="Description" /></td>
                          <td>
                            <select defaultValue={row.charge}>
                              <option>No</option>
                              <option>Yes</option>
                            </select>
                          </td>
                          <td><input type="text" defaultValue={row.rem} placeholder="Remarks" /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 12. Bank Master (Slides 20–24)
  if (page === 'product-bank-master' || page === 'product-bank-basic' || page === 'product-bank-address' || page === 'product-bank-phone' || page === 'product-bank-accounts' || page === 'product-bank-numgen') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Bank Master'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Bank Master tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            Basic Info
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Address
          </button>
          <button
            className={`tab-button ${activeTab === 2 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(2)}
          >
            Account Details
          </button>
          <button
            className={`tab-button ${activeTab === 3 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(3)}
          >
            Number Generation Concept
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Tab 0: Basic Info (Slide 20) */}
            {activeTab === 0 && (
              <div className="product-form-container">
                {/* Row 1: Bank Code | Bank Type */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-code">Bank Code</label>
                    <input id="bm-code" type="text" placeholder="Bank Code" style={{ maxWidth: '240px' }} />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-type">Bank Type</label>
                    <select id="bm-type" defaultValue="Scheduled Commercial" style={{ maxWidth: '240px' }}>
                      <option>Scheduled Commercial</option>
                      <option>Cooperative Bank</option>
                      <option>Regional Rural</option>
                      <option>Payment Bank</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: Bank Name */}
                <div className="product-grid-1" style={{ marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-name">Bank Name</label>
                    <input id="bm-name" type="text" placeholder="Bank Name" style={{ maxWidth: '620px' }} />
                  </div>
                </div>

                {/* Row 3: RBI License No | License Date */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-lic">RBI License No</label>
                    <input id="bm-lic" type="text" placeholder="License No" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-licdate">License Date</label>
                    <input id="bm-licdate" type="date" />
                  </div>
                </div>

                {/* Row 4: Registration No | Issue Date | Expiry Date */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: '16px', marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-reg">Registration No</label>
                    <input id="bm-reg" type="text" placeholder="Reg No" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-issdate">Issue Date</label>
                    <input id="bm-issdate" type="date" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-expdate">Expiry Date</label>
                    <input id="bm-expdate" type="date" />
                  </div>
                </div>

                {/* Row 5: GST No. | TAN No | PAN No */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: '16px', marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-gst">GST No.</label>
                    <input id="bm-gst" type="text" placeholder="GST No" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-tan">TAN No</label>
                    <input id="bm-tan" type="text" placeholder="TAN No" maxLength="10" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-pan">PAN No</label>
                    <input id="bm-pan" type="text" placeholder="PAN No" maxLength="10" />
                  </div>
                </div>

                {/* Row 6: Base CCY | Add Language | Language Input */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: '16px', marginBottom: '12px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-ccy">Base CCY</label>
                    <select id="bm-ccy" defaultValue="INR">
                      <option>INR</option>
                      <option>USD</option>
                      <option>EUR</option>
                    </select>
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-addlang">Add Language</label>
                    <button id="bm-addlang" className="product-btn-sm" type="button" onClick={() => handleAction('Add Language')}>Add Language</button>
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="bm-langinput">Language Input</label>
                    <input id="bm-langinput" type="text" placeholder="e.g. Hindi, Marathi" />
                  </div>
                </div>

                {/* Row 4: Working hours & Days & Holidays */}
                <div style={{ marginTop: '12px', padding: '12px', background: '#f5f9fc', border: '1px solid #c8d8e4', borderRadius: '4px' }}>
                  <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                    <div className="product-field">
                      <label htmlFor="bm-wk1from">Working from</label>
                      <div className="multi-input-row">
                        <input id="bm-wk1from" type="time" defaultValue="09:30" />
                        <span className="suffix-unit">To</span>
                        <input type="time" defaultValue="16:30" />
                        <span className="suffix-unit">days</span>
                        <input type="number" defaultValue="6" className="input-code-sm" />
                      </div>
                    </div>
                    <div className="product-field">
                      <label htmlFor="bm-wk2from">Working from</label>
                      <div className="multi-input-row">
                        <input id="bm-wk2from" type="time" defaultValue="09:30" />
                        <span className="suffix-unit">To</span>
                        <input type="time" defaultValue="14:00" />
                        <span className="suffix-unit">days</span>
                        <input type="number" defaultValue="5" className="input-code-sm" />
                      </div>
                    </div>
                  </div>

                  <div className="product-grid-1" style={{ marginBottom: '10px' }}>
                    <div className="product-field" style={{ gridTemplateColumns: '120px minmax(0, 1fr)' }}>
                      <label htmlFor="bm-hol1">Holiday on</label>
                      <div className="multi-input-row">
                        <select id="bm-hol1" defaultValue="Sunday">
                          <option>Sunday</option>
                          <option>Saturday</option>
                        </select>
                        <span className="suffix-unit">and</span>
                        <select defaultValue="2nd Saturday">
                          <option>2nd Saturday</option>
                          <option>None</option>
                        </select>
                        <span className="suffix-unit">and</span>
                        <select defaultValue="4th Saturday">
                          <option>4th Saturday</option>
                          <option>None</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Slide 21: NPA Marking & 2FA Authentication */}
                  <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                    <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                      <label htmlFor="bm-npa">NPA Marking</label>
                      <div className="multi-input-row">
                        <select id="bm-npa" defaultValue="Auto">
                          <option>Auto</option>
                          <option>Manual</option>
                        </select>
                        <span className="ppt-inline-hint">Auto / Manual</span>
                      </div>
                    </div>
                    <div></div>
                  </div>
                  <div className="product-grid-2">
                    <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                      <label htmlFor="bm-2fa">2FA Authentication</label>
                      <select id="bm-2fa" defaultValue="Yes">
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                    </div>
                    <div></div>
                  </div>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 1: Address & Phone/Email (Slides 21 & 22) */}
            {activeTab === 1 && (
              <div className="product-form-container">
                {renderAddressSubForm()}
                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 2: Account Details (Slide 23) */}
            {activeTab === 2 && (
              <div className="product-form-container">
                {renderAccountDetailsTable()}
                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 3: Number Generation Concept (Slide 24) */}
            {activeTab === 3 && (
              <div className="product-form-container">
                <div className="numgen-container">
                  <table className="numgen-table">
                    <thead>
                      <tr>
                        <th>Concept Name</th>
                        <th>Account Length</th>
                        <th>Length for</th>
                        <th>Prod Type</th>
                        <th>Length</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="label-col">Customer Account Numbering Concept</td>
                        <td><input type="number" defaultValue="15" /></td>
                        <td><input type="text" defaultValue="SB" /></td>
                        <td><input type="number" defaultValue="15" /></td>
                        <td><input type="text" defaultValue="CA" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Customer Length</td>
                        <td><input type="number" defaultValue="10" /></td>
                        <td><input type="text" defaultValue="CUST" /></td>
                        <td><input type="number" defaultValue="4" /></td>
                        <td><input type="text" defaultValue="GEN" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Internal Office Account Length</td>
                        <td><input type="number" defaultValue="12" /></td>
                        <td><input type="text" defaultValue="IO" /></td>
                        <td><input type="number" defaultValue="4" /></td>
                        <td><input type="text" defaultValue="OFF" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Cash Transaction No Length</td>
                        <td><input type="number" defaultValue="8" /></td>
                        <td><input type="text" defaultValue="CSH" /></td>
                        <td><input type="number" defaultValue="6" /></td>
                        <td><input type="text" defaultValue="TXN" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Transfer Transaction No Length</td>
                        <td><input type="number" defaultValue="8" /></td>
                        <td><input type="text" defaultValue="TRF" /></td>
                        <td><input type="number" defaultValue="1" /></td>
                        <td><input type="text" defaultValue="TXN" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Clearing Transaction No Length</td>
                        <td><input type="number" defaultValue="8" /></td>
                        <td><input type="text" defaultValue="CLG" /></td>
                        <td><input type="number" defaultValue="3" /></td>
                        <td><input type="text" defaultValue="TXN" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Fixed Deposit Account No Length</td>
                        <td><input type="number" defaultValue="15" /></td>
                        <td><input type="text" defaultValue="FD" /></td>
                        <td><input type="number" defaultValue="9" /></td>
                        <td><input type="text" defaultValue="DEP" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Share Members Account No Length</td>
                        <td><input type="number" defaultValue="10" /></td>
                        <td><input type="text" defaultValue="SHR" /></td>
                        <td><input type="number" defaultValue="8" /></td>
                        <td><input type="text" defaultValue="MEM" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Locker Account No Length</td>
                        <td><input type="number" defaultValue="10" /></td>
                        <td><input type="text" defaultValue="LCK" /></td>
                        <td><input type="number" defaultValue="12" /></td>
                        <td><input type="text" defaultValue="ACC" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">Standing Instruction No Length</td>
                        <td><input type="number" defaultValue="8" /></td>
                        <td><input type="text" defaultValue="SI" /></td>
                        <td><input type="number" defaultValue="15" /></td>
                        <td><input type="text" defaultValue="INS" /></td>
                      </tr>
                      <tr>
                        <td className="label-col">UDRN Number Length</td>
                        <td><input type="number" defaultValue="16" /></td>
                        <td><input type="text" defaultValue="UDRN" /></td>
                        <td><input type="number" defaultValue="16" /></td>
                        <td><input type="text" defaultValue="REF" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 13. Branch Master (Slide 25) with Basic Info, Address, and Account Details tabs
  if (page === 'product-branch-master' || page === 'product-branch-basic' || page === 'product-branch-address' || page === 'product-branch-accounts') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Branch Master'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Branch Master tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            Basic Info
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Address
          </button>
          <button
            className={`tab-button ${activeTab === 2 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(2)}
          >
            Account Details
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Tab 0: Basic Info (Slide 25) */}
            {activeTab === 0 && (
              <div className="product-form-container">
                {/* Row 1: Branch Code */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-code">Branch Code</label>
                    <input id="brm-code" type="text" placeholder="Branch Code" style={{ maxWidth: '240px' }} />
                  </div>
                  <div></div>
                </div>

                {/* Row 2: Branch Name */}
                <div className="product-grid-1" style={{ marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-name">Branch Name</label>
                    <input id="brm-name" type="text" placeholder="Branch Name" style={{ maxWidth: '620px' }} />
                  </div>
                </div>

                {/* Row 3: RBI License No | License Date */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-lic">RBI License No</label>
                    <input id="brm-lic" type="text" placeholder="License No" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-licdate">License Date</label>
                    <input id="brm-licdate" type="date" />
                  </div>
                </div>

                {/* Row 4: Registration No | Issue Date | Expiry Date */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', columnGap: '16px', marginBottom: '10px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-reg">Registration No</label>
                    <input id="brm-reg" type="text" placeholder="Reg No" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-issdate">Issue Date</label>
                    <input id="brm-issdate" type="date" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '110px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-expdate">Expiry Date</label>
                    <input id="brm-expdate" type="date" />
                  </div>
                </div>

                {/* Row 5: GST No. | PAN No */}
                <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-gst">GST No.</label>
                    <input id="brm-gst" type="text" placeholder="GST No" />
                  </div>
                  <div className="product-field" style={{ gridTemplateColumns: '140px minmax(0, 1fr)' }}>
                    <label htmlFor="brm-pan">PAN No</label>
                    <input id="brm-pan" type="text" placeholder="PAN No" maxLength="10" />
                  </div>
                </div>

                {/* Row 3: Working hours & Days & Holidays (Slide 25) */}
                <div style={{ marginTop: '14px', padding: '12px', background: '#f5f9fc', border: '1px solid #c8d8e4', borderRadius: '4px' }}>
                  <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                    <div className="product-field">
                      <label htmlFor="brm-wk1from">Working from</label>
                      <div className="multi-input-row">
                        <input id="brm-wk1from" type="time" defaultValue="09:30" />
                        <span className="suffix-unit">To</span>
                        <input type="time" defaultValue="16:30" />
                        <span className="suffix-unit">days</span>
                        <input type="number" defaultValue="6" className="input-code-sm" />
                      </div>
                    </div>
                    <div className="product-field">
                      <label htmlFor="brm-wk2from">Working from</label>
                      <div className="multi-input-row">
                        <input id="brm-wk2from" type="time" defaultValue="09:30" />
                        <span className="suffix-unit">To</span>
                        <input type="time" defaultValue="14:00" />
                        <span className="suffix-unit">days</span>
                        <input type="number" defaultValue="5" className="input-code-sm" />
                      </div>
                    </div>
                  </div>

                  <div className="product-grid-1">
                    <div className="product-field" style={{ gridTemplateColumns: '120px minmax(0, 1fr)' }}>
                      <label htmlFor="brm-hol1">Holiday on</label>
                      <div className="multi-input-row">
                        <select id="brm-hol1" defaultValue="Sunday">
                          <option>Sunday</option>
                          <option>Saturday</option>
                        </select>
                        <span className="suffix-unit">and</span>
                        <select defaultValue="2nd Saturday">
                          <option>2nd Saturday</option>
                          <option>None</option>
                        </select>
                        <span className="suffix-unit">and</span>
                        <select defaultValue="4th Saturday">
                          <option>4th Saturday</option>
                          <option>None</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 1: Address (Added as requested) */}
            {activeTab === 1 && (
              <div className="product-form-container">
                {renderAddressSubForm()}
                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Tab 2: Account Details (Added as requested) */}
            {activeTab === 2 && (
              <div className="product-form-container">
                {renderAccountDetailsTable()}
                {/* OK button inside form at bottom-left */}
                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {/* Submit & Cancel buttons below form at bottom-left */}
            </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 14. Lookup Maintenance (Slide 26) with Basic Info, Address, and Account Details tabs
  if (page === 'product-lookup' || page === 'product-lookup-basic' || page === 'product-lookup-address' || page === 'product-lookup-accounts') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Lookup Maintenance'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Lookup Maintenance tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            Basic Info
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Address
          </button>
          <button
            className={`tab-button ${activeTab === 2 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(2)}
          >
            Account Details
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Tab 0: Basic Info (Slide 26) */}
            {activeTab === 0 && (
              <div className="product-form-container">
                {/* Row 1: Lookup Code | Lookup Description | Status (Slide 25) */}
                <div className="product-grid-3" style={{ marginBottom: '14px' }}>
                  <div className="product-field">
                    <label htmlFor="lk-code">Lookup Code</label>
                    <input id="lk-code" type="text" placeholder="Lookup Code" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lk-desc">Lookup Description</label>
                    <input id="lk-desc" type="text" placeholder="Lookup Description" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lk-status">Status</label>
                    <select id="lk-status" defaultValue="Active">
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '8px' }}>
                  <button className="product-btn-sm" type="button" onClick={handleAddLookupSubType}>Add Sub Type</button>
                </div>

                {/* Centered Table with increased column widths (Slide 26) */}
                <div className="centered-table-box w-640">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '240px' }}>Lookup Sub Type Code</th>
                        <th>Description</th>
                        <th style={{ width: '70px', textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lookupSubTypes.map((sub) => (
                        <tr key={sub.id}>
                          <td><input type="text" defaultValue={sub.code} placeholder="Sub Type Code" /></td>
                          <td><input type="text" defaultValue={sub.desc} placeholder="Description" /></td>
                          <td style={{ textAlign: 'center' }}>
                            <button className="product-btn-sm" type="button" onClick={() => handleDeleteLookupSubType(sub.id)}>Del</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 1: Address (Added as requested) */}
            {activeTab === 1 && (
              <div className="product-form-container">
                {renderAddressSubForm()}
              </div>
            )}

            {/* Tab 2: Account Details (Added as requested) */}
            {activeTab === 2 && (
              <div className="product-form-container">
                {renderAccountDetailsTable()}
              </div>
            )}

            <div className="deposit-screen-actions">
              <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 15. Exception Master (Slides 27 & 28)
  if (page === 'product-exception-master' || page === 'product-exception-create') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Exception Master'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Exception Master tabs">
          <button
            className={`tab-button ${activeTab === 0 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(0)}
          >
            List View
          </button>
          <button
            className={`tab-button ${activeTab === 1 ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab(1)}
          >
            Create New
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {/* Slide 27: List View */}
            {activeTab === 0 ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('View')}>View</button>
                    <label className="inline-checkbox-label">
                      <input type="checkbox" checked={pendingOnly} onChange={(e) => setPendingOnly(e.target.checked)} />
                      Pending for Authorisation
                    </label>
                  </div>
                  <button
                    className="ppt-btn ppt-btn-submit"
                    type="button"
                    onClick={() => setActiveTab(1)}
                  >
                    Create New
                  </button>
                </div>

                <div className="product-table-wrapper">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '40px', textAlign: 'center' }}>Sr</th>
                        <th style={{ width: '60px' }}>Code</th>
                        <th>Description</th>
                        <th style={{ width: '90px' }}>Module Code</th>
                        <th>Module Description</th>
                        <th style={{ width: '100px' }}>Exception Code</th>
                        <th>Exception Description</th>
                        <th style={{ width: '110px', textAlign: 'right' }}>Exception Amount</th>
                        <th style={{ width: '80px', textAlign: 'center' }}>Status</th>
                        <th>Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {exceptionRecords.length === 0 ? (
                        <tr>
                          <td colSpan="10" style={{ textAlign: 'center', padding: '18px', color: '#687884', fontStyle: 'italic' }}>
                            No exception records found. Click &quot;Create New&quot; above to create one.
                          </td>
                        </tr>
                      ) : (
                        exceptionRecords
                          .filter(r => !pendingOnly || r.status === 'Pending')
                          .map((r, idx) => (
                            <tr key={r.id}>
                              <td style={{ textAlign: 'center', fontWeight: 600 }}>{idx + 1}</td>
                              <td style={{ fontWeight: 600, color: '#173d66' }}>{r.code}</td>
                              <td>{r.desc}</td>
                              <td>{r.mcode}</td>
                              <td>{r.mdesc}</td>
                              <td>{r.ecode}</td>
                              <td>{r.edesc}</td>
                              <td style={{ textAlign: 'right', fontWeight: 600 }}>{r.amt ? Number(r.amt).toLocaleString('en-IN') : '-'}</td>
                              <td style={{ textAlign: 'center' }}>
                                <span style={{
                                  padding: '2px 8px',
                                  borderRadius: '3px',
                                  fontSize: '11px',
                                  fontWeight: 600,
                                  background: r.status === 'Approved' ? '#e6f7ec' : '#fff8e6',
                                  color: r.status === 'Approved' ? '#1b7339' : '#b78103'
                                }}>
                                  {r.status}
                                </span>
                              </td>
                              <td>{r.rem}</td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* Slide 28: Create New Exception Form */
              <div className="exception-create-box">


                {/* Row 1: Designation (Left) | Module Type (Right) */}
                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div className="product-field">
                    <label htmlFor="exc-desig">Designation</label>
                    <select id="exc-desig" value={newExcForm.desig} onChange={(e) => setNewExcForm({ ...newExcForm, desig: e.target.value })}>
                      <option>Branch Manager</option>
                      <option>Assistant Manager</option>
                      <option>General Manager</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="exc-modtype">Module Type</label>
                    <select id="exc-modtype" value={newExcForm.modtype} onChange={(e) => setNewExcForm({ ...newExcForm, modtype: e.target.value })}>
                      <option value="CASA">CASA - Current & Savings Account</option>
                      <option value="TDA">TDA - Term Deposit Account</option>
                      <option value="LOAN">LOAN - Term Loan Account</option>
                      <option value="CCA">CCA - Cash Credit Account</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: Exception Code (Left) | Exception Description (Right) */}
                <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                  <div className="product-field">
                    <label htmlFor="exc-code">Exception Code</label>
                    <input id="exc-code" type="text" value={newExcForm.code} placeholder="Code" onChange={(e) => setNewExcForm({ ...newExcForm, code: e.target.value })} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="exc-desc">Exception Description</label>
                    <input id="exc-desc" type="text" value={newExcForm.desc} placeholder="Description" onChange={(e) => setNewExcForm({ ...newExcForm, desc: e.target.value })} />
                  </div>
                </div>

                {/* Row 3: Process Radio */}
                <div className="product-grid-1" style={{ marginBottom: '14px' }}>
                  <div className="product-field wide-label">
                    <label>Process</label>
                    <div style={{ display: 'flex', gap: '24px' }}>
                      <label className="inline-checkbox-label">
                        <input
                          type="radio"
                          name="exc-process"
                          checked={newExcForm.process === 'Manual Process'}
                          onChange={() => setNewExcForm({ ...newExcForm, process: 'Manual Process' })}
                        />
                        Manual Process
                      </label>
                      <label className="inline-checkbox-label">
                        <input
                          type="radio"
                          name="exc-process"
                          checked={newExcForm.process === 'System Process'}
                          onChange={() => setNewExcForm({ ...newExcForm, process: 'System Process' })}
                        />
                        System Process
                      </label>
                    </div>
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                  <div className="product-field wide-label">
                    <label htmlFor="exc-nature">Exception Operational Nature</label>
                    <select id="exc-nature" value={newExcForm.nature} onChange={(e) => setNewExcForm({ ...newExcForm, nature: e.target.value })}>
                      <option>Warning</option>
                      <option>Serious Error</option>
                      <option>Exception</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                  <div className="product-field wide-label">
                    <label htmlFor="exc-acmod">Account Modification</label>
                    <select id="exc-acmod" value={newExcForm.acmod} onChange={(e) => setNewExcForm({ ...newExcForm, acmod: e.target.value })}>
                      <option>Permitted with Sanction</option>
                      <option>Not Permitted</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                  <div className="product-field wide-label">
                    <label htmlFor="exc-authreq">No. of Authorization required</label>
                    <input id="exc-authreq" type="number" value={newExcForm.authreq} min="1" max="5" onChange={(e) => setNewExcForm({ ...newExcForm, authreq: e.target.value })} />
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                  <div className="product-field wide-label">
                    <label htmlFor="exc-excamt">Exception exceeding amount</label>
                    <input id="exc-excamt" type="number" value={newExcForm.excamt} placeholder="Exceeding Amount" onChange={(e) => setNewExcForm({ ...newExcForm, excamt: e.target.value })} />
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                  <div className="product-field wide-label">
                    <label htmlFor="exc-auth">Sanctioning Authority</label>
                    <select id="exc-auth" value={newExcForm.auth} onChange={(e) => setNewExcForm({ ...newExcForm, auth: e.target.value })}>
                      <option>General Manager</option>
                      <option>Branch Manager</option>
                      <option>Board of Directors</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px' }}>
                  <div className="product-field wide-label">
                    <label htmlFor="exc-valtill">Operations Valid till</label>
                    <input id="exc-valtill" type="date" value={newExcForm.valtill} onChange={(e) => setNewExcForm({ ...newExcForm, valtill: e.target.value })} />
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '16px' }}>
                  <div className="product-field wide-label">
                    <label htmlFor="exc-remarks">Remarks</label>
                    <input id="exc-remarks" type="text" value={newExcForm.remarks} placeholder="Remarks" onChange={(e) => setNewExcForm({ ...newExcForm, remarks: e.target.value })} />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '10px' }}>
                  <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={handleCreateException}>Submit</button>
                  <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={() => setActiveTab(0)}>Cancel</button>
                </div>
              </div>
            )}
            <div className="deposit-screen-actions">
              <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={activeTab === 1 ? handleCreateException : () => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={activeTab === 1 ? () => setActiveTab(0) : onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 16. Balance View (Slide 30)
  if (page === 'product-balance-view') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Balance View'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container">
              {/* Top Query Section (Slide 30) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr)', columnGap: '14px', marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="bv-accno">Account No</label>
                  <input id="bv-accno" type="text" placeholder="Account No" />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '70px minmax(0, 1fr)' }}>
                  <label htmlFor="bv-name">Name</label>
                  <input id="bv-name" type="text" placeholder="Account Holder Name" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-status">Account Status</label>
                  <input id="bv-status" type="text" placeholder="Status" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr)', columnGap: '14px', marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="bv-from">From Date</label>
                  <input id="bv-from" type="date" />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '70px minmax(0, 1fr)' }}>
                  <label htmlFor="bv-to">To Date</label>
                  <input id="bv-to" type="date" style={{ maxWidth: '180px' }} />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-custno">Customer No</label>
                  <input id="bv-custno" type="text" placeholder="Customer No" />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Go')}>Go</button>
                <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
              </div>

              {/* Transaction Table (Slide 30) */}
              <div className="product-table-wrapper" style={{ marginBottom: '12px' }}>
                <table className="product-table">
                  <thead>
                    <tr>
                      <th style={{ width: '120px' }}>Date</th>
                      <th>Particulars</th>
                      <th style={{ width: '130px' }}>Cheque No</th>
                      <th style={{ width: '140px', textAlign: 'right' }}>Dr Amount</th>
                      <th style={{ width: '140px', textAlign: 'right' }}>Cr Amount</th>
                      <th style={{ width: '150px', textAlign: 'right' }}>Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4].map((rowIdx) => (
                      <tr key={rowIdx}>
                        <td><input type="text" placeholder="DD-MM-YYYY" /></td>
                        <td><input type="text" placeholder="Particulars" /></td>
                        <td><input type="text" placeholder="Cheque No" /></td>
                        <td><input type="number" placeholder="0.00" style={{ textAlign: 'right' }} /></td>
                        <td><input type="number" placeholder="0.00" style={{ textAlign: 'right' }} /></td>
                        <td><input type="number" placeholder="0.00" style={{ textAlign: 'right' }} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Lower Summary Fields (Slide 30) */}
              <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="bv-clrbal">Clear Balance</label>
                  <input id="bv-clrbal" type="text" readOnly placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-unclrbal">Unclear Balance</label>
                  <input id="bv-unclrbal" type="text" readOnly placeholder="0.00" />
                </div>
              </div>

              <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="bv-opendate">Account Open Date</label>
                  <input id="bv-opendate" type="date" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-modeop">Mode of Operation</label>
                  <input id="bv-modeop" type="text" placeholder="Single / Joint" />
                </div>
              </div>

              <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="bv-frztype">Freeze Type</label>
                  <input id="bv-frztype" type="text" placeholder="None" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-frzreason">Freeze Reason</label>
                  <input id="bv-frzreason" type="text" placeholder="Reason" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="bv-lien">Lien Amount</label>
                  <input id="bv-lien" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-custtype">Customer Type</label>
                  <input id="bv-custtype" type="text" placeholder="Individual" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-pendchg">Pending Charges</label>
                  <div className="multi-input-row">
                    <input id="bv-pendchg" type="number" placeholder="0.00" />
                    <button className="product-btn-sm" type="button" onClick={() => handleAction('Pending Charges Details')}>Details</button>
                  </div>
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="bv-lasttxn">Last Transaction Date</label>
                  <input id="bv-lasttxn" type="date" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-dob">Date of Birth</label>
                  <input id="bv-dob" type="date" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-tds">TDS %</label>
                  <input id="bv-tds" type="number" placeholder="10" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="bv-kyc">KYC Compliant</label>
                  <input id="bv-kyc" type="text" placeholder="Yes" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-staff">Staff Account</label>
                  <input id="bv-staff" type="text" placeholder="No" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-risk">Risk Category</label>
                  <input id="bv-risk" type="text" placeholder="Low" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="bv-occ">Occupation</label>
                  <input id="bv-occ" type="text" placeholder="Occupation" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-income">Source of Income</label>
                  <input id="bv-income" type="text" placeholder="Source of Income" />
                </div>
                <div className="product-field">
                  <label htmlFor="bv-nextkyc">Next KYC Review Date</label>
                  <input id="bv-nextkyc" type="date" />
                </div>
              </div>

              {/* Bottom Action Bar (Slide 30) */}
              <div className="deposit-screen-actions" style={{ flexWrap: 'wrap', gap: '8px' }}>
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Joint Name')}>Joint Name</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Signature')}>Signature</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Address')}>Address</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Contact')}>Contact</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Turnover')}>Turnover</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('360* View')}>360* View</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('MAB')}>MAB</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('CLG Pending')}>CLG Pending</button>
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // 17. Loan Balance View (Slide 31)
  if (page === 'product-loan-balance-view') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Loan Balance View'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            <div className="product-form-container">
              {/* Top Query Section (Slide 31) */}
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr)', columnGap: '14px', marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-accno">Account No</label>
                  <input id="lbv-accno" type="text" placeholder="Account No" />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '70px minmax(0, 1fr)' }}>
                  <label htmlFor="lbv-name">Name</label>
                  <input id="lbv-name" type="text" placeholder="Borrower Name" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-status">Account Status</label>
                  <input id="lbv-status" type="text" placeholder="Status" />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr)', columnGap: '14px', marginBottom: '8px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-from">From Date</label>
                  <input id="lbv-from" type="date" />
                </div>
                <div className="product-field" style={{ gridTemplateColumns: '70px minmax(0, 1fr)' }}>
                  <label htmlFor="lbv-to">To Date</label>
                  <input id="lbv-to" type="date" style={{ maxWidth: '180px' }} />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-custno">Customer No</label>
                  <input id="lbv-custno" type="text" placeholder="Customer No" />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Go')}>Go</button>
                <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
              </div>

              {/* Transaction Table (Slide 31) */}
              <div className="product-table-wrapper" style={{ marginBottom: '12px' }}>
                <table className="product-table">
                  <thead>
                    <tr>
                      <th style={{ width: '120px' }}>Date</th>
                      <th>Particulars</th>
                      <th style={{ width: '130px' }}>Cheque No</th>
                      <th style={{ width: '140px', textAlign: 'right' }}>Dr Amount</th>
                      <th style={{ width: '140px', textAlign: 'right' }}>Cr Amount</th>
                      <th style={{ width: '150px', textAlign: 'right' }}>Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4].map((rowIdx) => (
                      <tr key={rowIdx}>
                        <td><input type="text" placeholder="DD-MM-YYYY" /></td>
                        <td><input type="text" placeholder="Particulars" /></td>
                        <td><input type="text" placeholder="Cheque No" /></td>
                        <td><input type="number" placeholder="0.00" style={{ textAlign: 'right' }} /></td>
                        <td><input type="number" placeholder="0.00" style={{ textAlign: 'right' }} /></td>
                        <td><input type="number" placeholder="0.00" style={{ textAlign: 'right' }} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Lower Summary Fields (Slide 31) */}
              <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-outbal">Outstanding Balance</label>
                  <input id="lbv-outbal" type="text" readOnly placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-unclrbal">Unclear Balance</label>
                  <input id="lbv-unclrbal" type="text" readOnly placeholder="0.00" />
                </div>
              </div>

              <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-opendate">Account Open Date</label>
                  <input id="lbv-opendate" type="date" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-modeop">Mode of Operation</label>
                  <input id="lbv-modeop" type="text" placeholder="Single / Joint" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-sanclimit">Sanctioned Limit</label>
                  <input id="lbv-sanclimit" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-drawlimit">Drawing Limit</label>
                  <input id="lbv-drawlimit" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-intrate">Interest Rate</label>
                  <input id="lbv-intrate" type="number" step="0.01" placeholder="%" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-emi">EMI</label>
                  <input id="lbv-emi" type="text" placeholder="Yes / No" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-emifreq">EMI Frequency</label>
                  <input id="lbv-emifreq" type="text" placeholder="Monthly" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-instamt">Instalment Amount</label>
                  <input id="lbv-instamt" type="number" placeholder="0.00" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-prinout">Principal Outstanding</label>
                  <input id="lbv-prinout" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-intout">Interest Outstanding</label>
                  <input id="lbv-intout" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-expdate">Expiry Date</label>
                  <input id="lbv-expdate" type="date" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-prinovd">Principal Overdue</label>
                  <input id="lbv-prinovd" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-intovd">Interest Overdue</label>
                  <input id="lbv-intovd" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-risk">Risk Category</label>
                  <input id="lbv-risk" type="text" placeholder="Low" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-penal">Penal Charges</label>
                  <input id="lbv-penal" type="number" placeholder="0.00" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-dpd">DPD</label>
                  <input id="lbv-dpd" type="number" placeholder="0" />
                </div>
                <div className="product-field">
                  <label htmlFor="lbv-asset">Asset Classification</label>
                  <input id="lbv-asset" type="text" placeholder="Standard" />
                </div>
              </div>

              <div className="product-grid-3" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="lbv-npaint">NPA Interest</label>
                  <input id="lbv-npaint" type="number" placeholder="0.00" />
                </div>
                <div></div>
                <div></div>
              </div>

              {/* Bottom Action Bar (Slide 31) */}
              <div className="deposit-screen-actions" style={{ flexWrap: 'wrap', gap: '8px' }}>
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Authorised Signatories')}>Authorised Signatories</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Signature')}>Signature</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Address')}>Address</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Contact')}>Contact</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('Turnover')}>Turnover</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('360* View')}>360* View</button>
                <button className="product-btn-sm" type="button" onClick={() => handleAction('CLG Pending')}>CLG Pending</button>
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Extended PPT pages (Slides 12-15 and Locker Module Slides 37-46)
  if (extendedProductPages.has(page)) {
    return (
      <ProductModuleExtensions
        page={page}
        pageTitle={pageTitle}
        onPageChange={onPageChange}
        onBack={onBack}
        headerProps={headerProps}
      />
    )
  }

  // Fallback redirect to product landing
  return (
    <main className="cif-app product-page">
      <BankingHeader pageTitle="Product & Parameters" {...headerProps} />
      <section className="work-area product-work-area">
        <div className="product-form-content">
          <p>Please select a submodule from the Product & Parameters dashboard.</p>
          <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => onPageChange('product-landing', 'Product & Parameters')}>
            Go to Submodules
          </button>
        </div>
      </section>
    </main>
  )
}
