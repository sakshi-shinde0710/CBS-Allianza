import { useRef, useState } from 'react'
import IndividualCustomerMaster, { BankingHeader } from './IndividualCustomerMaster.jsx'
import CustomerLanding from './CustomerLanding.jsx'
import RemainingCustomerPages from './RemainingCustomerPages.jsx'
import DepositModule from './DepositModule.jsx'
import ProductModule from './ProductModule.jsx'
import TransactionModule from './TransactionModule.jsx'
import LoanModule from './LoanModule.jsx'
import ChargesModule from './ChargesModule.jsx'
import { allSubmodules } from './customerNavigation.js'
import './App.css'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [submoduleTitle, setSubmoduleTitle] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [searchMessage, setSearchMessage] = useState('')
  const navigationHistory = useRef([])

  const getSubmoduleTitle = (page, currentTitle) => {
    if (currentTitle) return currentTitle

    const found = allSubmodules.find((sub) => sub.page === page)
    if (found) return found.name

    if (page.startsWith('corporate-')) return 'Corporate Customer Master'
    if (page.startsWith('kyc-')) return 'KYC Master'
    if (page.startsWith('tds-documents')) return 'Signature / Photo Master'
    if (page.startsWith('tds-')) return 'TDS Updation'
    if (page.startsWith('customer-individual-')) return 'Individual Customer Master'
    if (page.startsWith('deposit-casa-')) return 'CASA Account Master'
    if (page === 'deposit-submodules') return 'Deposit Module'
    if (page.startsWith('deposit-td-nomination')) return 'Nomination Updation'
    if (page.startsWith('deposit-td-')) return 'TD Account Master'
    if (page.startsWith('deposit-dds-agent')) return 'Daily Deposit Agent Master'
    if (page.startsWith('deposit-dds-')) return 'DDS Account Module'
    if (page.startsWith('deposit-lien-')) return 'Lien Module'
    if (page === 'deposit-si-landing') return 'Standing Instructions Module'
    if (page.startsWith('deposit-si-next-date')) return 'Standing Instruction Next Execution Date Maintenance'
    if (page.startsWith('deposit-si-status')) return 'Change Standing Instruction Status'
    if (page.startsWith('deposit-si-master')) return 'Standing Instruction Master'
    if (page.startsWith('deposit-si-')) return 'Standing Instructions Module'
    if (page === 'deposit-cheque-landing') return 'Cheque Book Module'
    if (page.startsWith('deposit-cheque-stock')) return 'Cheque Book Stock Maintenance'
    if (page.startsWith('deposit-cheque-issue')) return 'Cheque Book Issuance'
    if (page.startsWith('deposit-cheque-stop')) return 'Stop Payment Maintenance'
    if (page.startsWith('deposit-cheque-enquiry')) return 'Fate of Cheque'
    if (page.startsWith('deposit-cheque-')) return 'Cheque Book Module'
    if (page === 'product-user-landing') return 'User Module'
    if (page === 'product-share-landing') return 'Share Module'
    if (page === 'product-parameters-landing') return 'Parameters Module'
    if (page === 'product-bank-landing') return 'Bank Module'
    if (page === 'product-locker-landing') return 'Locker Module'
    if (page === 'product-landing') return 'User Management'
    if (page === 'product-submodules') return 'Product & Parameters'
    if (page.startsWith('product-')) return 'Product & Parameters'
    if (page === 'txn-cash-landing') return 'Cash Transaction'
    if (page === 'txn-transfer-landing') return 'Transfer Transaction'
    if (page === 'txn-clearing-landing') return 'Clearing'
    if (page === 'txn-landing') return 'Transaction Module'
    if (page.startsWith('txn-')) return 'Transaction Module'
    if (page === 'loan-landing') return 'Loan Module'
    if (page.startsWith('loan-')) return 'Loan Module'
    if (page === 'charges-landing') return 'Charges Module'
    if (page === 'charges-charge-landing') return 'Charge'
    if (page === 'charges-tax-landing') return 'Tax'
    if (page === 'charges-list') return 'Charges List'
    if (page === 'charges-cheque-book') return 'Cheque Book Issue Charges'
    if (page === 'charges-cheque-stop') return 'Cheque Stop Payment Charges'
    if (page === 'charges-nach-return') return 'NACH / ECS / Cheque Return Charges'
    if (page === 'charges-loan-processing') return 'Loan Processing Charges'
    if (page === 'charges-sms-alert') return 'SMS Alert Charges'
    if (page === 'charges-locker-rent') return 'Locker Rent Charges'
    if (page === 'charges-atm') return 'ATM Charges'
    if (page === 'charges-tax-list') return 'Tax Code'
    if (page === 'charges-tax-form') return 'Tax Code Setup'
    if (page.startsWith('charges-')) return 'Charges Module'

    return ''
  }

  const navigateTo = (page, title) => {
    if (page !== activePage) {
      navigationHistory.current.push({
        page: activePage,
        submoduleTitle: submoduleTitle,
      })
      setActivePage(page)
      if (title) {
        setSubmoduleTitle(title)
      } else if (page === 'customer-landing' || page === 'deposit-landing' || page === 'product-landing' || page === 'txn-landing' || page === 'loan-landing' || page === 'txn-cash-landing' || page === 'txn-transfer-landing' || page === 'txn-clearing-landing' || page === 'deposit-si-landing' || page === 'deposit-cheque-landing' || page === 'product-user-landing' || page === 'product-share-landing' || page === 'product-parameters-landing' || page === 'product-bank-landing' || page === 'dashboard') {
        setSubmoduleTitle('')
      }
    } else if (title && title !== submoduleTitle) {
      setSubmoduleTitle(title)
    }
  }

  const goBack = () => {
    // If currently on any module landing page, navigate directly to dashboard
    if (activePage === 'customer-landing' || activePage === 'deposit-landing' || activePage === 'product-landing' || activePage === 'txn-landing' || activePage === 'loan-landing') {
      navigationHistory.current = []
      setActivePage('dashboard')
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Transaction Level 2 landings, return to txn-landing (3 submodule boxes)
    if (
      activePage === 'txn-cash-landing' ||
      activePage === 'txn-transfer-landing' ||
      activePage === 'txn-clearing-landing'
    ) {
      navigationHistory.current = []
      setActivePage('txn-landing')
      setSubmoduleTitle('Transaction Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Cash Transaction pages, return to txn-cash-landing
    if (
      activePage === 'txn-cash-payment' ||
      activePage === 'txn-cash-denomination' ||
      activePage === 'txn-vault-from' ||
      activePage === 'txn-vault-to' ||
      activePage === 'txn-user-to-user' ||
      activePage === 'txn-exchange-customer'
    ) {
      navigationHistory.current = []
      setActivePage('txn-cash-landing')
      setSubmoduleTitle('Cash Transaction')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Transfer Transaction pages, return to txn-transfer-landing
    if (
      activePage === 'txn-casa-to-casa' ||
      activePage === 'txn-change-status' ||
      activePage === 'txn-neft-rtgs-imps'
    ) {
      navigationHistory.current = []
      setActivePage('txn-transfer-landing')
      setSubmoduleTitle('Transfer Transaction')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Clearing pages, return to txn-clearing-landing
    if (activePage.startsWith('txn-clearing-')) {
      navigationHistory.current = []
      setActivePage('txn-clearing-landing')
      setSubmoduleTitle('Clearing')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // Fallback for any other Transaction page
    if (activePage.startsWith('txn-')) {
      navigationHistory.current = []
      setActivePage('txn-landing')
      setSubmoduleTitle('Transaction Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (activePage.startsWith('loan-')) {
      navigationHistory.current = []
      setActivePage('loan-landing')
      setSubmoduleTitle('Loan Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (activePage === 'charges-landing') {
      navigationHistory.current = []
      setActivePage('dashboard')
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (activePage === 'charges-charge-landing' || activePage === 'charges-tax-landing') {
      navigationHistory.current = []
      setActivePage('charges-landing')
      setSubmoduleTitle('Charges Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (activePage === 'charges-tax-list' || activePage === 'charges-tax-form') {
      navigationHistory.current = []
      setActivePage('charges-tax-landing')
      setSubmoduleTitle('Tax')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (activePage.startsWith('charges-')) {
      navigationHistory.current = []
      setActivePage('charges-charge-landing')
      setSubmoduleTitle('Charge')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (activePage === 'product-landing') {
      navigationHistory.current = []
      setActivePage('dashboard')
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (activePage === 'product-submodules') {
      navigationHistory.current = []
      setActivePage('product-landing')
      setSubmoduleTitle('User Management')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Product Level 2 landings or Level 1 direct pages, return to product-submodules
    if (
      activePage === 'product-user-landing' ||
      activePage === 'product-share-landing' ||
      activePage === 'product-parameters-landing' ||
      activePage === 'product-bank-landing' ||
      activePage === 'product-locker-landing' ||
      activePage === 'product-cts' ||
      activePage.startsWith('product-lookup')
    ) {
      navigationHistory.current = []
      setActivePage('product-submodules')
      setSubmoduleTitle('Product & Parameters')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on User submodules, return to product-user-landing
    if (
      activePage.startsWith('product-user-') ||
      activePage === 'product-designation-role'
    ) {
      navigationHistory.current = []
      setActivePage('product-user-landing')
      setSubmoduleTitle('User Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Share submodules, return to product-share-landing
    if (activePage.startsWith('product-share-')) {
      navigationHistory.current = []
      setActivePage('product-share-landing')
      setSubmoduleTitle('Share Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Parameters submodules, return to product-parameters-landing
    if (
      activePage.startsWith('product-cash-') ||
      activePage.startsWith('product-product-') ||
      activePage.startsWith('product-scheme-') ||
      activePage.startsWith('product-exception-') ||
      activePage.startsWith('product-param-') ||
      activePage === 'product-balance-view' ||
      activePage === 'product-loan-balance-view'
    ) {
      navigationHistory.current = []
      setActivePage('product-parameters-landing')
      setSubmoduleTitle('Parameters Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Locker submodules, return to product-locker-landing
    if (activePage.startsWith('product-locker-')) {
      navigationHistory.current = []
      setActivePage('product-locker-landing')
      setSubmoduleTitle('Locker Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Bank submodules, return to product-bank-landing
    if (
      activePage.startsWith('product-bank-') ||
      activePage.startsWith('product-branch-')
    ) {
      navigationHistory.current = []
      setActivePage('product-bank-landing')
      setSubmoduleTitle('Bank Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Deposit Submodules landing, go back to deposit-landing (Account Overview)
    if (activePage === 'deposit-submodules') {
      navigationHistory.current = []
      setActivePage('deposit-landing')
      setSubmoduleTitle('Account Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Standing Instruction landing, go back to deposit-submodules
    if (activePage === 'deposit-si-landing') {
      navigationHistory.current = []
      setActivePage('deposit-submodules')
      setSubmoduleTitle('Deposit Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Standing Instruction screen, go back to deposit-si-landing
    if (activePage.startsWith('deposit-si-')) {
      navigationHistory.current = []
      setActivePage('deposit-si-landing')
      setSubmoduleTitle('Standing Instructions Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Cheque Book landing, go back to deposit-submodules
    if (activePage === 'deposit-cheque-landing') {
      navigationHistory.current = []
      setActivePage('deposit-submodules')
      setSubmoduleTitle('Deposit Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Cheque Book screen, go back to deposit-cheque-landing
    if (activePage.startsWith('deposit-cheque-')) {
      navigationHistory.current = []
      setActivePage('deposit-cheque-landing')
      setSubmoduleTitle('Cheque Book Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If currently on any other Deposit Module page, return directly to deposit-submodules
    if (activePage.startsWith('deposit-')) {
      navigationHistory.current = []
      setActivePage('deposit-submodules')
      setSubmoduleTitle('Deposit Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If currently on any other Product & Parameters page, return directly to product-landing
    if (activePage.startsWith('product-')) {
      navigationHistory.current = []
      setActivePage('product-landing')
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If currently on any Customer page, return directly to customer-landing
    if (activePage !== 'dashboard') {
      navigationHistory.current = []
      setActivePage('customer-landing')
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    setActivePage('dashboard')
    setSubmoduleTitle('')
    setSearchValue('')
    setSearchMessage('')
  }

  const searchPages = (searchText = searchValue) => {
    const query = searchText.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!query) {
      setSearchMessage('Search for modules or submodules.')
      return
    }

    if ('customer details'.startsWith(query) || 'customer'.startsWith(query)) {
      navigateTo('customer-landing', 'Customer Details')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if ('deposit module'.startsWith(query) || 'deposit'.startsWith(query)) {
      navigateTo('deposit-landing', 'Deposit Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'product & parameters' ||
      query === 'product and parameters' ||
      query === 'product parameters' ||
      query === 'product module' ||
      'product & parameters'.startsWith(query) ||
      'product and parameters'.startsWith(query) ||
      'product parameters'.startsWith(query) ||
      'product module'.startsWith(query) ||
      'product'.startsWith(query)
    ) {
      navigateTo('product-landing', 'Product & Parameters')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'user module' ||
      query === 'user'
    ) {
      navigateTo('product-user-landing', 'User Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'share module' ||
      query === 'share'
    ) {
      navigateTo('product-share-landing', 'Share Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'parameters module' ||
      query === 'parameters'
    ) {
      navigateTo('product-parameters-landing', 'Parameters Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'bank module' ||
      query === 'bank'
    ) {
      navigateTo('product-bank-landing', 'Bank Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'locker module' ||
      query === 'locker'
    ) {
      navigateTo('product-locker-landing', 'Locker Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'transaction' ||
      query === 'transaction module' ||
      'transaction module'.startsWith(query)
    ) {
      navigateTo('txn-landing', 'Transaction Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'charges' ||
      query === 'charges module' ||
      'charges module'.startsWith(query)
    ) {
      navigateTo('charges-landing', 'Charges Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'loan' ||
      query === 'loan module' ||
      'loan module'.startsWith(query)
    ) {
      navigateTo('loan-landing', 'Loan Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'account module' ||
      'account module'.startsWith(query)
    ) {
      navigateTo('deposit-account-module', 'Account Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'standing instruction' ||
      query === 'standing instructions' ||
      query === 'standing instruction module' ||
      query === 'standing instructions module' ||
      query === 'standing' ||
      query === 'si' ||
      query === 'si module'
    ) {
      navigateTo('deposit-si-landing', 'Standing Instructions Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    if (
      query === 'cheque book' ||
      query === 'cheque book module' ||
      query === 'cheque module' ||
      query === 'cheque'
    ) {
      navigateTo('deposit-cheque-landing', 'Cheque Book Module')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    const exactMatch = allSubmodules.find((sub) =>
      sub.name.toLowerCase() === query ||
      sub.programName.toLowerCase() === query ||
      sub.tableName.toLowerCase() === query
    )

    if (exactMatch) {
      navigateTo(exactMatch.page, exactMatch.name)
      setSearchValue('')
      setSearchMessage('')
      return
    }

    const prefixMatch = allSubmodules.find((sub) =>
      sub.name.toLowerCase().startsWith(query) ||
      sub.programName.toLowerCase().startsWith(query) ||
      sub.tableName.toLowerCase().startsWith(query)
    )

    if (prefixMatch) {
      navigateTo(prefixMatch.page, prefixMatch.name)
      setSearchValue('')
      setSearchMessage('')
      return
    }

    const substringMatch = allSubmodules.find((sub) =>
      sub.name.toLowerCase().includes(query) ||
      sub.programName.toLowerCase().includes(query) ||
      sub.tableName.toLowerCase().includes(query)
    )

    if (substringMatch) {
      navigateTo(substringMatch.page, substringMatch.name)
      setSearchValue('')
      setSearchMessage('')
      return
    }

    setSearchMessage('No matching module or submodule found.')
  }

  const headerProps = {
    searchValue,
    searchMessage,
    onSearchChange: setSearchValue,
    onSearch: searchPages,
    onNavigateHome: goBack,
  }

  const currentHeading = getSubmoduleTitle(activePage, submoduleTitle)

  if (activePage === 'customer-landing') {
    return <CustomerLanding onPageChange={navigateTo} onBack={goBack} {...headerProps} />
  }

  if (activePage === 'individual-customer' || activePage.startsWith('customer-individual-')) {
    return (
      <IndividualCustomerMaster
        page={activePage === 'individual-customer' ? 'customer-individual-basic' : activePage}
        pageTitle={currentHeading || 'Individual Customer Master'}
        onPageChange={navigateTo}
        onBack={goBack}
        {...headerProps}
      />
    )
  }

  if (activePage.startsWith('deposit-')) {
    return (
      <DepositModule
        page={activePage}
        pageTitle={activePage === 'deposit-landing' ? 'Deposit Module' : currentHeading}
        onPageChange={navigateTo}
        onBack={goBack}
        {...headerProps}
      />
    )
  }

  if (activePage.startsWith('product-')) {
    return (
      <ProductModule
        page={activePage}
        pageTitle={
          activePage === 'product-landing'
            ? 'User Management'
            : activePage === 'product-submodules'
              ? 'Product & Parameters'
              : currentHeading
        }
        onPageChange={navigateTo}
        onBack={goBack}
        {...headerProps}
      />
    )
  }

  if (activePage.startsWith('txn-')) {
    return (
      <TransactionModule
        page={activePage}
        pageTitle={activePage === 'txn-landing' ? 'Transaction Module' : currentHeading}
        onPageChange={navigateTo}
        onBack={goBack}
        {...headerProps}
      />
    )
  }

  if (activePage.startsWith('loan-')) {
    return (
      <LoanModule
        page={activePage}
        pageTitle={activePage === 'loan-landing' ? 'Loan Module' : currentHeading}
        onPageChange={navigateTo}
        onBack={goBack}
        {...headerProps}
      />
    )
  }

  if (activePage.startsWith('charges-')) {
    return (
      <ChargesModule
        page={activePage}
        pageTitle={activePage === 'charges-landing' ? 'Charges Module' : currentHeading}
        onPageChange={navigateTo}
        onBack={goBack}
        {...headerProps}
      />
    )
  }

  if (activePage !== 'dashboard') {
    const module = activePage.startsWith('corporate') ? 'corporate'
      : activePage.startsWith('kyc') ? 'kyc' : 'tds'
    return (
      <RemainingCustomerPages
        key={`${module}-${currentHeading}`}
        page={activePage}
        pageTitle={currentHeading}
        onPageChange={navigateTo}
        onBack={goBack}
        {...headerProps}
      />
    )
  }

  return (
    <main className="cif-app welcome-page">
      <BankingHeader {...headerProps} pageTitle="" />
      <section className="dashboard-content" aria-labelledby="dashboard-welcome">
        <div className="module-landing" style={{ width: '100%', maxWidth: '980px', margin: '0 auto', textAlign: 'left' }}>
          <h1 id="dashboard-welcome" style={{ fontSize: '24px', color: '#173d66', marginBottom: '6px' }}>Welcome to NexCoreCBS Banking</h1>
          <p style={{ margin: '0 0 20px', color: '#555', fontSize: '13px' }}>Select a module to open its submodules, or use the search bar above.</p>
          <div className="module-box-grid">
            <button
              className="module-box"
              type="button"
              onClick={() => navigateTo('customer-landing', 'Customer Details')}
            >
              <strong>Customer Details</strong>
              <span>Individual, Corporate, CKYC, TDS & Signature Master</span>
            </button>
            <button
              className="module-box"
              type="button"
              onClick={() => navigateTo('deposit-landing', 'Deposit Module')}
            >
              <strong>Deposit Module</strong>
              <span>CASA, TD, DDS, Lien, Standing Instructions & Cheque Book</span>
            </button>
            <button
              className="module-box"
              type="button"
              onClick={() => navigateTo('product-landing', 'Product & Parameters')}
            >
              <strong>Product & Parameters</strong>
              <span>User Creation & Maintenance, Share, Scheme, Bank & Exception Masters</span>
            </button>
            <button
              className="module-box"
              type="button"
              onClick={() => navigateTo('txn-landing', 'Transaction Module')}
            >
              <strong>Transaction Module</strong>
              <span>Cash, Vault, User-to-User, CASA Transfer, NEFT/RTGS/IMPS & Clearing</span>
            </button>
            <button
              className="module-box"
              type="button"
              onClick={() => navigateTo('loan-landing', 'Loan Module')}
            >
              <strong>Loan Module</strong>
              <span>Account Creation, Gold Loan Maintenance & Deposit Loan Account Creation</span>
            </button>
            <button
              className="module-box"
              type="button"
              onClick={() => navigateTo('charges-landing', 'Charges Module')}
            >
              <strong>Charges Module</strong>
              <span>Cheque, Return, Loan Processing, SMS, Locker, ATM & Tax Code</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
