import { useState } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'
import { productLockerSubmodules } from './customerNavigation.js'
import { isLastRowComplete, ROW_VALIDATION_MESSAGE } from './rowValidation.js'

const LOCKER_SIZES = ['Small', 'Medium', 'Large', 'Extra Large']

const createInitialLockRows = () =>
  LOCKER_SIZES.map((size) => ({
    lockType: size,
    vaultNo: '',
    makeModel: '',
    size: '',
    noOfBoxes: '',
    period: '',
    rentAmount: '',
  }))

const createInitialKeyRows = () =>
  LOCKER_SIZES.map((size) => ({
    lockType: size,
    lockerNo: '',
    lockSerialNo: '',
    keySerialNo: '',
    masterKeyNo: '',
    lockStatus: '',
  }))

const createInitialLockerMasterRows = () =>
  LOCKER_SIZES.map((size) => ({
    lockerNo: size,
    lockType: '',
    customerNo: '',
    name: '',
    mobile: '',
    emailId: '',
    tenure: '',
    rentAmount: '',
    lockerStatus: '',
  }))

const createBlankRelatedRows = (count = 4) =>
  Array.from({ length: count }, (_, idx) => ({
    sr: idx + 1,
    nameType: '',
    customerNo: '',
    name: '',
    relation: '',
    designation: '',
    status: '',
  }))

const createBlankSecurityRows = (count = 2) =>
  Array.from({ length: count }, () => ({
    branch: '',
    customerNo: '',
    name: '',
    dateOfDeposit: '',
    tenure: '',
    maturityDate: '',
    maturityValue: '',
    status: '',
    lienStatus: '',
  }))

const createBlankFeesRows = (count = 2) =>
  Array.from({ length: count }, () => ({
    chargesCode: '',
    tenure: '',
    rentAmount: '',
    frequency: '',
    gst: '',
    rentAcId: '',
  }))

const createBlankWaitingRows = (count = 4) =>
  Array.from({ length: count }, () => ({
    referenceNo: '',
    applnDate: '',
    branch: '',
    customerNo: '',
    name: '',
    mobile: '',
    emailId: '',
    lockerType: '',
    tenure: '',
    status: '',
  }))

