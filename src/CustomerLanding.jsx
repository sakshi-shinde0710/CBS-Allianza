import { BankingHeader } from './IndividualCustomerMaster.jsx'
import { customerSubmodules } from './customerNavigation.js'

function CustomerLanding({ onPageChange, onBack, searchValue, searchMessage, onSearchChange, onSearch, onNavigateHome }) {
  return (
    <main className="cif-app remaining-page customer-landing-page">
      <BankingHeader
        pageTitle="Customer Details"
        searchValue={searchValue}
        searchMessage={searchMessage}
        onSearchChange={onSearchChange}
        onSearch={onSearch}
        onNavigateHome={onBack || onNavigateHome}
      />
      <section className="work-area module-landing">
        <h1>Customer Details</h1>
        <p>Select a submodule to open its page.</p>
        <div className="module-box-grid">
          {customerSubmodules.map((submodule) => (
            <button
              className="module-box"
              key={submodule.name}
              type="button"
              onClick={() => onPageChange(submodule.page, submodule.name)}
            >
              <strong>{submodule.name}</strong>
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}

export default CustomerLanding
