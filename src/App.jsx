import { useRef, useState } from 'react'
import IndividualCustomerMaster, { BankingHeader } from './IndividualCustomerMaster.jsx'
import CustomerLanding from './CustomerLanding.jsx'
import RemainingCustomerPages from './RemainingCustomerPages.jsx'
import DepositModule from './DepositModule.jsx'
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
    if (page.startsWith('deposit-td-')) return 'Deposit Account Master'
    if (page.startsWith('deposit-lien-')) return 'Lien Master'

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
      } else if (page === 'customer-landing' || page === 'deposit-landing' || page === 'dashboard') {
        setSubmoduleTitle('')
      }
    } else if (title && title !== submoduleTitle) {
      setSubmoduleTitle(title)
    }
  }

  const goBack = () => {
    const isDepositPage = activePage.startsWith('deposit-') && activePage !== 'deposit-landing'
    const isCustomerPage = activePage !== 'dashboard' &&
      activePage !== 'customer-landing' &&
      !activePage.startsWith('deposit-')

    if (isDepositPage || isCustomerPage) {
      const landingPage = isDepositPage ? 'deposit-landing' : 'customer-landing'
      let landingIndex = -1
      for (let i = navigationHistory.current.length - 1; i >= 0; i--) {
        const item = navigationHistory.current[i]
        const itemPage = typeof item === 'string' ? item : item.page
        if (itemPage === landingPage) {
          landingIndex = i
          break
        }
      }
      navigationHistory.current = landingIndex >= 0
        ? navigationHistory.current.slice(0, landingIndex)
        : []
      setActivePage(landingPage)
      setSubmoduleTitle('')
      setSearchValue('')
      setSearchMessage('')
      return
    }

    const previous = navigationHistory.current.pop()
    if (previous) {
      const prevPage = typeof previous === 'string' ? previous : previous.page
      const prevTitle = typeof previous === 'object' ? previous.submoduleTitle : ''
      setActivePage(prevPage ?? 'dashboard')
      setSubmoduleTitle(prevTitle ?? '')
    } else {
      setActivePage('dashboard')
      setSubmoduleTitle('')
    }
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
        <h1 id="dashboard-welcome">Welcome</h1>
      </section>
    </main>
  )
}
