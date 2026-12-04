import { useState } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'
import {
  transactionCashSubmodules,
  transactionTransferSubmodules,
  transactionClearingSubmodules,
} from './customerNavigation.js'
import './ProductModule.css'
import './TransactionModule.css'

const DENOMINATIONS = [
  { key: '500', label: '500', face: 500, avail: 120 },
  { key: '200', label: '200', face: 200, avail: 150 },
  { key: '100', label: '100', face: 100, avail: 240 },
  { key: '50', label: '50', face: 50, avail: 180 },
  { key: '20', label: '20', face: 20, avail: 200 },
  { key: '10', label: '10', face: 10, avail: 300 },
  { key: '5', label: '5', face: 5, avail: 100 },
  { key: '1', label: '1', face: 1, avail: 150 },
  { key: 'coins', label: 'Coins', face: 1, avail: 85 },
  { key: 'soiled', label: 'Soiled Notes', face: 1, avail: 0 },
]

const INITIAL_INWARD_ROWS = [
  { id: 1, branch: '001', accNo: '001010000142', accName: 'Ramesh Kulkarni', instNo: '458921', instDate: '2026-11-25', amount: '24500.00', payee: 'Mahalaxmi Traders' },
  { id: 2, branch: '001', accNo: '001010000289', accName: 'Sneha Deshmukh', instNo: '782104', instDate: '2026-11-25', amount: '12800.00', payee: 'City Power Corp' },
  { id: 3, branch: '002', accNo: '002020000511', accName: 'Apex Enterprises', instNo: '991240', instDate: '2026-11-25', amount: '85000.00', payee: 'Sahyadri Steel' },
]

