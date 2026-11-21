import { useRef, useState } from 'react'
import IndividualCustomerMaster, { BankingHeader } from './IndividualCustomerMaster.jsx'
import CustomerLanding from './CustomerLanding.jsx'
import RemainingCustomerPages from './RemainingCustomerPages.jsx'
import DepositModule from './DepositModule.jsx'
import ProductModule from './ProductModule.jsx'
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
    if (page.startsWith('kyc-')) return 'CKYC Master'
    if (page.startsWith('tds-documents')) return 'Signature / Photo Master'
    if (page.startsWith('tds-')) return 'TDS Updation'
    if (page.startsWith('customer-individual-')) return 'Individual Customer Master'
    if (page.startsWith('deposit-casa-')) return 'CASA Account Master'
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
    if (page.startsWith('product-')) return 'Product & Parameters'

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
      } else if (page === 'customer-landing' || page === 'deposit-landing' || page === 'product-landing' || page === 'deposit-si-landing' || page === 'deposit-cheque-landing' || page === 'dashboard') {
        setSubmoduleTitle('')
      }
    } else if (title && title !== submoduleTitle) {
      setSubmoduleTitle(title)
    }
  }

  const goBack = () => {
    // If currently on any module landing page, navigate directly to dashboard
    if (activePage === 'customer-landing' || activePage === 'deposit-landing' || activePage === 'product-landing') {
      navigationHistory.current = []
      setActivePage('dashboard')
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If currently on any Product & Parameters page, return directly to product-landing
    if (activePage.startsWith('product-')) {
      navigationHistory.current = []
      setActivePage('product-landing')
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    // If on Standing Instruction landing, go back to deposit-landing
    if (activePage === 'deposit-si-landing') {
      navigationHistory.current = []
      setActivePage('deposit-landing')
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

    // If on Cheque Book landing, go back to deposit-landing
    if (activePage === 'deposit-cheque-landing') {
      navigationHistory.current = []
      setActivePage('deposit-landing')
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

    // If currently on any other Deposit Module page, return directly to deposit-landing
    if (activePage.startsWith('deposit-')) {
      navigationHistory.current = []
      setActivePage('deposit-landing')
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
      'product'.startsWith(query) ||
      'parameters'.startsWith(query)
    ) {
      navigateTo('product-landing', 'Product & Parameters')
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
        pageTitle={activePage === 'product-landing' ? 'Product & Parameters' : currentHeading}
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
          <h1 id="dashboard-welcome" style={{ fontSize: '24px', color: '#173d66', marginBottom: '6px' }}>Welcome to NexCore Banking</h1>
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
          </div>
        </div>
      </section>
    </main>
  )
}