export default function ProductModuleExtensions({
  page,
  pageTitle,
  onPageChange,
  onBack,
  headerProps,
}) {
  const [statusMessage, setStatusMessage] = useState('')
  const [lockerMaintTab, setLockerMaintTab] = useState(0)
  const [waitingFormOpen, setWaitingFormOpen] = useState(false)

  // Slide 12-15 Process state
  const [processVals, setProcessVals] = useState({})
  const setPVal = (k, v) => setProcessVals((prev) => ({ ...prev, [k]: v }))
  const getPVal = (k, fallback = '') => processVals[k] ?? fallback

  // Slide 37 Locker Parameters state
  const [lockerParamVals, setLockerParamVals] = useState({})
  const setLVal = (k, v) => setLockerParamVals((prev) => ({ ...prev, [k]: v }))
  const getLVal = (k, fallback = '') => lockerParamVals[k] ?? fallback

  // Slide 38 Lock Master
  const [lockRows, setLockRows] = useState(createInitialLockRows)
  const [showLockAddModal, setShowLockAddModal] = useState(false)
  const [lockDraft, setLockDraft] = useState({
    lockType: '',
    vaultNo: '',
    makeModel: '',
    size: '',
    noOfBoxes: '',
    period: '',
    rentAmount: '',
  })

  // Slide 39 Key Mapping
  const [keyRows, setKeyRows] = useState(createInitialKeyRows)
  const [showKeyAddModal, setShowKeyAddModal] = useState(false)
  const [keyDraft, setKeyDraft] = useState({
    lockType: '',
    lockerNo: '',
    lockSerialNo: '',
    keySerialNo: '',
    masterKeyNo: '',
  })

  // Slide 40 Locker Master
  const [lockerMasterRows, setLockerMasterRows] = useState(createInitialLockerMasterRows)

  // Slides 41-44 Locker Master Maintenance
  const [maintVals, setMaintVals] = useState({})
  const setMVal = (k, v) => setMaintVals((prev) => ({ ...prev, [k]: v }))
  const getMVal = (k, fallback = '') => maintVals[k] ?? fallback
  const [maintRelatedRows, setMaintRelatedRows] = useState(() => createBlankRelatedRows(4))
  const [maintSecurityRows, setMaintSecurityRows] = useState(() => createBlankSecurityRows(2))
  const [maintFeesRows, setMaintFeesRows] = useState(() => createBlankFeesRows(2))

  // Slides 45-46 Locker Waiting Register
  const [waitingRows, setWaitingRows] = useState(() => createBlankWaitingRows(4))
  const [waitingDraft, setWaitingDraft] = useState({})
  const setWVal = (k, v) => setWaitingDraft((prev) => ({ ...prev, [k]: v }))
  const getWVal = (k, fallback = '') => waitingDraft[k] ?? fallback

  const notify = (msg) => {
    setStatusMessage(msg)
  }

  const updateRowIn = (setter, idx, key, val) => {
    setter((prev) => prev.map((r, i) => (i === idx ? { ...r, [key]: val } : r)))
  }

  // Locker Module Landing (6 submodule boxes)
  if (page === 'product-locker-landing') {
    return (
      <main className="cif-app product-page product-landing-page">
        <BankingHeader pageTitle={pageTitle || 'Locker Module'} {...headerProps} />
        <section className="work-area module-landing">
          <h1>Locker Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {productLockerSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
                type="button"
                onClick={() => {
                  setStatusMessage('')
                  onPageChange(item.page, item.name)
                }}
              >
                <strong>{item.name}</strong>
              </button>
            ))}
          </div>
        </section>
      </main>
    )
  }

  // Slide 12: Dividend Calculation
  if (page === 'product-share-dividend-calc') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Dividend Calculation" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Dividend Calculation</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="product-grid-2" style={{ maxWidth: '880px' }}>
                <div className="product-field">
                  <label htmlFor="div-from">From Date</label>
                  <input id="div-from" type="date" style={{ width: '139px' }} value={getPVal('divFrom')} onChange={(e) => setPVal('divFrom', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="div-to">To Date</label>
                  <input id="div-to" type="date" style={{ width: '139px' }} value={getPVal('divTo')} onChange={(e) => setPVal('divTo', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="div-debit">Debit A/c ID</label>
                  <input id="div-debit" type="text" style={{ width: '139px' }} value={getPVal('divDebit')} onChange={(e) => setPVal('divDebit', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="div-payable">Dividend Payable A/c ID</label>
                  <input id="div-payable" type="text" style={{ width: '139px' }} value={getPVal('divPayable')} onChange={(e) => setPVal('divPayable', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="div-narr">Narration</label>
                  <input id="div-narr" type="text" style={{ width: '321px' }} value={getPVal('divNarr')} onChange={(e) => setPVal('divNarr', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="div-proc">Process</label>
                  <input id="div-proc" type="text" style={{ width: '139px' }} value={getPVal('divProc')} onChange={(e) => setPVal('divProc', e.target.value)} />
                </div>
              </div>

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Dividend Calculation executed.')}>GO</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 13: Interest Application Process
  if (page === 'product-param-interest-process') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Interest Application Process" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Interest Application Process</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="product-grid-2" style={{ maxWidth: '880px' }}>
                <div className="product-field">
                  <label htmlFor="iap-from">From Date</label>
                  <input id="iap-from" type="date" style={{ width: '139px' }} value={getPVal('iapFrom')} onChange={(e) => setPVal('iapFrom', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="iap-to">To Date</label>
                  <input id="iap-to" type="date" style={{ width: '139px' }} value={getPVal('iapTo')} onChange={(e) => setPVal('iapTo', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="iap-all-prod">All / Selected Products</label>
                  <select id="iap-all-prod" style={{ width: '139px' }} value={getPVal('iapAllProd', 'All')} onChange={(e) => setPVal('iapAllProd', e.target.value)}>
                    <option value="All">All</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="iap-prod-code">Product Code</label>
                  <input id="iap-prod-code" type="text" style={{ width: '139px' }} value={getPVal('iapProdCode')} onChange={(e) => setPVal('iapProdCode', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="iap-all-sch">All / Selected Schemes</label>
                  <select id="iap-all-sch" style={{ width: '139px' }} value={getPVal('iapAllSch', 'All')} onChange={(e) => setPVal('iapAllSch', e.target.value)}>
                    <option value="All">All</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="iap-sch-code">Scheme Code</label>
                  <input id="iap-sch-code" type="text" style={{ width: '139px' }} value={getPVal('iapSchCode')} onChange={(e) => setPVal('iapSchCode', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="iap-all-br">All / Selected Branch</label>
                  <select id="iap-all-br" style={{ width: '139px' }} value={getPVal('iapAllBr', 'All')} onChange={(e) => setPVal('iapAllBr', e.target.value)}>
                    <option value="All">All</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="iap-br-code">Branch Code</label>
                  <input id="iap-br-code" type="text" style={{ width: '139px' }} value={getPVal('iapBrCode')} onChange={(e) => setPVal('iapBrCode', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="iap-proc">Process</label>
                  <input id="iap-proc" type="text" style={{ width: '139px' }} value={getPVal('iapProc')} onChange={(e) => setPVal('iapProc', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="iap-task">Task Code</label>
                  <input id="iap-task" type="text" style={{ width: '139px' }} value={getPVal('iapTask')} onChange={(e) => setPVal('iapTask', e.target.value)} />
                </div>
              </div>

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Interest Application Process started.')}>GO</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 14: Charges Application
  if (page === 'product-param-charges-app') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Charges Application" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Charges Application</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="product-grid-2" style={{ maxWidth: '880px' }}>
                <div className="product-field">
                  <label htmlFor="ca-from">From Date</label>
                  <input id="ca-from" type="date" style={{ width: '139px' }} value={getPVal('caFrom')} onChange={(e) => setPVal('caFrom', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="ca-to">To Date</label>
                  <input id="ca-to" type="date" style={{ width: '139px' }} value={getPVal('caTo')} onChange={(e) => setPVal('caTo', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="ca-code">Charges Code</label>
                  <input id="ca-code" type="text" style={{ width: '139px' }} value={getPVal('caCode')} onChange={(e) => setPVal('caCode', e.target.value)} />
                </div>
                <div />

                <div className="product-field">
                  <label htmlFor="ca-all-br">All / Selected Branch</label>
                  <select id="ca-all-br" style={{ width: '139px' }} value={getPVal('caAllBr', 'All')} onChange={(e) => setPVal('caAllBr', e.target.value)}>
                    <option value="All">All</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="ca-br-code">Branch Code</label>
                  <input id="ca-br-code" type="text" style={{ width: '139px' }} value={getPVal('caBrCode')} onChange={(e) => setPVal('caBrCode', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="ca-proc">Process</label>
                  <input id="ca-proc" type="text" style={{ width: '139px' }} value={getPVal('caProc')} onChange={(e) => setPVal('caProc', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="ca-task">Task Code</label>
                  <input id="ca-task" type="text" style={{ width: '139px' }} value={getPVal('caTask')} onChange={(e) => setPVal('caTask', e.target.value)} />
                </div>
              </div>

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Charges Application executed.')}>GO</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 15: Standing Instructions Execution
  if (page === 'product-param-si-execution') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Standing Instructions Execution" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Standing Instructions Execution</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="product-grid-2" style={{ maxWidth: '880px' }}>
                <div className="product-field">
                  <label htmlFor="sie-from">From Date</label>
                  <input id="sie-from" type="date" style={{ width: '139px' }} value={getPVal('sieFrom')} onChange={(e) => setPVal('sieFrom', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="sie-to">To Date</label>
                  <input id="sie-to" type="date" style={{ width: '139px' }} value={getPVal('sieTo')} onChange={(e) => setPVal('sieTo', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="sie-all">All / Select SI</label>
                  <select id="sie-all" style={{ width: '139px' }} value={getPVal('sieAll', 'All')} onChange={(e) => setPVal('sieAll', e.target.value)}>
                    <option value="All">All</option>
                    <option value="Select SI">Select SI</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="sie-no">SI No</label>
                  <input id="sie-no" type="text" style={{ width: '139px' }} value={getPVal('sieNo')} onChange={(e) => setPVal('sieNo', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="sie-all-br">All / Selected Branch</label>
                  <select id="sie-all-br" style={{ width: '139px' }} value={getPVal('sieAllBr', 'All')} onChange={(e) => setPVal('sieAllBr', e.target.value)}>
                    <option value="All">All</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>
                <div className="product-field">
                  <label htmlFor="sie-br-code">Branch Code</label>
                  <input id="sie-br-code" type="text" style={{ width: '139px' }} value={getPVal('sieBrCode')} onChange={(e) => setPVal('sieBrCode', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="sie-proc">Process</label>
                  <input id="sie-proc" type="text" style={{ width: '139px' }} value={getPVal('sieProc')} onChange={(e) => setPVal('sieProc', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="sie-task">Task Code</label>
                  <input id="sie-task" type="text" style={{ width: '139px' }} value={getPVal('sieTask')} onChange={(e) => setPVal('sieTask', e.target.value)} />
                </div>
              </div>

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Standing Instructions Execution triggered.')}>GO</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 37: Locker Parameters
  if (page === 'product-locker-param') {
    const yesNoSelect = (key) => (
      <select style={{ width: '67px' }} value={getLVal(key, 'Yes')} onChange={(e) => setLVal(key, e.target.value)}>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>
    )

    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Locker Parameters" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Locker Parameters</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="product-grid-2">
                <div className="product-field">
                  <label htmlFor="lp-code">Locker Product Code</label>
                  <input id="lp-code" type="text" style={{ width: '70px' }} value={getLVal('code')} onChange={(e) => setLVal('code', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="lp-status">Status</label>
                  <input id="lp-status" type="text" style={{ width: '126px' }} value={getLVal('status')} onChange={(e) => setLVal('status', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="lp-min-per">Minimum Period</label>
                  <input id="lp-min-per" type="number" style={{ width: '126px' }} value={getLVal('minPer')} onChange={(e) => setLVal('minPer', e.target.value)} />
                  <span style={{ fontSize: '12px', color: '#173d66', fontWeight: 600 }}>mths</span>
                </div>
                <div className="product-field">
                  <label htmlFor="lp-max-per">Maximum Period</label>
                  <input id="lp-max-per" type="number" style={{ width: '126px' }} value={getLVal('maxPer')} onChange={(e) => setLVal('maxPer', e.target.value)} />
                  <span style={{ fontSize: '12px', color: '#173d66', fontWeight: 600 }}>mths</span>
                </div>

                <div className="product-field">
                  <label htmlFor="lp-sec-mand">Security Deposit Mandatory</label>
                  <input id="lp-sec-mand" type="text" style={{ width: '126px' }} value={getLVal('secMand')} onChange={(e) => setLVal('secMand', e.target.value)} />
                  {yesNoSelect('secMandYn')}
                </div>
                <div className="product-field">
                  <label htmlFor="lp-min-sec">Minimum Security Amount</label>
                  <input id="lp-min-sec" type="number" style={{ width: '126px' }} value={getLVal('minSec')} onChange={(e) => setLVal('minSec', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="lp-min-age">Minimum Age</label>
                  <input id="lp-min-age" type="number" style={{ width: '126px' }} value={getLVal('minAge')} onChange={(e) => setLVal('minAge', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="lp-max-age">Maximum Age</label>
                  <input id="lp-max-age" type="number" style={{ width: '126px' }} value={getLVal('maxAge')} onChange={(e) => setLVal('maxAge', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="lp-lock-per">Lock in Period</label>
                  <input id="lp-lock-per" type="text" style={{ width: '126px' }} value={getLVal('lockPer')} onChange={(e) => setLVal('lockPer', e.target.value)} />
                  {yesNoSelect('lockPerYn')}
                </div>
                <div className="product-field">
                  <label htmlFor="lp-lock-ten">Lock in Tenure</label>
                  <input id="lp-lock-ten" type="number" style={{ width: '126px' }} value={getLVal('lockTen')} onChange={(e) => setLVal('lockTen', e.target.value)} />
                  <span style={{ fontSize: '12px', color: '#173d66', fontWeight: 600 }}>mths</span>
                </div>

                <div className="product-field">
                  <label htmlFor="lp-premature">Pre-mature Charges</label>
                  <input id="lp-premature" type="text" style={{ width: '126px' }} value={getLVal('premature')} onChange={(e) => setLVal('premature', e.target.value)} />
                  {yesNoSelect('prematureYn')}
                </div>
                <div className="product-field">
                  <label htmlFor="lp-op-perm">Operation permitted for no of times</label>
                  <input id="lp-op-perm" type="text" style={{ width: '126px' }} value={getLVal('opPerm')} onChange={(e) => setLVal('opPerm', e.target.value)} />
                  {yesNoSelect('opPermYn')}
                </div>

                <div className="product-field">
                  <label htmlFor="lp-num-times">Number of Times permitted</label>
                  <input id="lp-num-times" type="number" style={{ width: '126px' }} value={getLVal('numTimes')} onChange={(e) => setLVal('numTimes', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="lp-freq-op">Frequency of operation</label>
                  <input id="lp-freq-op" type="text" style={{ width: '126px' }} value={getLVal('freqOp')} onChange={(e) => setLVal('freqOp', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="lp-rent-per">Rent period</label>
                  <input id="lp-rent-per" type="number" style={{ width: '126px' }} value={getLVal('rentPer')} onChange={(e) => setLVal('rentPer', e.target.value)} />
                  <span style={{ fontSize: '12px', color: '#173d66', fontWeight: 600 }}>mths</span>
                </div>
                <div className="product-field">
                  <label htmlFor="lp-rent-adv">Rent in Advance</label>
                  <input id="lp-rent-adv" type="text" style={{ width: '126px' }} value={getLVal('rentAdv')} onChange={(e) => setLVal('rentAdv', e.target.value)} />
                  {yesNoSelect('rentAdvYn')}
                </div>

                <div className="product-field">
                  <label htmlFor="lp-rent-ac">Rent A/c ID</label>
                  <input id="lp-rent-ac" type="text" style={{ width: '126px' }} value={getLVal('rentAc')} onChange={(e) => setLVal('rentAc', e.target.value)} />
                </div>
                <div className="product-field">
                  <label htmlFor="lp-deb-mand">Debit Account Mandatory</label>
                  <input id="lp-deb-mand" type="text" style={{ width: '126px' }} value={getLVal('debMand')} onChange={(e) => setLVal('debMand', e.target.value)} />
                  {yesNoSelect('debMandYn')}
                </div>

                <div className="product-field">
                  <label htmlFor="lp-minor">Minor Account Allowed</label>
                  <input id="lp-minor" type="text" style={{ width: '126px' }} value={getLVal('minor')} onChange={(e) => setLVal('minor', e.target.value)} />
                  {yesNoSelect('minorYn')}
                </div>
                <div className="product-field">
                  <label htmlFor="lp-freq-rent">Frequency of Rent Collection</label>
                  <input id="lp-freq-rent" type="text" style={{ width: '126px' }} value={getLVal('freqRent')} onChange={(e) => setLVal('freqRent', e.target.value)} />
                </div>

                <div className="product-field">
                  <label htmlFor="lp-sms-due">SMS for Rent due</label>
                  <input id="lp-sms-due" type="text" style={{ width: '126px' }} value={getLVal('smsDue')} onChange={(e) => setLVal('smsDue', e.target.value)} />
                  {yesNoSelect('smsDueYn')}
                </div>
                <div className="product-field">
                  <label htmlFor="lp-sms-op">SMS for Locker Operation</label>
                  <input id="lp-sms-op" type="text" style={{ width: '126px' }} value={getLVal('smsOp')} onChange={(e) => setLVal('smsOp', e.target.value)} />
                  {yesNoSelect('smsOpYn')}
                </div>

                <div className="product-field">
                  <label htmlFor="lp-ac-gen">Account Generation</label>
                  <input id="lp-ac-gen" type="text" style={{ width: '126px' }} value={getLVal('acGen')} onChange={(e) => setLVal('acGen', e.target.value)} />
                  {yesNoSelect('acGenYn')}
                </div>
                <div className="product-field">
                  <label htmlFor="lp-joint">Allow Joint Operations</label>
                  <input id="lp-joint" type="text" style={{ width: '126px' }} value={getLVal('joint')} onChange={(e) => setLVal('joint', e.target.value)} />
                  {yesNoSelect('jointYn')}
                </div>

                <div className="product-field" style={{ marginTop: '14px' }}>
                  <label htmlFor="lp-last-rent">Last Rent Applied Date</label>
                  <input id="lp-last-rent" type="date" style={{ width: '126px' }} value={getLVal('lastRent')} onChange={(e) => setLVal('lastRent', e.target.value)} />
                </div>
                <div className="product-field" style={{ marginTop: '14px' }}>
                  <label htmlFor="lp-next-rent">Next Rent Applied Date</label>
                  <input id="lp-next-rent" type="date" style={{ width: '126px' }} value={getLVal('nextRent')} onChange={(e) => setLVal('nextRent', e.target.value)} />
                </div>
              </div>

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Locker Parameters validated.')}>OK</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="ppt-btn ppt-btn-submit" type="button" onClick={() => notify('Locker Parameters saved.')}>Submit</button>
              <button className="ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 38: Lock Master
  if (page === 'product-locker-lock-master') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Lock Master" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Lock Master</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="deposit-screen-actions" style={{ marginBottom: '8px' }}>
                <button className="ppt-btn" type="button" onClick={() => setShowLockAddModal(true)}>Add Row</button>
              </div>
              <div className="product-table-wrapper">
                <table className="product-table">
                  <thead>
                    <tr>
                      <th>Lock Type</th>
                      <th>Vault No</th>
                      <th>Cabinet Make / Model No</th>
                      <th>Size</th>
                      <th>No of Boxes</th>
                      <th>Period (months)</th>
                      <th>Rent Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lockRows.map((row, idx) => (
                      <tr key={idx}>
                        <td><input value={row.lockType} onChange={(e) => updateRowIn(setLockRows, idx, 'lockType', e.target.value)} /></td>
                        <td><input value={row.vaultNo} onChange={(e) => updateRowIn(setLockRows, idx, 'vaultNo', e.target.value)} /></td>
                        <td><input value={row.makeModel} onChange={(e) => updateRowIn(setLockRows, idx, 'makeModel', e.target.value)} /></td>
                        <td><input value={row.size} onChange={(e) => updateRowIn(setLockRows, idx, 'size', e.target.value)} /></td>
                        <td><input value={row.noOfBoxes} onChange={(e) => updateRowIn(setLockRows, idx, 'noOfBoxes', e.target.value)} /></td>
                        <td><input value={row.period} onChange={(e) => updateRowIn(setLockRows, idx, 'period', e.target.value)} /></td>
                        <td><input value={row.rentAmount} onChange={(e) => updateRowIn(setLockRows, idx, 'rentAmount', e.target.value)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {showLockAddModal && (
                <div style={{ marginTop: '14px', padding: '14px', border: '1px solid #8da7b7', background: '#f4f9fd', maxWidth: '400px', borderRadius: '4px' }}>
                  <div className="product-grid-1">
                    <div className="product-field"><label>Lock Type</label><input style={{ width: '106px' }} value={lockDraft.lockType} onChange={(e) => setLockDraft({ ...lockDraft, lockType: e.target.value })} /></div>
                    <div className="product-field"><label>Vault No</label><input style={{ width: '106px' }} value={lockDraft.vaultNo} onChange={(e) => setLockDraft({ ...lockDraft, vaultNo: e.target.value })} /></div>
                    <div className="product-field"><label>Make / Model</label><input style={{ width: '106px' }} value={lockDraft.makeModel} onChange={(e) => setLockDraft({ ...lockDraft, makeModel: e.target.value })} /></div>
                    <div className="product-field"><label>Size</label><input style={{ width: '106px' }} value={lockDraft.size} onChange={(e) => setLockDraft({ ...lockDraft, size: e.target.value })} /></div>
                    <div className="product-field"><label>No of Boxes</label><input style={{ width: '106px' }} value={lockDraft.noOfBoxes} onChange={(e) => setLockDraft({ ...lockDraft, noOfBoxes: e.target.value })} /></div>
                    <div className="product-field"><label>Period</label><input style={{ width: '106px' }} value={lockDraft.period} onChange={(e) => setLockDraft({ ...lockDraft, period: e.target.value })} /></div>
                    <div className="product-field"><label>Rent</label><input style={{ width: '106px' }} value={lockDraft.rentAmount} onChange={(e) => setLockDraft({ ...lockDraft, rentAmount: e.target.value })} /></div>
                  </div>
                  <div className="deposit-screen-actions" style={{ marginTop: '10px', gap: '8px' }}>
                    <button
                      className="ppt-btn ppt-btn-submit"
                      type="button"
                      onClick={() => {
                        setLockRows((prev) => [...prev, lockDraft])
                        setLockDraft({ lockType: '', vaultNo: '', makeModel: '', size: '', noOfBoxes: '', period: '', rentAmount: '' })
                        setShowLockAddModal(false)
                      }}
                    >
                      Submit
                    </button>
                    <button className="ppt-btn ppt-btn-cancel" type="button" onClick={() => setShowLockAddModal(false)}>Cancel</button>
                  </div>
                </div>
              )}

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Lock Master validated.')}>OK</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="ppt-btn ppt-btn-submit" type="button" onClick={() => notify('Lock Master submitted.')}>Submit</button>
              <button className="ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 39: Key Mapping
  if (page === 'product-locker-key-mapping') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Key Mapping" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Key Mapping</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="deposit-screen-actions" style={{ marginBottom: '8px' }}>
                <button className="ppt-btn" type="button" onClick={() => setShowKeyAddModal(true)}>Add Row</button>
              </div>
              <div className="product-table-wrapper">
                <table className="product-table">
                  <thead>
                    <tr>
                      <th>Lock Type</th>
                      <th>Locker No</th>
                      <th>Lock Serial No</th>
                      <th>Key Serial No</th>
                      <th>Master Key No</th>
                      <th>Lock Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {keyRows.map((row, idx) => (
                      <tr key={idx}>
                        <td><input value={row.lockType} onChange={(e) => updateRowIn(setKeyRows, idx, 'lockType', e.target.value)} /></td>
                        <td><input value={row.lockerNo} onChange={(e) => updateRowIn(setKeyRows, idx, 'lockerNo', e.target.value)} /></td>
                        <td><input value={row.lockSerialNo} onChange={(e) => updateRowIn(setKeyRows, idx, 'lockSerialNo', e.target.value)} /></td>
                        <td><input value={row.keySerialNo} onChange={(e) => updateRowIn(setKeyRows, idx, 'keySerialNo', e.target.value)} /></td>
                        <td><input value={row.masterKeyNo} onChange={(e) => updateRowIn(setKeyRows, idx, 'masterKeyNo', e.target.value)} /></td>
                        <td><input value={row.lockStatus} onChange={(e) => updateRowIn(setKeyRows, idx, 'lockStatus', e.target.value)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {showKeyAddModal && (
                <div style={{ marginTop: '14px', padding: '14px', border: '1px solid #8da7b7', background: '#f4f9fd', maxWidth: '360px', borderRadius: '4px' }}>
                  <div className="product-grid-1">
                    <div className="product-field"><label>Lock Type</label><input style={{ width: '106px' }} value={keyDraft.lockType} onChange={(e) => setKeyDraft({ ...keyDraft, lockType: e.target.value })} /></div>
                    <div className="product-field"><label>Locker No</label><input style={{ width: '106px' }} value={keyDraft.lockerNo} onChange={(e) => setKeyDraft({ ...keyDraft, lockerNo: e.target.value })} /></div>
                    <div className="product-field"><label>Lock Serial No</label><input style={{ width: '106px' }} value={keyDraft.lockSerialNo} onChange={(e) => setKeyDraft({ ...keyDraft, lockSerialNo: e.target.value })} /></div>
                    <div className="product-field"><label>Key Serial No</label><input style={{ width: '106px' }} value={keyDraft.keySerialNo} onChange={(e) => setKeyDraft({ ...keyDraft, keySerialNo: e.target.value })} /></div>
                    <div className="product-field"><label>Master Key No</label><input style={{ width: '106px' }} value={keyDraft.masterKeyNo} onChange={(e) => setKeyDraft({ ...keyDraft, masterKeyNo: e.target.value })} /></div>
                  </div>
                  <div className="deposit-screen-actions" style={{ marginTop: '10px', gap: '8px' }}>
                    <button
                      className="ppt-btn ppt-btn-submit"
                      type="button"
                      onClick={() => {
                        setKeyRows((prev) => [...prev, { ...keyDraft, lockStatus: 'Vacant' }])
                        setKeyDraft({ lockType: '', lockerNo: '', lockSerialNo: '', keySerialNo: '', masterKeyNo: '' })
                        setShowKeyAddModal(false)
                      }}
                    >
                      Submit
                    </button>
                    <button className="ppt-btn ppt-btn-cancel" type="button" onClick={() => setShowKeyAddModal(false)}>Cancel</button>
                  </div>
                </div>
              )}

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Key Mapping validated.')}>OK</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="ppt-btn ppt-btn-submit" type="button" onClick={() => notify('Key Mapping submitted.')}>Submit</button>
              <button className="ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slide 40: Locker Master
  if (page === 'product-locker-master') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Locker Master" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Locker Master</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              <div className="deposit-screen-actions" style={{ marginBottom: '8px' }}>
                <button
                  className="ppt-btn"
                  type="button"
                  onClick={() => {
                    if (!isLastRowComplete(lockerMasterRows, ['lockerNo', 'lockType'])) {
                      notify(ROW_VALIDATION_MESSAGE)
                      return
                    }
                    setStatusMessage('')
                    setLockerMasterRows((prev) => [
                      ...prev,
                      { lockerNo: '', lockType: '', customerNo: '', name: '', mobile: '', emailId: '', tenure: '', rentAmount: '', lockerStatus: '' },
                    ])
                  }}
                >
                  Add Row
                </button>
              </div>
              <div className="product-table-wrapper">
                <table className="product-table">
                  <thead>
                    <tr>
                      <th>Locker No</th>
                      <th>Lock Type</th>
                      <th>Customer No</th>
                      <th>Name</th>
                      <th>Mobile</th>
                      <th>Email ID</th>
                      <th>Tenure</th>
                      <th>Rent Amount</th>
                      <th>Locker Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lockerMasterRows.map((row, idx) => (
                      <tr key={idx}>
                        <td><input value={row.lockerNo} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'lockerNo', e.target.value)} /></td>
                        <td><input value={row.lockType} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'lockType', e.target.value)} /></td>
                        <td><input value={row.customerNo} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'customerNo', e.target.value)} /></td>
                        <td><input value={row.name} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'name', e.target.value)} /></td>
                        <td><input value={row.mobile} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'mobile', e.target.value)} /></td>
                        <td><input value={row.emailId} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'emailId', e.target.value)} /></td>
                        <td><input value={row.tenure} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'tenure', e.target.value)} /></td>
                        <td><input value={row.rentAmount} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'rentAmount', e.target.value)} /></td>
                        <td><input value={row.lockerStatus} onChange={(e) => updateRowIn(setLockerMasterRows, idx, 'lockerStatus', e.target.value)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Locker Master validated.')}>OK</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="ppt-btn ppt-btn-submit" type="button" onClick={() => notify('Locker Master submitted.')}>Submit</button>
              <button className="ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slides 41-44: Locker Master Maintenance (4 tabs)
  if (page === 'product-locker-maintenance') {
    const maintTabs = ['Basic Info', 'Related Party', 'Address', 'Deposit & Charges']
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Locker Master Maintenance" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar" role="tablist">
            {maintTabs.map((tab, idx) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={lockerMaintTab === idx}
                className={`tab-btn ${lockerMaintTab === idx ? 'active' : ''}`}
                onClick={() => {
                  setStatusMessage('')
                  setLockerMaintTab(idx)
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="work-area product-work-area">
            <div className="product-form-content">
              {lockerMaintTab === 0 && (
                <div className="product-grid-2">
                  <div className="product-field">
                    <label htmlFor="lm-cust">Customer No</label>
                    <input id="lm-cust" style={{ width: '126px' }} value={getMVal('custNo')} onChange={(e) => setMVal('custNo', e.target.value)} />
                    <label htmlFor="lm-wait" style={{ width: '115px' }}>WaitList Ref No</label>
                    <input id="lm-wait" style={{ width: '126px' }} value={getMVal('waitRef')} onChange={(e) => setMVal('waitRef', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-eff">Effective Date</label>
                    <input id="lm-eff" type="date" style={{ width: '126px' }} value={getMVal('effDate')} onChange={(e) => setMVal('effDate', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-prod">Product Code</label>
                    <input id="lm-prod" style={{ width: '55px' }} value={getMVal('prodCode')} onChange={(e) => setMVal('prodCode', e.target.value)} />
                    <input aria-label="Product Description" style={{ width: '348px' }} value={getMVal('prodDesc')} onChange={(e) => setMVal('prodDesc', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-branch">Branch</label>
                    <input id="lm-branch" style={{ width: '126px' }} value={getMVal('branch')} onChange={(e) => setMVal('branch', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-title">Name</label>
                    <input id="lm-title" style={{ width: '55px' }} value={getMVal('title')} onChange={(e) => setMVal('title', e.target.value)} />
                    <input aria-label="First Name" style={{ width: '126px' }} value={getMVal('firstName')} onChange={(e) => setMVal('firstName', e.target.value)} />
                    <input aria-label="Middle Name" style={{ width: '126px' }} value={getMVal('middleName')} onChange={(e) => setMVal('middleName', e.target.value)} />
                    <input aria-label="Last Name" style={{ width: '126px' }} value={getMVal('lastName')} onChange={(e) => setMVal('lastName', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-ac-status">Account Status</label>
                    <input id="lm-ac-status" style={{ width: '126px' }} value={getMVal('acStatus')} onChange={(e) => setMVal('acStatus', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-mode">Mode of Operation</label>
                    <input id="lm-mode" style={{ width: '126px' }} value={getMVal('mode')} onChange={(e) => setMVal('mode', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-ctype">Customer Type</label>
                    <input id="lm-ctype" style={{ width: '126px' }} value={getMVal('custType')} onChange={(e) => setMVal('custType', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-dob">Date of Birth</label>
                    <input id="lm-dob" type="date" style={{ width: '126px' }} value={getMVal('dob')} onChange={(e) => setMVal('dob', e.target.value)} />
                    <label htmlFor="lm-age" style={{ width: '48px' }}>Age</label>
                    <input id="lm-age" type="number" style={{ width: '64px' }} value={getMVal('age')} onChange={(e) => setMVal('age', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-risk">Risk Rating</label>
                    <input id="lm-risk" style={{ width: '126px' }} value={getMVal('risk')} onChange={(e) => setMVal('risk', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-ccat">Customer Category</label>
                    <input id="lm-ccat" style={{ width: '126px' }} value={getMVal('custCat')} onChange={(e) => setMVal('custCat', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-ten">Tenure</label>
                    <input id="lm-ten" type="number" style={{ width: '126px' }} value={getMVal('tenure')} onChange={(e) => setMVal('tenure', e.target.value)} />
                    <span style={{ fontSize: '12px', color: '#173d66', fontWeight: 600 }}>months</span>
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-numop">Number of Operation</label>
                    <input id="lm-numop" type="number" style={{ width: '126px' }} value={getMVal('numOp')} onChange={(e) => setMVal('numOp', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-freqop">Frequency of Operation</label>
                    <input id="lm-freqop" style={{ width: '126px' }} value={getMVal('freqOp')} onChange={(e) => setMVal('freqOp', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-staff">Staff Indicator</label>
                    <input id="lm-staff" style={{ width: '126px' }} value={getMVal('staff')} onChange={(e) => setMVal('staff', e.target.value)} />
                    <label htmlFor="lm-empid" style={{ width: '92px' }}>Employee ID</label>
                    <input id="lm-empid" style={{ width: '64px' }} value={getMVal('empId')} onChange={(e) => setMVal('empId', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-rentpay">Rent Payable</label>
                    <input id="lm-rentpay" style={{ width: '126px' }} value={getMVal('rentPay')} onChange={(e) => setMVal('rentPay', e.target.value)} />
                    <select aria-label="Rent Payable Yes or No" style={{ width: '67px' }} value={getMVal('rentPayYn', 'Yes')} onChange={(e) => setMVal('rentPayYn', e.target.value)}>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-link">Link Account ID</label>
                    <input id="lm-link" style={{ width: '126px' }} value={getMVal('linkAc')} onChange={(e) => setMVal('linkAc', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-rstart">Rent Start Date</label>
                    <input id="lm-rstart" type="date" style={{ width: '126px' }} value={getMVal('rentStart')} onChange={(e) => setMVal('rentStart', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-rdue">Next Rent Due Date</label>
                    <input id="lm-rdue" type="date" style={{ width: '126px' }} value={getMVal('nextRentDue')} onChange={(e) => setMVal('nextRentDue', e.target.value)} />
                  </div>
                  <div className="product-field">
                    <label htmlFor="lm-adv">Advance Rent Paid period</label>
                    <input id="lm-adv" style={{ width: '126px' }} value={getMVal('advRent')} onChange={(e) => setMVal('advRent', e.target.value)} />
                  </div>

                  <div className="product-field">
                    <label htmlFor="lm-rm">Relationship Manager</label>
                    <input id="lm-rm" style={{ width: '54px' }} value={getMVal('rmCode')} onChange={(e) => setMVal('rmCode', e.target.value)} />
                    <input aria-label="Relationship Manager Name" style={{ width: '326px' }} value={getMVal('rmName')} onChange={(e) => setMVal('rmName', e.target.value)} />
                  </div>
                </div>
              )}

              {lockerMaintTab === 1 && (
                <div>
                  <div className="deposit-screen-actions" style={{ marginBottom: '8px' }}>
                    <button
                      className="ppt-btn"
                      type="button"
                      onClick={() => {
                        if (!isLastRowComplete(maintRelatedRows, ['nameType', 'name'])) {
                          notify(ROW_VALIDATION_MESSAGE)
                          return
                        }
                        setStatusMessage('')
                        setMaintRelatedRows((prev) => [
                          ...prev,
                          { sr: prev.length + 1, nameType: '', customerNo: '', name: '', relation: '', designation: '', status: '' },
                        ])
                      }}
                    >
                      Add Row
                    </button>
                  </div>
                  <div className="product-table-wrapper">
                    <table className="product-table">
                      <thead>
                        <tr>
                          <th>Sr</th>
                          <th>Name Type</th>
                          <th>Customer No</th>
                          <th>Name</th>
                          <th>Relation</th>
                          <th>Designation</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {maintRelatedRows.map((row, idx) => (
                          <tr key={idx}>
                            <td>{row.sr}</td>
                            <td><input value={row.nameType} onChange={(e) => updateRowIn(setMaintRelatedRows, idx, 'nameType', e.target.value)} /></td>
                            <td><input value={row.customerNo} onChange={(e) => updateRowIn(setMaintRelatedRows, idx, 'customerNo', e.target.value)} /></td>
                            <td><input value={row.name} onChange={(e) => updateRowIn(setMaintRelatedRows, idx, 'name', e.target.value)} /></td>
                            <td><input value={row.relation} onChange={(e) => updateRowIn(setMaintRelatedRows, idx, 'relation', e.target.value)} /></td>
                            <td><input value={row.designation} onChange={(e) => updateRowIn(setMaintRelatedRows, idx, 'designation', e.target.value)} /></td>
                            <td><input value={row.status} onChange={(e) => updateRowIn(setMaintRelatedRows, idx, 'status', e.target.value)} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {lockerMaintTab === 2 && (
                <div className="product-grid-1" style={{ gap: '10px' }}>
                  <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                    <div className="product-field"><label>Address Type</label><input style={{ width: '128px' }} value={getMVal('addrType')} onChange={(e) => setMVal('addrType', e.target.value)} /></div>
                    <div className="product-field"><label>Address Valid from</label><input type="date" style={{ width: '128px' }} value={getMVal('addrValid')} onChange={(e) => setMVal('addrValid', e.target.value)} /></div>
                    <div className="product-field"><label>No of yrs</label><input type="number" style={{ width: '128px' }} value={getMVal('noOfYrs')} onChange={(e) => setMVal('noOfYrs', e.target.value)} /></div>
                  </div>
                  <div className="product-field"><label>Flat / House No</label><input style={{ width: '453px' }} value={getMVal('flat')} onChange={(e) => setMVal('flat', e.target.value)} /></div>
                  <div className="product-field"><label>Road / Street Name</label><input style={{ width: '453px' }} value={getMVal('road')} onChange={(e) => setMVal('road', e.target.value)} /></div>
                  <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                    <div className="product-field"><label>Landmark</label><input style={{ width: '453px' }} value={getMVal('landmark')} onChange={(e) => setMVal('landmark', e.target.value)} /></div>
                    <div className="product-field"><label>Town</label><input style={{ width: '198px' }} value={getMVal('town')} onChange={(e) => setMVal('town', e.target.value)} /></div>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <div className="product-field"><label>City</label><input style={{ width: '198px' }} value={getMVal('city')} onChange={(e) => setMVal('city', e.target.value)} /></div>
                    <div className="product-field"><label>State</label><input style={{ width: '198px' }} value={getMVal('state')} onChange={(e) => setMVal('state', e.target.value)} /></div>
                    <div className="product-field"><label>PinCode</label><input style={{ width: '132px' }} value={getMVal('pincode')} onChange={(e) => setMVal('pincode', e.target.value)} /></div>
                    <div className="product-field"><label>Country</label><input style={{ width: '132px' }} value={getMVal('country')} onChange={(e) => setMVal('country', e.target.value)} /></div>
                  </div>
                  <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                    <div className="product-field"><label>Mobile</label><input style={{ width: '198px' }} value={getMVal('mobile')} onChange={(e) => setMVal('mobile', e.target.value)} /></div>
                    <div className="product-field"><label>Email ID</label><input type="email" style={{ width: '198px' }} value={getMVal('email')} onChange={(e) => setMVal('email', e.target.value)} /></div>
                  </div>
                </div>
              )}

              {lockerMaintTab === 3 && (
                <div>
                  <div className="product-field" style={{ marginBottom: '12px' }}>
                    <label>Agreement Date</label>
                    <input type="date" style={{ width: '126px' }} value={getMVal('agreementDate')} onChange={(e) => setMVal('agreementDate', e.target.value)} />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <button
                      className="ppt-btn"
                      type="button"
                      onClick={() => {
                        if (!isLastRowComplete(maintSecurityRows, ['branch', 'customerNo'])) {
                          notify(ROW_VALIDATION_MESSAGE)
                          return
                        }
                        setStatusMessage('')
                        setMaintSecurityRows((prev) => [...prev, ...createBlankSecurityRows(1)])
                      }}
                    >
                      Add Lien
                    </button>
                    <strong style={{ color: '#173d66', fontSize: '13px' }}>Security Deposit Details</strong>
                    <span />
                  </div>
                  <div className="product-table-wrapper">
                    <table className="product-table">
                      <thead>
                        <tr>
                          <th>Branch</th>
                          <th>Customer No</th>
                          <th>Name</th>
                          <th>Date of Deposit</th>
                          <th>Tenure</th>
                          <th>Maturity Date</th>
                          <th>Maturity Value</th>
                          <th>Status</th>
                          <th>Lien Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {maintSecurityRows.map((row, idx) => (
                          <tr key={idx}>
                            <td><input value={row.branch} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'branch', e.target.value)} /></td>
                            <td><input value={row.customerNo} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'customerNo', e.target.value)} /></td>
                            <td><input value={row.name} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'name', e.target.value)} /></td>
                            <td><input value={row.dateOfDeposit} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'dateOfDeposit', e.target.value)} /></td>
                            <td><input value={row.tenure} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'tenure', e.target.value)} /></td>
                            <td><input value={row.maturityDate} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'maturityDate', e.target.value)} /></td>
                            <td><input value={row.maturityValue} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'maturityValue', e.target.value)} /></td>
                            <td><input value={row.status} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'status', e.target.value)} /></td>
                            <td><input value={row.lienStatus} onChange={(e) => updateRowIn(setMaintSecurityRows, idx, 'lienStatus', e.target.value)} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="product-grid-2" style={{ marginTop: '12px', marginBottom: '12px' }}>
                    <div className="product-field">
                      <label>Total Security Lien</label>
                      <input style={{ width: '126px' }} value={getMVal('totalLien')} onChange={(e) => setMVal('totalLien', e.target.value)} />
                    </div>
                    <div className="product-field">
                      <label>Locker Allotment</label>
                      <input style={{ width: '126px' }} value={getMVal('allotment')} onChange={(e) => setMVal('allotment', e.target.value)} />
                      <select aria-label="Locker Allotment Yes or No" style={{ width: '67px' }} value={getMVal('allotmentYn', 'Yes')} onChange={(e) => setMVal('allotmentYn', e.target.value)}>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <button
                      className="ppt-btn"
                      type="button"
                      onClick={() => {
                        if (!isLastRowComplete(maintFeesRows, ['chargesCode', 'rentAmount'])) {
                          notify(ROW_VALIDATION_MESSAGE)
                          return
                        }
                        setStatusMessage('')
                        setMaintFeesRows((prev) => [...prev, ...createBlankFeesRows(1)])
                      }}
                    >
                      Add Lien
                    </button>
                    <strong style={{ color: '#173d66', fontSize: '13px' }}>Fees &amp; Charges</strong>
                    <span />
                  </div>
                  <div className="product-table-wrapper">
                    <table className="product-table">
                      <thead>
                        <tr>
                          <th>Charges Code</th>
                          <th>Tenure</th>
                          <th>Rent Amount</th>
                          <th>Frequency</th>
                          <th>GST</th>
                          <th>Rent A/c ID</th>
                        </tr>
                      </thead>
                      <tbody>
                        {maintFeesRows.map((row, idx) => (
                          <tr key={idx}>
                            <td><input value={row.chargesCode} onChange={(e) => updateRowIn(setMaintFeesRows, idx, 'chargesCode', e.target.value)} /></td>
                            <td><input value={row.tenure} onChange={(e) => updateRowIn(setMaintFeesRows, idx, 'tenure', e.target.value)} /></td>
                            <td><input value={row.rentAmount} onChange={(e) => updateRowIn(setMaintFeesRows, idx, 'rentAmount', e.target.value)} /></td>
                            <td><input value={row.frequency} onChange={(e) => updateRowIn(setMaintFeesRows, idx, 'frequency', e.target.value)} /></td>
                            <td><input value={row.gst} onChange={(e) => updateRowIn(setMaintFeesRows, idx, 'gst', e.target.value)} /></td>
                            <td><input value={row.rentAcId} onChange={(e) => updateRowIn(setMaintFeesRows, idx, 'rentAcId', e.target.value)} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Locker Master Maintenance validated.')}>OK</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button className="ppt-btn ppt-btn-submit" type="button" onClick={() => notify('Locker Master Maintenance submitted.')}>Submit</button>
              <button className="ppt-btn ppt-btn-cancel" type="button" onClick={onBack}>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // Slides 45-46: Locker Waiting Register
  if (page === 'product-locker-waiting') {
    return (
      <main className="cif-app product-page">
        <BankingHeader pageTitle="Locker Waiting Register" {...headerProps} />
        <section className="cif-frame">
          <div className="tab-bar product-tab-bar">
            <button type="button" className="tab-btn active">Locker Waiting Register</button>
          </div>
          <div className="work-area product-work-area">
            <div className="product-form-content">
              {!waitingFormOpen ? (
                <div>
                  <div className="deposit-screen-actions" style={{ marginBottom: '8px' }}>
                    <button className="ppt-btn" type="button" onClick={() => setWaitingFormOpen(true)}>Create New</button>
                  </div>
                  <div className="product-table-wrapper">
                    <table className="product-table">
                      <thead>
                        <tr>
                          <th>Reference No</th>
                          <th>Appln Date</th>
                          <th>Branch</th>
                          <th>Customer No</th>
                          <th>Name</th>
                          <th>Mobile</th>
                          <th>Email ID</th>
                          <th>Locker Type</th>
                          <th>Tenure</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {waitingRows.map((row, idx) => (
                          <tr key={idx}>
                            <td><input value={row.referenceNo} onChange={(e) => updateRowIn(setWaitingRows, idx, 'referenceNo', e.target.value)} /></td>
                            <td><input value={row.applnDate} onChange={(e) => updateRowIn(setWaitingRows, idx, 'applnDate', e.target.value)} /></td>
                            <td><input value={row.branch} onChange={(e) => updateRowIn(setWaitingRows, idx, 'branch', e.target.value)} /></td>
                            <td><input value={row.customerNo} onChange={(e) => updateRowIn(setWaitingRows, idx, 'customerNo', e.target.value)} /></td>
                            <td><input value={row.name} onChange={(e) => updateRowIn(setWaitingRows, idx, 'name', e.target.value)} /></td>
                            <td><input value={row.mobile} onChange={(e) => updateRowIn(setWaitingRows, idx, 'mobile', e.target.value)} /></td>
                            <td><input value={row.emailId} onChange={(e) => updateRowIn(setWaitingRows, idx, 'emailId', e.target.value)} /></td>
                            <td><input value={row.lockerType} onChange={(e) => updateRowIn(setWaitingRows, idx, 'lockerType', e.target.value)} /></td>
                            <td><input value={row.tenure} onChange={(e) => updateRowIn(setWaitingRows, idx, 'tenure', e.target.value)} /></td>
                            <td><input value={row.status} onChange={(e) => updateRowIn(setWaitingRows, idx, 'status', e.target.value)} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="product-grid-2">
                  <div className="product-field"><label>Reference No</label><input style={{ width: '128px' }} value={getWVal('referenceNo')} onChange={(e) => setWVal('referenceNo', e.target.value)} /></div>
                  <div className="product-field"><label>Effective Date</label><input type="date" style={{ width: '128px' }} value={getWVal('effectiveDate')} onChange={(e) => setWVal('effectiveDate', e.target.value)} /></div>

                  <div className="product-field"><label>Customer No</label><input style={{ width: '128px' }} value={getWVal('customerNo')} onChange={(e) => setWVal('customerNo', e.target.value)} /></div>
                  <div className="product-field"><label>Branch</label><input style={{ width: '128px' }} value={getWVal('branch')} onChange={(e) => setWVal('branch', e.target.value)} /></div>

                  <div className="product-field" style={{ gridColumn: '1 / span 2' }}><label>Name</label><input style={{ width: '342px' }} value={getWVal('name')} onChange={(e) => setWVal('name', e.target.value)} /></div>

                  <div className="product-field"><label>Link Account No</label><input style={{ width: '128px' }} value={getWVal('linkAccountNo')} onChange={(e) => setWVal('linkAccountNo', e.target.value)} /></div>
                  <div className="product-field"><label>Account Status</label><input style={{ width: '128px' }} value={getWVal('accountStatus')} onChange={(e) => setWVal('accountStatus', e.target.value)} /></div>

                  <div className="product-field"><label>Mode of Operation</label><input style={{ width: '128px' }} value={getWVal('mode')} onChange={(e) => setWVal('mode', e.target.value)} /></div>
                  <div className="product-field"><label>Current Balance</label><input style={{ width: '128px' }} value={getWVal('currentBalance')} onChange={(e) => setWVal('currentBalance', e.target.value)} /></div>

                  <div className="product-field"><label>Staff Indicator</label><input style={{ width: '128px' }} value={getWVal('staff')} onChange={(e) => setWVal('staff', e.target.value)} /></div>
                  <div className="product-field"><label>Employee ID</label><input style={{ width: '128px' }} value={getWVal('empId')} onChange={(e) => setWVal('empId', e.target.value)} /></div>

                  <div className="product-field"><label>Locker Type</label><input style={{ width: '128px' }} value={getWVal('lockerType')} onChange={(e) => setWVal('lockerType', e.target.value)} /></div>
                  <div className="product-field"><label>Tenure</label><input style={{ width: '128px' }} value={getWVal('tenure')} onChange={(e) => setWVal('tenure', e.target.value)} /></div>

                  <div className="product-field" style={{ gridColumn: '1 / span 2' }}><label>Residential Status</label><input style={{ width: '128px' }} value={getWVal('resStatus')} onChange={(e) => setWVal('resStatus', e.target.value)} /></div>
                  <div className="product-field" style={{ gridColumn: '1 / span 2' }}><label>Flat No / Bldg Name</label><input style={{ width: '339px' }} value={getWVal('flat')} onChange={(e) => setWVal('flat', e.target.value)} /></div>

                  <div className="product-field"><label>Street Name</label><input style={{ width: '339px' }} value={getWVal('street')} onChange={(e) => setWVal('street', e.target.value)} /></div>
                  <div className="product-field"><label>Landmark</label><input style={{ width: '339px' }} value={getWVal('landmark')} onChange={(e) => setWVal('landmark', e.target.value)} /></div>

                  <div className="product-field" style={{ gridColumn: '1 / span 2', gap: '16px', flexWrap: 'wrap' }}>
                    <label>City</label><input style={{ width: '128px' }} value={getWVal('city')} onChange={(e) => setWVal('city', e.target.value)} />
                    <label style={{ width: '56px' }}>State</label><input style={{ width: '128px' }} value={getWVal('state')} onChange={(e) => setWVal('state', e.target.value)} />
                    <label style={{ width: '74px' }}>PinCode</label><input style={{ width: '128px' }} value={getWVal('pincode')} onChange={(e) => setWVal('pincode', e.target.value)} />
                  </div>

                  <div className="product-field"><label>Mobile No</label><input style={{ width: '128px' }} value={getWVal('mobile')} onChange={(e) => setWVal('mobile', e.target.value)} /></div>
                  <div className="product-field"><label>Email ID</label><input type="email" style={{ width: '225px' }} value={getWVal('email')} onChange={(e) => setWVal('email', e.target.value)} /></div>
                </div>
              )}

              <div className="deposit-screen-actions" style={{ marginTop: '16px' }}>
                <button className="ppt-btn ppt-btn-ok" type="button" onClick={() => notify('Locker Waiting Register validated.')}>OK</button>
                {statusMessage && <span className="status-banner">{statusMessage}</span>}
              </div>
            </div>
          </div>
          <div className="form-footer">
            <div className="footer-left">
              <button
                className="ppt-btn ppt-btn-submit"
                type="button"
                onClick={() => {
                  if (waitingFormOpen && waitingDraft.referenceNo) {
                    setWaitingRows((prev) => [
                      ...prev,
                      {
                        referenceNo: waitingDraft.referenceNo || '',
                        applnDate: waitingDraft.effectiveDate || '',
                        branch: waitingDraft.branch || '',
                        customerNo: waitingDraft.customerNo || '',
                        name: waitingDraft.name || '',
                        mobile: waitingDraft.mobile || '',
                        emailId: waitingDraft.email || '',
                        lockerType: waitingDraft.lockerType || '',
                        tenure: waitingDraft.tenure || '',
                        status: 'Waiting',
                      },
                    ])
                    setWaitingFormOpen(false)
                  }
                  notify('Locker Waiting Register submitted.')
                }}
              >
                Submit
              </button>
              <button
                className="ppt-btn ppt-btn-cancel"
                type="button"
                onClick={() => {
                  if (waitingFormOpen) {
                    setWaitingFormOpen(false)
                  } else {
                    onBack()
                  }
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  return null
}