export default function TransactionModule({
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
  const [activeTab, setActiveTab] = useState(page === 'txn-cash-denomination' ? 1 : 0)
  const [selectedInwardRow, setSelectedInwardRow] = useState(page === 'txn-clearing-image' ? INITIAL_INWARD_ROWS[0] : null)
  const [statusMessage, setStatusMessage] = useState('')
  const [denomCounts, setDenomCounts] = useState({})
  const [neftAmount, setNeftAmount] = useState('')
  const [neftChargesEnabled, setNeftChargesEnabled] = useState('Yes')
  const [overviewEntryDate, setOverviewEntryDate] = useState('')
  const [overviewBranch, setOverviewBranch] = useState('001')
  const [showCreateNewForm, setShowCreateNewForm] = useState(false)
  const [createNewError, setCreateNewError] = useState('')
  const [cpForm, setCpForm] = useState({
    txnNo: '',
    batch: '',
    scroll: '',
    txnStatus: 'Pending',
    branch: '001',
    accBr: '',
    accGl: '',
    accNo: '',
    accName: '',
    activity: 'CP - Cash Payment',
    moduleType: 'SBA',
    postDate: '',
    narrationCode: '',
    narrationDesc: '',
    valueDate: '',
    instType: 'Cheque',
    instNo: '',
    instDate: '',
    amount: '',
    panNo: '',
  })
  const [overviewRows, setOverviewRows] = useState(() =>
    Array.from({ length: 8 }, (_, idx) => ({
      id: idx + 1,
      date: '',
      setNo: '',
      scrollNo: '',
      accountNo: '',
      accountName: '',
      instrumentNo: '',
      drCr: '',
      amount: '',
      particulars: '',
    }))
  )

  if (page !== prevPage) {
    setPrevPage(page)
    setActiveTab(page === 'txn-cash-denomination' ? 1 : 0)
    setSelectedInwardRow(page === 'txn-clearing-image' ? INITIAL_INWARD_ROWS[0] : null)
    setShowCreateNewForm(false)
    setCreateNewError('')
  }

  const handleAction = (label) => {
    setStatusMessage(`Action "${label}" processed successfully.`)
    setTimeout(() => setStatusMessage(''), 3000)
  }

  const updateCount = (scope, key, val) => {
    setDenomCounts((prev) => ({
      ...prev,
      [`${scope}_${key}`]: val,
    }))
  }

  const getCount = (scope, key) => {
    const raw = denomCounts[`${scope}_${key}`]
    return raw === undefined ? '' : raw
  }

  const calcTotal = (scope) =>
    DENOMINATIONS.reduce((sum, d) => {
      const cnt = Number(denomCounts[`${scope}_${d.key}`] || 0)
      return sum + cnt * d.face
    }, 0)

  const headerProps = {
    searchValue,
    searchMessage,
    onSearchChange,
    onSearch,
    onNavigateHome: onBack || onNavigateHome,
  }

  const renderUtilityBar = () => (
    <div className="txn-utility-bar">
      <button className="product-btn-sm" type="button" onClick={() => handleAction('Transaction View')}>Transaction View</button>
      <button className="product-btn-sm" type="button" onClick={() => handleAction('Signature View')}>Signature View</button>
      <button className="product-btn-sm" type="button" onClick={() => handleAction('Joint Names')}>Joint Names</button>
      <button className="product-btn-sm" type="button" onClick={() => handleAction('SOA')}>SOA</button>
      <button className="product-btn-sm" type="button" onClick={() => handleAction('Contact Details')}>Contact Details</button>
      <button className="product-btn-sm" type="button" onClick={() => handleAction('Address Details')}>Address Details</button>
    </div>
  )

  const renderAccountBoxes = (idPrefix) => (
    <div className="multi-input-row" id={idPrefix} style={{ minWidth: 0 }}>
      <input type="text" placeholder="Br" className="input-code-sm" aria-label="Branch Code" />
      <input type="text" placeholder="GL" className="input-code-sm" aria-label="GL Code" />
      <input type="text" placeholder="A/c No" className="input-code-md" aria-label="Account Number" />
      <input type="text" placeholder="Account Holder Name" style={{ flex: 1, minWidth: '100px' }} aria-label="Account Holder Name" />
    </div>
  )

  const renderTopStrip = (idPrefix) => (
    <div className="txn-top-strip">
      <div className="product-field">
        <label htmlFor={`${idPrefix}-txnno`}>Transaction No.</label>
        <input id={`${idPrefix}-txnno`} type="text" placeholder="Txn No." className="txn-w-md" />
      </div>
      <div className="product-field">
        <label htmlFor={`${idPrefix}-batch`}>Batch / Scroll No</label>
        <div className="multi-input-row">
          <input id={`${idPrefix}-batch`} type="text" placeholder="Batch" className="input-code-sm" />
          <input type="text" placeholder="Scroll" className="input-code-sm" />
        </div>
      </div>
      <div className="product-field">
        <label htmlFor={`${idPrefix}-tstatus`}>Transaction Status</label>
        <select id={`${idPrefix}-tstatus`} defaultValue="Pending">
          <option>Pending</option>
          <option>Entered</option>
          <option>Authorised</option>
        </select>
      </div>
      <div className="product-field">
        <label htmlFor={`${idPrefix}-branch`}>Branch</label>
        <select id={`${idPrefix}-branch`} defaultValue="001">
          <option value="001">001 - Head Office</option>
          <option value="002">002 - City Branch</option>
        </select>
      </div>
    </div>
  )

  // Transaction Page 1: Transaction Module Overview (CASH / TRANSFER / CLEARING + Ledger Table)
  if (page === 'txn-landing') {
    const overviewCards = [
      { key: 'cash', title: 'CASH', targetPage: 'txn-cash-landing', targetTitle: 'Cash Transaction' },
      { key: 'transfer', title: 'TRANSFER', targetPage: 'txn-transfer-landing', targetTitle: 'Transfer Transaction' },
      { key: 'clearing', title: 'CLEARING', targetPage: 'txn-clearing-landing', targetTitle: 'Clearing' },
    ]

    const openCreateNewForm = () => {
      setCreateNewError('')
      setActiveTab(0)
      setCpForm({
        txnNo: '',
        batch: '',
        scroll: '',
        txnStatus: 'Pending',
        branch: overviewBranch || '001',
        accBr: '',
        accGl: '',
        accNo: '',
        accName: '',
        activity: 'CP - Cash Payment',
        moduleType: 'SBA',
        postDate: overviewEntryDate || new Date().toISOString().slice(0, 10),
        narrationCode: '',
        narrationDesc: '',
        valueDate: overviewEntryDate || new Date().toISOString().slice(0, 10),
        instType: 'Cheque',
        instNo: '',
        instDate: '',
        amount: '',
        panNo: '',
      })
      setShowCreateNewForm(true)
    }

    const updateOverviewCell = (id, field, value) => {
      setOverviewRows((prev) =>
        prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
      )
    }

    if (showCreateNewForm) {
      return renderCashPaymentReceiptScreen({ isCreateNewMode: true })
    }

    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Transaction Module'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content txn-overview-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="txn-overview-top">
              <div className="product-field txn-overview-top-field">
                <label htmlFor="txn-ov-date">Entry Date</label>
                <input
                  id="txn-ov-date"
                  type="date"
                  value={overviewEntryDate}
                  onChange={(e) => setOverviewEntryDate(e.target.value)}
                />
              </div>
              <div className="product-field txn-overview-top-field">
                <label htmlFor="txn-ov-branch">Branch</label>
                <select
                  id="txn-ov-branch"
                  value={overviewBranch}
                  onChange={(e) => setOverviewBranch(e.target.value)}
                >
                  <option value="001">001 - Head Office</option>
                  <option value="002">002 - City Branch</option>
                </select>
              </div>
            </div>

            <div className="txn-overview-cards">
              {overviewCards.map((card) => (
                <div className="txn-overview-col" key={card.key}>
                  <button
                    type="button"
                    className="txn-overview-box"
                    onClick={() => onPageChange(card.targetPage, card.targetTitle)}
                  >
                    {card.title}
                  </button>
                  <div className="txn-overview-dc-grid">
                    <label htmlFor={`txn-${card.key}-dr-cnt`}>Debit</label>
                    <input id={`txn-${card.key}-dr-cnt`} type="text" className="txn-ov-sm" aria-label={`${card.title} Debit Count`} />
                    <input type="text" className="txn-ov-lg" aria-label={`${card.title} Debit Amount`} />

                    <label htmlFor={`txn-${card.key}-cr-cnt`}>Credit</label>
                    <input id={`txn-${card.key}-cr-cnt`} type="text" className="txn-ov-sm" aria-label={`${card.title} Credit Count`} />
                    <input type="text" className="txn-ov-lg" aria-label={`${card.title} Credit Amount`} />
                  </div>
                  <button
                    type="button"
                    className="product-btn-sm txn-overview-view-btn"
                    onClick={() => onPageChange(card.targetPage, card.targetTitle)}
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>

            <div className="txn-overview-table-actions">
              <button type="button" className="product-btn-sm" onClick={openCreateNewForm}>
                Create New
              </button>
            </div>

            <div className="product-table-wrapper txn-overview-table-wrap">
              <table className="product-table txn-overview-table">
                <thead>
                  <tr>
                    <th style={{ width: '9%' }}>Date</th>
                    <th style={{ width: '6%' }}>Set No</th>
                    <th style={{ width: '7%' }}>Scroll No</th>
                    <th style={{ width: '12%' }}>Account No</th>
                    <th style={{ width: '22%' }}>Account Name</th>
                    <th style={{ width: '11%' }}>Instrument No</th>
                    <th style={{ width: '6%' }}>Dr / Cr</th>
                    <th style={{ width: '10%' }}>Amount</th>
                    <th style={{ width: '17%' }}>Particulars</th>
                  </tr>
                </thead>
                <tbody>
                  {overviewRows.map((row) => (
                    <tr key={row.id}>
                      <td><input type="text" value={row.date} onChange={(e) => updateOverviewCell(row.id, 'date', e.target.value)} aria-label={`Date row ${row.id}`} /></td>
                      <td><input type="text" value={row.setNo} onChange={(e) => updateOverviewCell(row.id, 'setNo', e.target.value)} aria-label={`Set No row ${row.id}`} /></td>
                      <td><input type="text" value={row.scrollNo} onChange={(e) => updateOverviewCell(row.id, 'scrollNo', e.target.value)} aria-label={`Scroll No row ${row.id}`} /></td>
                      <td><input type="text" value={row.accountNo} onChange={(e) => updateOverviewCell(row.id, 'accountNo', e.target.value)} aria-label={`Account No row ${row.id}`} /></td>
                      <td><input type="text" value={row.accountName} onChange={(e) => updateOverviewCell(row.id, 'accountName', e.target.value)} aria-label={`Account Name row ${row.id}`} /></td>
                      <td><input type="text" value={row.instrumentNo} onChange={(e) => updateOverviewCell(row.id, 'instrumentNo', e.target.value)} aria-label={`Instrument No row ${row.id}`} /></td>
                      <td><input type="text" value={row.drCr} onChange={(e) => updateOverviewCell(row.id, 'drCr', e.target.value)} aria-label={`Dr / Cr row ${row.id}`} /></td>
                      <td><input type="text" value={row.amount} onChange={(e) => updateOverviewCell(row.id, 'amount', e.target.value)} aria-label={`Amount row ${row.id}`} /></td>
                      <td><input type="text" value={row.particulars} onChange={(e) => updateOverviewCell(row.id, 'particulars', e.target.value)} aria-label={`Particulars row ${row.id}`} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Transaction Level 2: Cash Transaction (6 Pages)
  if (page === 'txn-cash-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'Cash Transaction'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>Cash Transaction</h1>
          <p>Select a page to open.</p>
          <div className="module-box-grid">
            {transactionCashSubmodules.map((item) => (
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

  // Transaction Level 2: Transfer Transaction (3 Pages)
  if (page === 'txn-transfer-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'Transfer Transaction'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>Transfer Transaction</h1>
          <p>Select a page to open.</p>
          <div className="module-box-grid">
            {transactionTransferSubmodules.map((item) => (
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

  // Transaction Level 2: Clearing (2 Pages)
  if (page === 'txn-clearing-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'Clearing'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>Clearing</h1>
          <p>Select a page to open.</p>
          <div className="module-box-grid">
            {transactionClearingSubmodules.map((item) => (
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

  const submitCashPaymentForm = () => {
    if (!cpForm.accNo.trim()) {
      setCreateNewError('Account No is required.')
      return
    }
    if (!cpForm.postDate.trim()) {
      setCreateNewError('Post Date is required.')
      return
    }
    const amtNum = Number(cpForm.amount)
    if (!cpForm.amount.trim() || Number.isNaN(amtNum) || amtNum <= 0) {
      setCreateNewError('Please enter a valid Amount greater than 0.')
      return
    }

    const formattedAccountNo =
      [cpForm.accBr.trim(), cpForm.accGl.trim(), cpForm.accNo.trim()].filter(Boolean).join('-') ||
      cpForm.accNo.trim()

    setOverviewRows((prev) => {
      const nextRecord = {
        id: Date.now(),
        date: cpForm.postDate.trim(),
        setNo: cpForm.batch.trim(),
        scrollNo: cpForm.scroll.trim(),
        accountNo: formattedAccountNo,
        accountName: cpForm.accName.trim(),
        instrumentNo: cpForm.instNo.trim(),
        drCr: cpForm.activity.startsWith('CR') ? 'CR' : 'DR',
        amount: amtNum.toFixed(2),
        particulars: cpForm.narrationDesc.trim() || cpForm.activity,
      }
      const firstEmptyIdx = prev.findIndex(
        (r) => !r.date && !r.accountNo && !r.amount && !r.accountName && !r.particulars
      )
      if (firstEmptyIdx >= 0) {
        return prev.map((r, idx) => (idx === firstEmptyIdx ? { ...nextRecord, id: r.id } : r))
      }
      return [...prev, { ...nextRecord, id: prev.length + 1 }]
    })

    setCreateNewError('')
    setShowCreateNewForm(false)
    handleAction('Cash Payment / Receipt Submitted')
  }

  function renderCashPaymentReceiptScreen({ isCreateNewMode }) {
    const closeCreateForm = () => {
      setCreateNewError('')
      setShowCreateNewForm(false)
    }

    const screenHeaderProps = isCreateNewMode
      ? { ...headerProps, onNavigateHome: closeCreateForm }
      : headerProps

    return (
      <main className="cif-app product-page">
        <BankingHeader
          pageTitle={activeTab === 1 ? 'Cash Transaction – Denomination Entry' : (isCreateNewMode ? 'Cash Payment / Receipt' : (pageTitle || 'Cash Transaction – Cash Payment / Receipt'))}
          {...screenHeaderProps}
        />
        <nav className="tab-bar product-tab-bar" aria-label="Cash Transaction tabs">
          <button className={`tab-button ${activeTab === 0 ? 'active' : ''}`} type="button" onClick={() => setActiveTab(0)}>
            Transaction
          </button>
          <button className={`tab-button ${activeTab === 1 ? 'active' : ''}`} type="button" onClick={() => setActiveTab(1)}>
            Denomination
          </button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {createNewError && (
              <div className="notice" style={{ marginBottom: '8px', color: '#a61d24', borderColor: '#d98c8f', background: '#fff1f0' }}>
                {createNewError}
              </div>
            )}
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            {activeTab === 0 && (
              <div className="product-form-container">
                <div className="txn-top-strip">
                  <div className="product-field">
                    <label htmlFor="cp-txnno">Transaction No.</label>
                    <input
                      id="cp-txnno"
                      type="text"
                      placeholder="Txn No."
                      className="txn-w-md"
                      value={cpForm.txnNo}
                      onChange={(e) => setCpForm((f) => ({ ...f, txnNo: e.target.value }))}
                    />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-batch">Batch / Scroll No</label>
                    <div className="multi-input-row">
                      <input
                        id="cp-batch"
                        type="text"
                        placeholder="Batch"
                        className="input-code-sm"
                        value={cpForm.batch}
                        onChange={(e) => setCpForm((f) => ({ ...f, batch: e.target.value }))}
                      />
                      <input
                        type="text"
                        placeholder="Scroll"
                        className="input-code-sm"
                        value={cpForm.scroll}
                        onChange={(e) => setCpForm((f) => ({ ...f, scroll: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-tstatus">Transaction Status</label>
                    <select
                      id="cp-tstatus"
                      value={cpForm.txnStatus}
                      onChange={(e) => setCpForm((f) => ({ ...f, txnStatus: e.target.value }))}
                    >
                      <option>Pending</option>
                      <option>Entered</option>
                      <option>Authorised</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-branch">Branch</label>
                    <select
                      id="cp-branch"
                      value={cpForm.branch}
                      onChange={(e) => setCpForm((f) => ({ ...f, branch: e.target.value }))}
                    >
                      <option value="001">001 - Head Office</option>
                      <option value="002">002 - City Branch</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="cp-accno">Account Number</label>
                    <div className="multi-input-row" id="cp-accno" style={{ minWidth: 0 }}>
                      <input
                        type="text"
                        placeholder="Br"
                        className="input-code-sm"
                        aria-label="Branch Code"
                        value={cpForm.accBr}
                        onChange={(e) => setCpForm((f) => ({ ...f, accBr: e.target.value }))}
                      />
                      <input
                        type="text"
                        placeholder="GL"
                        className="input-code-sm"
                        aria-label="GL Code"
                        value={cpForm.accGl}
                        onChange={(e) => setCpForm((f) => ({ ...f, accGl: e.target.value }))}
                      />
                      <input
                        type="text"
                        placeholder="A/c No"
                        className="input-code-md"
                        aria-label="Account Number"
                        value={cpForm.accNo}
                        onChange={(e) => setCpForm((f) => ({ ...f, accNo: e.target.value }))}
                      />
                      <input
                        type="text"
                        placeholder="Account Holder Name"
                        style={{ flex: 1, minWidth: '100px' }}
                        aria-label="Account Holder Name"
                        value={cpForm.accName}
                        onChange={(e) => setCpForm((f) => ({ ...f, accName: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-activity">Activity</label>
                    <select
                      id="cp-activity"
                      value={cpForm.activity}
                      onChange={(e) => setCpForm((f) => ({ ...f, activity: e.target.value }))}
                    >
                      <option>CP - Cash Payment</option>
                      <option>CR - Cash Receipt</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="cp-accstatus">Account Status</label>
                    <input id="cp-accstatus" type="text" placeholder="Active" className="txn-w-md" readOnly />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-currbal">Current Balance</label>
                    <input id="cp-currbal" type="text" placeholder="0.00" className="txn-w-md" readOnly />
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="cp-modtype">Module Type</label>
                    <select
                      id="cp-modtype"
                      className="txn-w-md"
                      value={cpForm.moduleType}
                      onChange={(e) => setCpForm((f) => ({ ...f, moduleType: e.target.value }))}
                    >
                      <option value="SBA">SBA - Savings Bank</option>
                      <option value="CA">CA - Current Account</option>
                      <option value="CCA">CCA - Cash Credit</option>
                      <option value="ODA">ODA - Overdraft</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-postdate">Post Date</label>
                    <input
                      id="cp-postdate"
                      type="date"
                      className="txn-w-md"
                      value={cpForm.postDate}
                      onChange={(e) => setCpForm((f) => ({ ...f, postDate: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="cp-narration">Narration</label>
                    <div className="multi-input-row">
                      <input
                        id="cp-narration"
                        type="text"
                        placeholder="Code"
                        className="input-code-sm"
                        value={cpForm.narrationCode}
                        onChange={(e) => setCpForm((f) => ({ ...f, narrationCode: e.target.value }))}
                      />
                      <input
                        type="text"
                        placeholder="Transaction Narration"
                        style={{ flex: 1, minWidth: '180px' }}
                        value={cpForm.narrationDesc}
                        onChange={(e) => setCpForm((f) => ({ ...f, narrationDesc: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-valdate">Value Date</label>
                    <input
                      id="cp-valdate"
                      type="date"
                      className="txn-w-md"
                      value={cpForm.valueDate}
                      onChange={(e) => setCpForm((f) => ({ ...f, valueDate: e.target.value }))}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: '12px', marginBottom: '8px' }}>
                  <div className="product-field">
                    <label htmlFor="cp-insttype">Instrument Type</label>
                    <select
                      id="cp-insttype"
                      value={cpForm.instType}
                      onChange={(e) => setCpForm((f) => ({ ...f, instType: e.target.value }))}
                    >
                      <option>Cheque</option>
                      <option>Withdrawal Slip</option>
                      <option>Pay-in Slip</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-instno">Instrument No</label>
                    <input
                      id="cp-instno"
                      type="text"
                      placeholder="Instrument No"
                      value={cpForm.instNo}
                      onChange={(e) => setCpForm((f) => ({ ...f, instNo: e.target.value }))}
                    />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-instdate">Instrument Date</label>
                    <input
                      id="cp-instdate"
                      type="date"
                      value={cpForm.instDate}
                      onChange={(e) => setCpForm((f) => ({ ...f, instDate: e.target.value }))}
                    />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cp-amount">Amount</label>
                    <input
                      id="cp-amount"
                      type="number"
                      placeholder="0.00"
                      value={cpForm.amount}
                      onChange={(e) => setCpForm((f) => ({ ...f, amount: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '10px' }}>
                  <div></div>
                  <div className="product-field">
                    <label htmlFor="cp-pan">PAN No</label>
                    <input
                      id="cp-pan"
                      type="text"
                      placeholder="PAN Number"
                      maxLength={10}
                      className="txn-w-md"
                      value={cpForm.panNo}
                      onChange={(e) => setCpForm((f) => ({ ...f, panNo: e.target.value }))}
                    />
                  </div>
                </div>

                {renderUtilityBar()}

                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div className="product-form-container">
                {renderTopStrip('den')}

                <div className="product-grid-3" style={{ marginBottom: '12px' }}>
                  <div className="product-field">
                    <label htmlFor="den-empcode">Emp. Code</label>
                    <div className="multi-input-row">
                      <input id="den-empcode" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="Employee Name" style={{ flex: 1, minWidth: '180px' }} />
                    </div>
                  </div>
                  <div className="product-field">
                    <label htmlFor="den-cashpayment">Cash Payment</label>
                    <input id="den-cashpayment" type="number" placeholder="0.00" style={{ maxWidth: '128px' }} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="den-activity">Activity</label>
                    <select id="den-activity" defaultValue="Cash Payment" style={{ maxWidth: '128px' }}>
                      <option>Cash Payment</option>
                      <option>Cash Receipt</option>
                    </select>
                  </div>
                </div>

                <div className="centered-table-box" style={{ maxWidth: '820px' }}>
                  <table className="product-table txn-denom-table">
                    <thead>
                      <tr>
                        <th colSpan={3} style={{ textAlign: 'center' }}>Available Cash</th>
                        <th colSpan={2} style={{ textAlign: 'center' }}>Credit</th>
                        <th colSpan={2} style={{ textAlign: 'center' }}>Debit</th>
                      </tr>
                      <tr>
                        <th>Particulars</th>
                        <th style={{ textAlign: 'right' }}>Available Denomination</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                        <th style={{ textAlign: 'right' }}>Give Count</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                        <th style={{ textAlign: 'right' }}>Take Count</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DENOMINATIONS.map((d) => {
                        const give = Number(getCount('cp_give', d.key) || 0)
                        const take = Number(getCount('cp_take', d.key) || 0)
                        return (
                          <tr key={d.key}>
                            <td style={{ fontWeight: 600 }}>{d.label}</td>
                            <td style={{ textAlign: 'right' }}>{d.avail}</td>
                            <td style={{ textAlign: 'right' }}>{(d.avail * d.face).toLocaleString('en-IN')}</td>
                            <td>
                              <input
                                type="number"
                                min="0"
                                value={getCount('cp_give', d.key)}
                                onChange={(e) => updateCount('cp_give', d.key, e.target.value)}
                              />
                            </td>
                            <td style={{ textAlign: 'right' }}>{(give * d.face).toLocaleString('en-IN')}</td>
                            <td>
                              <input
                                type="number"
                                min="0"
                                value={getCount('cp_take', d.key)}
                                onChange={(e) => updateCount('cp_take', d.key, e.target.value)}
                              />
                            </td>
                            <td style={{ textAlign: 'right' }}>{(take * d.face).toLocaleString('en-IN')}</td>
                          </tr>
                        )
                      })}
                      <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                        <td>Total</td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>
                          {DENOMINATIONS.reduce((s, d) => s + d.avail * d.face, 0).toLocaleString('en-IN')}
                        </td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>{calcTotal('cp_give').toLocaleString('en-IN')}</td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>{calcTotal('cp_take').toLocaleString('en-IN')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="deposit-screen-actions">
                  <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
                </div>
              </div>
            )}
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button
                className="action-button primary ppt-btn ppt-btn-submit"
                type="button"
                onClick={isCreateNewMode ? submitCashPaymentForm : () => handleAction('Submit')}
              >
                Submit
              </button>
              <button
                className="action-button secondary ppt-btn ppt-btn-cancel"
                type="button"
                onClick={isCreateNewMode ? closeCreateForm : onBack}
              >
                Cancel
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 2 & Slide 3: Cash Transaction – Cash Payment / Receipt & Denomination Entry
  if (page === 'txn-cash-payment' || page === 'txn-cash-denomination') {
    return renderCashPaymentReceiptScreen({ isCreateNewMode: false })
  }

  // Slide 4: Cash Transaction – Transfer from Vault
  if (page === 'txn-vault-from') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Cash Transaction – Transfer from Vault'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Transfer from Vault tabs">
          <button className="tab-button active" type="button">Transaction</button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              <div className="product-grid-3" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="vf-vault">Vault Code</label>
                  <div className="multi-input-row">
                    <input id="vf-vault" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="Main Vault" style={{ flex: 1 }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="vf-emp">Employee Code</label>
                  <div className="multi-input-row">
                    <input id="vf-emp" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="Employee Name" style={{ flex: 1 }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="vf-branch">Branch</label>
                  <select id="vf-branch" defaultValue="001">
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
              </div>

              <div className="txn-denom-dual">
                <div>
                  <div className="txn-denom-heading">AVAILABLE BALANCE IN VAULT</div>
                  <table className="product-table txn-denom-table">
                    <thead>
                      <tr>
                        <th>Particulars</th>
                        <th style={{ textAlign: 'right' }}>Available Denomination</th>
                        <th style={{ textAlign: 'right' }}>Give Count</th>
                        <th style={{ textAlign: 'right' }}>Balance Denomination</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DENOMINATIONS.map((d) => {
                        const give = Number(getCount('vf', d.key) || 0)
                        const bal = Math.max(0, d.avail - give)
                        return (
                          <tr key={d.key}>
                            <td style={{ fontWeight: 600 }}>{d.label}</td>
                            <td style={{ textAlign: 'right' }}>{d.avail}</td>
                            <td>
                              <input type="number" min="0" value={getCount('vf', d.key)} onChange={(e) => updateCount('vf', d.key, e.target.value)} />
                            </td>
                            <td style={{ textAlign: 'right' }}>{bal}</td>
                            <td style={{ textAlign: 'right' }}>{(give * d.face).toLocaleString('en-IN')}</td>
                          </tr>
                        )
                      })}
                      <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                        <td>Total</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>{calcTotal('vf').toLocaleString('en-IN')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <div className="txn-denom-heading">AVAILABLE BALANCE IN VAULT</div>
                  <table className="product-table txn-denom-table">
                    <thead>
                      <tr>
                        <th>Particulars</th>
                        <th style={{ textAlign: 'right' }}>Available Denomination</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DENOMINATIONS.map((d) => (
                        <tr key={d.key}>
                          <td style={{ fontWeight: 600 }}>{d.label}</td>
                          <td style={{ textAlign: 'right' }}>{d.avail * 4}</td>
                          <td style={{ textAlign: 'right' }}>{(d.avail * 4 * d.face).toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                      <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                        <td>Total</td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>
                          {DENOMINATIONS.reduce((s, d) => s + d.avail * 4 * d.face, 0).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="deposit-screen-actions">
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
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

  // Slide 5: Cash Transaction – Transfer to Vault
  if (page === 'txn-vault-to') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Cash Transaction – Transfer to Vault'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Transfer to Vault tabs">
          <button className="tab-button active" type="button">Transaction</button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              <div className="product-grid-3" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="vt-emp">Employee Code</label>
                  <div className="multi-input-row">
                    <input id="vt-emp" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="Employee Name" style={{ flex: 1 }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="vt-vault">Vault Code</label>
                  <div className="multi-input-row">
                    <input id="vt-vault" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="Main Vault" style={{ flex: 1 }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="vt-branch">Branch</label>
                  <select id="vt-branch" defaultValue="001">
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
              </div>

              <div className="txn-denom-dual-reversed">
                <div>
                  <div className="txn-denom-heading">AVAILABLE BALANCE IN Employee Code</div>
                  <table className="product-table txn-denom-table">
                    <thead>
                      <tr>
                        <th>Particulars</th>
                        <th style={{ textAlign: 'right' }}>Available Denomination</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DENOMINATIONS.map((d) => (
                        <tr key={d.key}>
                          <td style={{ fontWeight: 600 }}>{d.label}</td>
                          <td style={{ textAlign: 'right' }}>{d.avail}</td>
                          <td style={{ textAlign: 'right' }}>{(d.avail * d.face).toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                      <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                        <td>Total</td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>
                          {DENOMINATIONS.reduce((s, d) => s + d.avail * d.face, 0).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <div className="txn-denom-heading">AVAILABLE BALANCE IN VAULT</div>
                  <table className="product-table txn-denom-table">
                    <thead>
                      <tr>
                        <th>Particulars</th>
                        <th style={{ textAlign: 'right' }}>Available Denomination</th>
                        <th style={{ textAlign: 'right' }}>Take Count</th>
                        <th style={{ textAlign: 'right' }}>Total Denomination</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DENOMINATIONS.map((d) => {
                        const take = Number(getCount('vt', d.key) || 0)
                        const total = d.avail * 4 + take
                        return (
                          <tr key={d.key}>
                            <td style={{ fontWeight: 600 }}>{d.label}</td>
                            <td style={{ textAlign: 'right' }}>{d.avail * 4}</td>
                            <td>
                              <input type="number" min="0" value={getCount('vt', d.key)} onChange={(e) => updateCount('vt', d.key, e.target.value)} />
                            </td>
                            <td style={{ textAlign: 'right' }}>{total}</td>
                            <td style={{ textAlign: 'right' }}>{(take * d.face).toLocaleString('en-IN')}</td>
                          </tr>
                        )
                      })}
                      <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                        <td>Total</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>{calcTotal('vt').toLocaleString('en-IN')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="deposit-screen-actions">
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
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

  // Slide 6: Cash Transaction – Transfer from User to User
  if (page === 'txn-user-to-user') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Cash Transaction – Transfer from User to User'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Transfer from User to User tabs">
          <button className="tab-button active" type="button">Transaction</button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              <div className="product-grid-3" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="uu-emp1">Employee Code</label>
                  <div className="multi-input-row">
                    <input id="uu-emp1" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="From User" style={{ flex: 1 }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="uu-emp2">Emp Code</label>
                  <div className="multi-input-row">
                    <input id="uu-emp2" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="To User" style={{ flex: 1 }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="uu-branch">Branch</label>
                  <select id="uu-branch" defaultValue="001">
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
              </div>

              <div className="txn-denom-dual-reversed">
                <div>
                  <div className="txn-denom-heading">AVAILABLE BALANCE</div>
                  <table className="product-table txn-denom-table">
                    <thead>
                      <tr>
                        <th>Particulars</th>
                        <th style={{ textAlign: 'right' }}>Available Denomination</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DENOMINATIONS.map((d) => (
                        <tr key={d.key}>
                          <td style={{ fontWeight: 600 }}>{d.label}</td>
                          <td style={{ textAlign: 'right' }}>{d.avail}</td>
                          <td style={{ textAlign: 'right' }}>{(d.avail * d.face).toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                      <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                        <td>Total</td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>
                          {DENOMINATIONS.reduce((s, d) => s + d.avail * d.face, 0).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <div className="txn-denom-heading">&nbsp;</div>
                  <table className="product-table txn-denom-table">
                    <thead>
                      <tr>
                        <th>Particulars</th>
                        <th style={{ textAlign: 'right' }}>Available Denomination</th>
                        <th style={{ textAlign: 'right' }}>Take Count</th>
                        <th style={{ textAlign: 'right' }}>Total Denomination</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DENOMINATIONS.map((d) => {
                        const take = Number(getCount('uu', d.key) || 0)
                        const total = d.avail + take
                        return (
                          <tr key={d.key}>
                            <td style={{ fontWeight: 600 }}>{d.label}</td>
                            <td style={{ textAlign: 'right' }}>{d.avail}</td>
                            <td>
                              <input type="number" min="0" value={getCount('uu', d.key)} onChange={(e) => updateCount('uu', d.key, e.target.value)} />
                            </td>
                            <td style={{ textAlign: 'right' }}>{total}</td>
                            <td style={{ textAlign: 'right' }}>{(take * d.face).toLocaleString('en-IN')}</td>
                          </tr>
                        )
                      })}
                      <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                        <td>Total</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td style={{ textAlign: 'right' }}>{calcTotal('uu').toLocaleString('en-IN')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="deposit-screen-actions">
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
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

  // Slide 7: Cash Transaction – Exchange with Customer
  if (page === 'txn-exchange-customer') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Cash Transaction – Exchange with Customer'} {...headerProps} />
        <nav className="tab-bar product-tab-bar" aria-label="Exchange with Customer tabs">
          <button className="tab-button active" type="button">Transaction</button>
        </nav>
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              <div className="product-grid-2" style={{ marginBottom: '12px' }}>
                <div className="product-field">
                  <label htmlFor="ex-emp">Employee Code</label>
                  <div className="multi-input-row">
                    <input id="ex-emp" type="text" placeholder="Code" className="input-code-sm" />
                    <input type="text" placeholder="Employee Name" style={{ flex: 1, minWidth: '180px' }} />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="ex-branch">Branch</label>
                  <select id="ex-branch" defaultValue="001">
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
              </div>

              <div className="centered-table-box" style={{ maxWidth: '860px' }}>
                <div className="txn-denom-heading">Available Cash Balance</div>
                <table className="product-table txn-denom-table">
                  <thead>
                    <tr>
                      <th>Particulars</th>
                      <th style={{ textAlign: 'right' }}>Available Dens</th>
                      <th style={{ textAlign: 'right' }}>Value</th>
                      <th style={{ textAlign: 'right' }}>Take Dens</th>
                      <th style={{ textAlign: 'right' }}>Value</th>
                      <th style={{ textAlign: 'right' }}>Give Dens</th>
                      <th style={{ textAlign: 'right' }}>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DENOMINATIONS.map((d) => {
                      const take = Number(getCount('ex_take', d.key) || 0)
                      const give = Number(getCount('ex_give', d.key) || 0)
                      return (
                        <tr key={d.key}>
                          <td style={{ fontWeight: 600 }}>{d.label}</td>
                          <td style={{ textAlign: 'right' }}>{d.avail}</td>
                          <td style={{ textAlign: 'right' }}>{(d.avail * d.face).toLocaleString('en-IN')}</td>
                          <td>
                            <input type="number" min="0" value={getCount('ex_take', d.key)} onChange={(e) => updateCount('ex_take', d.key, e.target.value)} />
                          </td>
                          <td style={{ textAlign: 'right' }}>{(take * d.face).toLocaleString('en-IN')}</td>
                          <td>
                            <input type="number" min="0" value={getCount('ex_give', d.key)} onChange={(e) => updateCount('ex_give', d.key, e.target.value)} />
                          </td>
                          <td style={{ textAlign: 'right' }}>{(give * d.face).toLocaleString('en-IN')}</td>
                        </tr>
                      )
                    })}
                    <tr style={{ fontWeight: 700, background: '#edf5fa' }}>
                      <td>Total</td>
                      <td></td>
                      <td style={{ textAlign: 'right' }}>
                        {DENOMINATIONS.reduce((s, d) => s + d.avail * d.face, 0).toLocaleString('en-IN')}
                      </td>
                      <td></td>
                      <td style={{ textAlign: 'right' }}>{calcTotal('ex_take').toLocaleString('en-IN')}</td>
                      <td></td>
                      <td style={{ textAlign: 'right' }}>{calcTotal('ex_give').toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="deposit-screen-actions">
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('OK')}>OK</button>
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

  // Slide 8: Transfer Transaction – CASA Account to CASA Account
  if (page === 'txn-casa-to-casa') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Transfer Transaction – CASA Account to CASA Account'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              {renderTopStrip('cc')}

              <div className="txn-section-header">Debit Details</div>
              <div className="txn-section-box">
                <div className="txn-acc-row-2" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="cc-dr-acc">Account Number</label>
                    {renderAccountBoxes('cc-dr-acc')}
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-dr-frz">Freeze Status</label>
                    <input id="cc-dr-frz" type="text" placeholder="Unfrozen" readOnly />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: '12px', marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="cc-dr-status">Account Status</label>
                    <input id="cc-dr-status" type="text" placeholder="Active" readOnly />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-dr-bal">Current Balance</label>
                    <input id="cc-dr-bal" type="text" placeholder="0.00" readOnly />
                  </div>
                  <div />
                  <div className="product-field">
                    <label htmlFor="cc-dr-act">Activity</label>
                    <select id="cc-dr-act" defaultValue="DR - Debit">
                      <option>DR - Debit</option>
                      <option>CR - Credit</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '6px', maxWidth: '580px' }}>
                  <div className="product-field">
                    <label htmlFor="cc-dr-post">Post Date</label>
                    <input id="cc-dr-post" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-dr-val">Value Date</label>
                    <input id="cc-dr-val" type="date" />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: '12px', marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="cc-dr-insttype">Instrument Type</label>
                    <select id="cc-dr-insttype" defaultValue="Cheque">
                      <option>Cheque</option>
                      <option>Transfer Slip</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-dr-instno">Instrument No</label>
                    <input id="cc-dr-instno" type="text" placeholder="Instrument No" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-dr-instdate">Instrument Date</label>
                    <input id="cc-dr-instdate" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-amt">Amount</label>
                    <input id="cc-amt" type="number" placeholder="0.00" />
                  </div>
                </div>

                <div className="product-grid-1">
                  <div className="product-field">
                    <label htmlFor="cc-dr-narr">Narration</label>
                    <div className="multi-input-row">
                      <input id="cc-dr-narr" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="Debit Narration" style={{ flex: 1, maxWidth: '440px' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="txn-section-header">Credit Details</div>
              <div className="txn-section-box">
                <div className="txn-acc-row-3" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="cc-cr-acc">Account Number</label>
                    {renderAccountBoxes('cc-cr-acc')}
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-cr-frz">Freeze Status</label>
                    <input id="cc-cr-frz" type="text" placeholder="Unfrozen" readOnly />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-cr-status">Account Status</label>
                    <input id="cc-cr-status" type="text" placeholder="Active" readOnly />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: '12px' }}>
                  <div className="product-field">
                    <label htmlFor="cc-cr-insttype">Instrument Type</label>
                    <select id="cc-cr-insttype" defaultValue="Transfer Slip">
                      <option>Transfer Slip</option>
                      <option>Cheque</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="cc-cr-instno">Instrument No</label>
                    <input id="cc-cr-instno" type="text" placeholder="Instrument No" />
                  </div>
                  <div />
                  <div className="product-field">
                    <label htmlFor="cc-cr-amt">Amount</label>
                    <input id="cc-cr-amt" type="number" placeholder="0.00" />
                  </div>
                </div>
              </div>

              {renderUtilityBar()}
            </div>
          </div>
          <div className="form-footer" style={{ justifyContent: 'center' }}>
            <div className="footer-left" style={{ justifyContent: 'center' }}>
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 9: Transfer Transaction – Change Account Status
  if (page === 'txn-change-status') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Transfer Transaction – Change Account Status'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              {renderTopStrip('cs')}

              <div className="txn-section-header">Debit Details</div>
              <div className="txn-section-box">
                <div className="txn-acc-row-3" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="cs-acc">Account Number</label>
                    {renderAccountBoxes('cs-acc')}
                  </div>
                  <div className="product-field">
                    <label htmlFor="cs-frz">Freeze Status</label>
                    <input id="cs-frz" type="text" placeholder="Unfrozen" readOnly />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cs-act">Activity</label>
                    <select id="cs-act" defaultValue="DR - Debit">
                      <option>DR - Debit</option>
                      <option>CR - Credit</option>
                    </select>
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="cs-accstatus">Account Status</label>
                    <input id="cs-accstatus" type="text" placeholder="Active" readOnly />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cs-currbal">Current Balance</label>
                    <input id="cs-currbal" type="text" placeholder="0.00" readOnly />
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '6px', maxWidth: '580px' }}>
                  <div className="product-field">
                    <label htmlFor="cs-post">Post Date</label>
                    <input id="cs-post" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="cs-val">Value Date</label>
                    <input id="cs-val" type="date" />
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px', maxWidth: '580px' }}>
                  <div className="product-field">
                    <label htmlFor="cs-narr">Narration</label>
                    <div className="multi-input-row">
                      <input id="cs-narr" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="Narration" style={{ flex: 1 }} />
                    </div>
                  </div>
                </div>

                <div className="product-grid-1" style={{ marginBottom: '8px', maxWidth: '580px' }}>
                  <div className="product-field">
                    <label htmlFor="cs-chgstatus">Change Status</label>
                    <div className="multi-input-row">
                      <input id="cs-chgstatus" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="New Account Status" style={{ flex: 1 }} />
                    </div>
                  </div>
                </div>

                <div className="product-grid-2">
                  <div className="product-field">
                    <label htmlFor="cs-amt">Amount</label>
                    <input id="cs-amt" type="number" placeholder="0.00" />
                  </div>
                  <div></div>
                </div>
              </div>

              {renderUtilityBar()}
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

  // Slide 10: Transfer Transaction – NEFT / RTGS / IMPS
  if (page === 'txn-neft-rtgs-imps') {
    const baseAmt = Number(neftAmount || 0)
    const chg = neftChargesEnabled === 'Yes' && baseAmt > 0 ? 25 : 0
    const gst = +(chg * 0.18).toFixed(2)
    const totalDebit = +(baseAmt + chg + gst).toFixed(2)

    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Transfer Transaction – NEFT / RTGS / IMPS'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              <div className="txn-top-strip-6">
                <div className="product-field">
                  <label htmlFor="neft-txnno">Transaction No</label>
                  <input id="neft-txnno" type="text" placeholder="Txn No" />
                </div>
                <div className="product-field">
                  <label htmlFor="neft-batch">Batch / Scroll No</label>
                  <div className="multi-input-row">
                    <input id="neft-batch" type="text" placeholder="Batch" className="input-code-sm" />
                    <input type="text" placeholder="Scroll" className="input-code-sm" />
                  </div>
                </div>
                <div className="product-field">
                  <label htmlFor="neft-type">Transaction Type</label>
                  <select id="neft-type" defaultValue="NEFT">
                    <option>NEFT</option>
                    <option>RTGS</option>
                    <option>IMPS</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="neft-status">Transaction Status</label>
                  <select id="neft-status" defaultValue="Pending">
                    <option>Pending</option>
                    <option>Authorised</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="neft-branch">Branch</label>
                  <select id="neft-branch" defaultValue="001">
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="neft-act">Activity</label>
                  <select id="neft-act" defaultValue="RTGSDR">
                    <option value="RTGSDR">RTGSDR - RTGS Debit</option>
                    <option value="RTGSCR">RTGSCR - RTGS Credit</option>
                    <option value="IMPSDR">IMPSDR - IMPS Debit</option>
                    <option value="IMPSCR">IMPSCR - IMPS Credit</option>
                  </select>
                </div>
              </div>

              <div className="txn-section-header">BENEFICIARY DETAILS</div>
              <div className="txn-section-box">
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr) auto', columnGap: '14px', marginBottom: '6px', alignItems: 'center' }}>
                  <div className="product-field">
                    <label htmlFor="neft-ifsc">IFSC Code</label>
                    <input id="neft-ifsc" type="text" placeholder="IFSC Code" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-benacc">Account Number</label>
                    <input id="neft-benacc" type="text" placeholder="Beneficiary Account No" />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <button className="product-btn-sm" type="button" onClick={() => handleAction('Beneficiary Account Name Lookup (BANL)')}>
                      Beneficiary Account Name Lookup (BANL)
                    </button>
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="neft-benname">Beneficiary Name</label>
                    <input id="neft-benname" type="text" placeholder="Beneficiary Name" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-mmid">MMID No</label>
                    <input id="neft-mmid" type="text" placeholder="MMID No" style={{ maxWidth: '200px' }} />
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="neft-bank">Bank Name</label>
                    <input id="neft-bank" type="text" placeholder="Bank Name" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-bbranch">Branch Name</label>
                    <input id="neft-bbranch" type="text" placeholder="Branch Name" style={{ maxWidth: '200px' }} />
                  </div>
                </div>

                <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="neft-amt">Amount</label>
                    <input id="neft-amt" type="number" placeholder="0.00" value={neftAmount} onChange={(e) => setNeftAmount(e.target.value)} style={{ maxWidth: '200px' }} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-purpose">Purpose of Remittance</label>
                    <input id="neft-purpose" type="text" placeholder="Purpose" style={{ maxWidth: '200px' }} />
                  </div>
                </div>

                <div className="product-grid-2">
                  <div className="product-field">
                    <label htmlFor="neft-mobile">Mobile No</label>
                    <input id="neft-mobile" type="text" placeholder="Mobile No" maxLength={10} style={{ maxWidth: '200px' }} />
                  </div>
                  <div></div>
                </div>
              </div>

              <div className="txn-section-header">DEBIT ACCOUNT DETAILS</div>
              <div className="txn-section-box">
                <div className="txn-acc-row-3" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="neft-dracc">Account Number</label>
                    {renderAccountBoxes('neft-dracc')}
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-drfrz">Freeze Status</label>
                    <input id="neft-drfrz" type="text" placeholder="Unfrozen" readOnly />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-drstat">Account Status</label>
                    <input id="neft-drstat" type="text" placeholder="Active" readOnly />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: '12px', marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="neft-post">Post Date</label>
                    <input id="neft-post" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-val">Value Date</label>
                    <input id="neft-val" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-instdate">Instrument Date</label>
                    <input id="neft-instdate" type="date" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-bal">Current Balance</label>
                    <input id="neft-bal" type="text" placeholder="0.00" readOnly />
                  </div>
                </div>

                <div className="txn-acc-row-3">
                  <div className="product-field">
                    <label htmlFor="neft-insttype">Instrument Type</label>
                    <select id="neft-insttype" defaultValue="Cheque">
                      <option>Cheque</option>
                      <option>Transfer Slip</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-instno">Instrument No</label>
                    <input id="neft-instno" type="text" placeholder="Instrument No" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-narr">Narration</label>
                    <div className="multi-input-row">
                      <input id="neft-narr" type="text" placeholder="Code" className="input-code-sm" />
                      <input type="text" placeholder="Narration" style={{ flex: 1, minWidth: '100px' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="txn-section-header">DEBIT ACCOUNT DETAILS</div>
              <div className="txn-section-box">
                <div className="product-grid-2" style={{ marginBottom: '6px' }}>
                  <div className="product-field">
                    <label htmlFor="neft-chgyn">Charges [Y/N]</label>
                    <select id="neft-chgyn" value={neftChargesEnabled} onChange={(e) => setNeftChargesEnabled(e.target.value)} style={{ maxWidth: '160px' }}>
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-chgcode">Charges Code</label>
                    <input id="neft-chgcode" type="text" defaultValue="NEFT01" style={{ maxWidth: '160px' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: '12px' }}>
                  <div className="product-field">
                    <label htmlFor="neft-placc">PL Account ID</label>
                    <input id="neft-placc" type="text" placeholder="PL Account ID" />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-totchg">Total Charges</label>
                    <input id="neft-totchg" type="text" readOnly value={chg.toFixed(2)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-gst">GST @ 18%</label>
                    <input id="neft-gst" type="text" readOnly value={gst.toFixed(2)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="neft-totdr">Total Debit Amount</label>
                    <input id="neft-totdr" type="text" readOnly value={totalDebit.toFixed(2)} />
                  </div>
                </div>
              </div>

              {renderUtilityBar()}
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
              <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('Validate')}>Validate</button>
              <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 11 & Slide 12: Clearing – Inward Files Handling & Inward Image Handling
  if (page === 'txn-clearing-inward' || page === 'txn-clearing-image') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle={pageTitle || 'Clearing – Inward Files Handling'} {...headerProps} />
        <section className="work-area product-work-area">
          <div className="product-form-content">
            {statusMessage && <div className="notice" style={{ marginBottom: '8px' }}>{statusMessage}</div>}
            <div className="product-form-container">
              <div className="product-grid-2" style={{ marginBottom: '8px', maxWidth: '720px' }}>
                <div className="product-field">
                  <label htmlFor="clg-branch">Branch</label>
                  <select id="clg-branch" defaultValue="001">
                    <option value="001">001 - Head Office</option>
                    <option value="002">002 - City Branch</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="clg-date">Clearing Date</label>
                  <input id="clg-date" type="date" />
                </div>
              </div>

              <div className="product-grid-2" style={{ marginBottom: '12px', maxWidth: '720px' }}>
                <div className="product-field">
                  <label htmlFor="clg-type">Clearing Type</label>
                  <select id="clg-type" defaultValue="CTS Inward">
                    <option>CTS Inward</option>
                    <option>CTS Outward</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="clg-handling">Handling Type</label>
                  <select id="clg-handling" defaultValue="Normal">
                    <option>Normal</option>
                    <option>High Value</option>
                  </select>
                </div>
              </div>

              {!selectedInwardRow ? (
                <div className="product-table-wrapper">
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th style={{ width: '70px' }}>Branch</th>
                        <th style={{ width: '140px' }}>Account No</th>
                        <th>Account Name</th>
                        <th style={{ width: '120px' }}>Instrument No</th>
                        <th style={{ width: '120px' }}>Instrument Date</th>
                        <th style={{ width: '120px', textAlign: 'right' }}>Amount</th>
                        <th>Payees Name</th>
                        <th style={{ width: '80px', textAlign: 'center' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INITIAL_INWARD_ROWS.map((row) => (
                        <tr key={row.id}>
                          <td>{row.branch}</td>
                          <td>{row.accNo}</td>
                          <td>{row.accName}</td>
                          <td>{row.instNo}</td>
                          <td>{row.instDate}</td>
                          <td style={{ textAlign: 'right' }}>{row.amount}</td>
                          <td>{row.payee}</td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              className="product-btn-sm"
                              type="button"
                              onClick={() => setSelectedInwardRow(row)}
                            >
                              Image
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="txn-section-box">
                  <div className="txn-image-panels">
                    <div>
                      <div className="txn-denom-heading">INWARD IMAGE HANDLING</div>
                      <div className="txn-image-box">
                        <strong>Cheque Front / Rear Image Preview</strong>
                        <span>Instrument No: {selectedInwardRow.instNo} | Amount: {selectedInwardRow.amount}</span>
                        <span>Payee: {selectedInwardRow.payee}</span>
                      </div>
                      <div className="txn-pass-reject-row">
                        <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('PASS')}>PASS</button>
                        <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={() => handleAction('REJECT')}>REJECT</button>
                      </div>
                    </div>

                    <div>
                      <div className="txn-denom-heading">Signature as per CBS</div>
                      <div className="txn-image-box">
                        <strong>Specimen Signature</strong>
                        <span>{selectedInwardRow.accName}</span>
                      </div>
                    </div>
                  </div>

                  <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                    <div className="product-field">
                      <label htmlFor="img-acc">Account No</label>
                      <input id="img-acc" type="text" readOnly value={selectedInwardRow.accNo} />
                    </div>
                    <div></div>
                    <div></div>
                  </div>

                  <div className="product-grid-3" style={{ marginBottom: '6px' }}>
                    <div className="product-field">
                      <label htmlFor="img-status">Account Status</label>
                      <input id="img-status" type="text" readOnly value="Active" />
                    </div>
                    <div className="product-field">
                      <label htmlFor="img-instno">Instrument No.</label>
                      <input id="img-instno" type="text" readOnly value={selectedInwardRow.instNo} />
                    </div>
                    <div className="product-field">
                      <label htmlFor="img-amt">Instrument Amount</label>
                      <input id="img-amt" type="text" readOnly value={selectedInwardRow.amount} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 0.85fr) minmax(0, 1.35fr) minmax(0, 1.6fr)', columnGap: '12px', marginBottom: '12px' }}>
                    <div className="product-field">
                      <label htmlFor="img-bal">Current Balance</label>
                      <input id="img-bal" type="text" readOnly value="1,25,000.00" />
                    </div>
                    <div className="product-field">
                      <label htmlFor="img-date">Instrument Date</label>
                      <input id="img-date" type="text" readOnly value={selectedInwardRow.instDate} />
                    </div>
                    <div className="product-field">
                      <label htmlFor="img-payee">Payees Name</label>
                      <input id="img-payee" type="text" readOnly value={selectedInwardRow.payee} />
                    </div>
                    <div className="product-field">
                      <label htmlFor="img-reason">Reason Code</label>
                      <div className="multi-input-row">
                        <input id="img-reason" type="text" placeholder="Code" className="input-code-sm" />
                        <input type="text" placeholder="Reason Description" style={{ flex: 1, minWidth: '140px' }} />
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '4px' }}>
                    <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => { handleAction('Inward Image Submit'); setSelectedInwardRow(null) }}>Submit</button>
                    <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={() => setSelectedInwardRow(null)}>Cancel</button>
                  </div>
                </div>
              )}

              {renderUtilityBar()}
            </div>
          </div>
          {!selectedInwardRow && (
            <div className="form-footer">
              <div className="footer-left">
                <button className="action-button primary ppt-btn ppt-btn-submit" type="button" onClick={() => handleAction('Submit')}>Submit</button>
                <button className="action-button secondary ppt-btn ppt-btn-ok" type="button" onClick={() => handleAction('Validate')}>Validate</button>
                <button className="action-button secondary ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
              </div>
            </div>
          )}
        </section>
      </main>
    )
  }

  return null
}
