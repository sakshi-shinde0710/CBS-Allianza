export const customerSubmodules = [
  { name: 'Individual Customer Master', programName: 'AAIC', tableName: 'CD9001', page: 'customer-individual-basic' },
  { name: 'Corporate Customer Master', programName: 'AACC', tableName: 'CD9002', page: 'corporate-basic' },
  { name: 'KYC Master', programName: 'AACKY', tableName: 'CD9003', page: 'kyc-basic' },
  { name: 'Re-KYC Master', programName: 'AARKY', tableName: 'CD9004', page: 'kyc-basic' },
  { name: 'TDS Updation', programName: 'AATDS', tableName: 'CD9005', page: 'tds-updation' },
  { name: 'Signature / Photo Master', programName: 'AASP', tableName: 'CD9006', page: 'tds-documents' },
  { name: 'Address & Contact Master', programName: 'AADC', tableName: 'CD9007', page: 'customer-individual-address' },
  { name: 'Related Details Master', programName: 'AARD', tableName: 'CD9008', page: 'customer-individual-basic' },
]

export const depositSubmodules = [
  { name: 'CASA Account Master', programName: 'AACASA', tableName: 'DM9001', page: 'deposit-casa-create' },
  { name: 'TD Account Master', programName: 'AATDA', tableName: 'DM9002', page: 'deposit-td-create' },
  { name: 'DDS Account Module', programName: 'AADDS', tableName: 'DM9003', page: 'deposit-dds-create' },
  { name: 'Lien Module', programName: 'AALIEN', tableName: 'DM9004', page: 'deposit-lien-master' },
  { name: 'Standing Instructions Module', programName: 'AASI', tableName: 'DM9005', page: 'deposit-si-landing' },
  { name: 'Cheque Book Module', programName: 'AACHQ', tableName: 'DM9006', page: 'deposit-cheque-landing' },
  { name: 'Nomination Updation', programName: 'AANUPM', tableName: 'DM9007', page: 'deposit-td-nomination' },
]

export const standingInstructionSubmodules = [
  { name: 'Standing Instruction Master', programName: 'AASIM', tableName: 'DM9008', page: 'deposit-si-master' },
  { name: 'Standing Instruction Next Execution Date Maintenance', programName: 'AASINE', tableName: 'DM9011', page: 'deposit-si-next-date' },
  { name: 'Change Standing Instruction Status', programName: 'AASICS', tableName: 'DM9012', page: 'deposit-si-status' },
]

export const chequeBookSubmodules = [
  { name: 'Cheque Book Stock Maintenance', programName: 'AACHQS', tableName: 'DM9013', page: 'deposit-cheque-stock' },
  { name: 'Cheque Book Issuance', programName: 'AACHQI', tableName: 'DM9014', page: 'deposit-cheque-issue' },
  { name: 'Stop Payment Maintenance', programName: 'AACHQSP', tableName: 'DM9015', page: 'deposit-cheque-stop' },
  { name: 'Fate of Cheque', programName: 'AACHQFC', tableName: 'DM9016', page: 'deposit-cheque-enquiry' },
]

export const depositScreenAliases = [
  { name: 'Deposit Account Master', programName: 'AADA', tableName: 'DM9002', page: 'deposit-td-create' },
  { name: 'Lien Master', programName: 'AALIEN', tableName: 'DM9004', page: 'deposit-lien-master' },
  { name: 'Standing Instruction Master', programName: 'AASIM', tableName: 'DM9008', page: 'deposit-si-master' },
  { name: 'Daily Deposit Agent Master', programName: 'AADDSA', tableName: 'DM9009', page: 'deposit-dds-agent' },
  { name: 'Daily Deposit Account Creation', programName: 'AADDSC', tableName: 'DM9010', page: 'deposit-dds-create' },
  { name: 'Standing Instruction Next Execution Date Maintenance', programName: 'AASINE', tableName: 'DM9011', page: 'deposit-si-next-date' },
  { name: 'Change Standing Instruction Status', programName: 'AASICS', tableName: 'DM9012', page: 'deposit-si-status' },
  { name: 'Standing Instruction Module', programName: 'AASI', tableName: 'DM9005', page: 'deposit-si-landing' },
  { name: 'Standing Instructions', programName: 'AASI', tableName: 'DM9005', page: 'deposit-si-landing' },
  { name: 'Standing Instruction', programName: 'AASI', tableName: 'DM9005', page: 'deposit-si-landing' },
  { name: 'Cheque Book Stock Maintenance', programName: 'AACHQS', tableName: 'DM9013', page: 'deposit-cheque-stock' },
  { name: 'Cheque Book Issuance', programName: 'AACHQI', tableName: 'DM9014', page: 'deposit-cheque-issue' },
  { name: 'Stop Payment Maintenance', programName: 'AACHQSP', tableName: 'DM9015', page: 'deposit-cheque-stop' },
  { name: 'Fate of Cheque', programName: 'AACHQFC', tableName: 'DM9016', page: 'deposit-cheque-enquiry' },
  { name: 'Cheque Enquiry', programName: 'AACHQE', tableName: 'DM9017', page: 'deposit-cheque-enquiry' },
  { name: 'Cheque Book', programName: 'AACHQ', tableName: 'DM9006', page: 'deposit-cheque-landing' },
  { name: 'CASA Account Creation', programName: 'AACASAC', tableName: 'DM9018', page: 'deposit-casa-create' },
  { name: 'Deposit Account Creation', programName: 'AADAC', tableName: 'DM9019', page: 'deposit-td-create' },
]

export const productMainModules = [
  { name: 'User Module', programName: 'AAUSER', tableName: 'PP9000A', page: 'product-user-landing' },
  { name: 'Share Module', programName: 'AASHARE', tableName: 'PP9000B', page: 'product-share-landing' },
  { name: 'Parameters Module', programName: 'AAPARAM', tableName: 'PP9000C', page: 'product-parameters-landing' },
  { name: 'Bank Module', programName: 'AABANK', tableName: 'PP9000D', page: 'product-bank-landing' },
  { name: 'Locker Module', programName: 'AALOCK', tableName: 'PP9000E', page: 'product-locker-landing' },
  { name: 'Cheque Truncation System', programName: 'AACTS', tableName: 'PP9005', page: 'product-cts' },
  { name: 'Lookup Maintenance', programName: 'AALKM', tableName: 'PP9014', page: 'product-lookup' },
]

export const productUserSubmodules = [
  { name: 'User Creation', programName: 'AAUC', tableName: 'PP9001', page: 'product-user-creation' },
  { name: 'User Maintenance', programName: 'AAUM', tableName: 'PP9002', page: 'product-user-maintenance' },
  { name: 'User Password Maintenance', programName: 'AAUPM', tableName: 'PP9003', page: 'product-user-password' },
  { name: 'Designation Wise Role Maintenance', programName: 'AADRM', tableName: 'PP9004', page: 'product-designation-role' },
]

export const productShareSubmodules = [
  { name: 'Share Parameter', programName: 'AASHP', tableName: 'PP9006', page: 'product-share-param' },
  { name: 'Dividend Calculation', programName: 'AADIV', tableName: 'PP9043', page: 'product-share-dividend-calc' },
  { name: 'Share Member Master', programName: 'AASHM', tableName: 'PP9007', page: 'product-share-member' },
  { name: 'Share Application Master', programName: 'AASHA', tableName: 'PP9008', page: 'product-share-app' },
]

export const productParametersSubmodules = [
  { name: 'Cash Parameters', programName: 'AACSH', tableName: 'PP9009', page: 'product-cash-param' },
  { name: 'Product Master', programName: 'AAPRM', tableName: 'PP9010', page: 'product-product-master' },
  { name: 'Scheme Parameter', programName: 'AASCP', tableName: 'PP9011', page: 'product-scheme-param' },
  { name: 'Exception Master', programName: 'AAEXM', tableName: 'PP9015', page: 'product-exception-master' },
  { name: 'Balance View', programName: 'AABALV', tableName: 'PP9040', page: 'product-balance-view' },
  { name: 'Loan Balance View', programName: 'AALBALV', tableName: 'PP9041', page: 'product-loan-balance-view' },
  { name: 'Interest Application Process', programName: 'AAINTP', tableName: 'PP9044', page: 'product-param-interest-process' },
  { name: 'Charges Application', programName: 'AACHGA', tableName: 'PP9045', page: 'product-param-charges-app' },
  { name: 'Standing Instructions Execution', programName: 'AASIE', tableName: 'PP9046', page: 'product-param-si-execution' },
]

export const productBankSubmodules = [
  { name: 'Bank Master', programName: 'AABKM', tableName: 'PP9012', page: 'product-bank-master' },
  { name: 'Branch Master', programName: 'AABRM', tableName: 'PP9013', page: 'product-branch-master' },
]

export const productLockerSubmodules = [
  { name: 'Locker Parameters', programName: 'AALKP', tableName: 'PP9047', page: 'product-locker-param' },
  { name: 'Lock Master', programName: 'AALKM2', tableName: 'PP9048', page: 'product-locker-lock-master' },
  { name: 'Key Mapping', programName: 'AAKEYM', tableName: 'PP9049', page: 'product-locker-key-mapping' },
  { name: 'Locker Master', programName: 'AALCKM', tableName: 'PP9050', page: 'product-locker-master' },
  { name: 'Locker Master Maintenance', programName: 'AALCKMN', tableName: 'PP9051', page: 'product-locker-maintenance' },
  { name: 'Locker Waiting Register', programName: 'AALKWR', tableName: 'PP9052', page: 'product-locker-waiting' },
]

export const extendedProductPages = new Set([
  'product-locker-landing',
  'product-share-dividend-calc',
  'product-param-interest-process',
  'product-param-charges-app',
  'product-param-si-execution',
  'product-locker-param',
  'product-locker-lock-master',
  'product-locker-key-mapping',
  'product-locker-master',
  'product-locker-maintenance',
  'product-locker-waiting',
])

export const productSubmoduleGroups = [
  {
    title: 'User Module',
    submodules: productUserSubmodules,
  },
  {
    title: 'Share Module',
    submodules: productShareSubmodules,
  },
  {
    title: 'Parameters Module',
    submodules: productParametersSubmodules,
  },
  {
    title: 'Bank Module',
    submodules: productBankSubmodules,
  },
]

export const productSeparateSubmodules = [
  { name: 'Cheque Truncation System', programName: 'AACTS', tableName: 'PP9005', page: 'product-cts' },
  { name: 'Lookup Maintenance', programName: 'AALKM', tableName: 'PP9014', page: 'product-lookup' },
]

export const productSubmodules = [
  ...productUserSubmodules,
  ...productShareSubmodules,
  ...productParametersSubmodules,
  ...productBankSubmodules,
  ...productLockerSubmodules,
  ...productSeparateSubmodules,
]

export const productScreenAliases = [
  { name: 'User Module', programName: 'AAUSER', tableName: 'PP9000A', page: 'product-user-landing' },
  { name: 'Share Module', programName: 'AASHARE', tableName: 'PP9000B', page: 'product-share-landing' },
  { name: 'Parameters Module', programName: 'AAPARAM', tableName: 'PP9000C', page: 'product-parameters-landing' },
  { name: 'Bank Module', programName: 'AABANK', tableName: 'PP9000D', page: 'product-bank-landing' },
  { name: 'User', programName: 'AAUSER', tableName: 'PP9000A', page: 'product-user-landing' },
  { name: 'Share', programName: 'AASHARE', tableName: 'PP9000B', page: 'product-share-landing' },
  { name: 'Parameters', programName: 'AAPARAM', tableName: 'PP9000C', page: 'product-parameters-landing' },
  { name: 'Bank', programName: 'AABANK', tableName: 'PP9000D', page: 'product-bank-landing' },
  { name: 'User Creation – Basic Info', programName: 'AAUC1', tableName: 'PP9016', page: 'product-user-creation' },
  { name: 'User Creation – Transaction Limit', programName: 'AAUCTL', tableName: 'PP9017', page: 'product-user-creation-limits' },
  { name: 'User Maintenance – Basic Info', programName: 'AAUM1', tableName: 'PP9018', page: 'product-user-maintenance-basic' },
  { name: 'User Maintenance – Transaction Limit', programName: 'AAUMTL', tableName: 'PP9019', page: 'product-user-maintenance-limits' },
  { name: 'User Maintenance – Status and Authorization Details', programName: 'AAUM2', tableName: 'PP9020', page: 'product-user-maintenance' },
  { name: 'Product Master – Basic Info', programName: 'AAPRM1', tableName: 'PP9021', page: 'product-product-master' },
  { name: 'Product Master – Limit', programName: 'AAPRM2', tableName: 'PP9022', page: 'product-product-master-limit' },
  { name: 'Scheme Parameter – Basic Info', programName: 'AASCP1', tableName: 'PP9023', page: 'product-scheme-basic' },
  { name: 'Scheme Parameter – Account Mapping', programName: 'AASCP2', tableName: 'PP9024', page: 'product-scheme-mapping' },
  { name: 'Scheme Parameter – Recovery', programName: 'AASCP3', tableName: 'PP9025', page: 'product-scheme-recovery' },
  { name: 'Scheme Parameter – Limit', programName: 'AASCP4', tableName: 'PP9026', page: 'product-scheme-limit' },
  { name: 'Scheme Parameter – Int & Chrgs', programName: 'AASCP5', tableName: 'PP9042', page: 'product-scheme-int-chrgs' },
  { name: 'Bank Master – Basic Info', programName: 'AABKM1', tableName: 'PP9027', page: 'product-bank-basic' },
  { name: 'Bank Master – Address', programName: 'AABKM2', tableName: 'PP9028', page: 'product-bank-address' },
  { name: 'Bank Master – Phone / Email', programName: 'AABKM3', tableName: 'PP9029', page: 'product-bank-phone' },
  { name: 'Bank Master – Account Details', programName: 'AABKM4', tableName: 'PP9030', page: 'product-bank-accounts' },
  { name: 'Bank Master – Number Generation Concept', programName: 'AABKM5', tableName: 'PP9031', page: 'product-bank-numgen' },
  { name: 'Branch Master – Basic Info', programName: 'AABRM1', tableName: 'PP9032', page: 'product-branch-master' },
  { name: 'Branch Master – Address', programName: 'AABRM2', tableName: 'PP9033', page: 'product-branch-address' },
  { name: 'Branch Master – Account Details', programName: 'AABRM3', tableName: 'PP9034', page: 'product-branch-accounts' },
  { name: 'Lookup Maintenance – Basic Info', programName: 'AALKM1', tableName: 'PP9035', page: 'product-lookup' },
  { name: 'Lookup Maintenance – Address', programName: 'AALKM2', tableName: 'PP9036', page: 'product-lookup-address' },
  { name: 'Lookup Maintenance – Account Details', programName: 'AALKM3', tableName: 'PP9037', page: 'product-lookup-accounts' },
  { name: 'Exception Master – List View', programName: 'AAEXM1', tableName: 'PP9038', page: 'product-exception-master' },
  { name: 'Exception Master – Listing', programName: 'AAEXM1', tableName: 'PP9038', page: 'product-exception-master' },
  { name: 'Exception Master – Create New', programName: 'AAEXM2', tableName: 'PP9039', page: 'product-exception-create' },
]

export const transactionMainModules = [
  { name: 'Cash Transaction', programName: 'TXNCASH', tableName: 'TX9000A', page: 'txn-cash-landing' },
  { name: 'Transfer Transaction', programName: 'TXNTRF', tableName: 'TX9000B', page: 'txn-transfer-landing' },
  { name: 'Clearing', programName: 'TXNCLG', tableName: 'TX9000C', page: 'txn-clearing-landing' },
]

export const transactionCashSubmodules = [
  { name: 'Cash Payment / Receipt', programName: 'TXNCP', tableName: 'TX9001', page: 'txn-cash-payment' },
  { name: 'Transfer from Vault', programName: 'TXNVF', tableName: 'TX9002', page: 'txn-vault-from' },
  { name: 'Transfer to Vault', programName: 'TXNVT', tableName: 'TX9003', page: 'txn-vault-to' },
  { name: 'Transfer from User to User', programName: 'TXNUU', tableName: 'TX9004', page: 'txn-user-to-user' },
  { name: 'Exchange with Customer', programName: 'TXNEX', tableName: 'TX9005', page: 'txn-exchange-customer' },
]

export const transactionTransferSubmodules = [
  { name: 'CASA Account to CASA Account', programName: 'TXNCA', tableName: 'TX9006', page: 'txn-casa-to-casa' },
  { name: 'Change Account Status', programName: 'TXNCS', tableName: 'TX9007', page: 'txn-change-status' },
  { name: 'NEFT / RTGS / IMPS', programName: 'TXNNEFT', tableName: 'TX9008', page: 'txn-neft-rtgs-imps' },
]

export const transactionClearingSubmodules = [
  { name: 'Inward Files Handling', programName: 'TXNCLG1', tableName: 'TX9009', page: 'txn-clearing-inward' },
  { name: 'Inward Image Handling', programName: 'TXNIMG', tableName: 'TX9011', page: 'txn-clearing-image' },
]

export const transactionSubmodules = [
  ...transactionCashSubmodules,
  ...transactionTransferSubmodules,
  ...transactionClearingSubmodules,
]

export const transactionScreenAliases = [
  { name: 'Clearing – Inward Files Handling', programName: 'TXNCLG1', tableName: 'TX9009', page: 'txn-clearing-inward' },
]

export const loanSubmodules = [
  { name: 'Account Creation', programName: 'LNACCR', tableName: 'LN1001', page: 'loan-account-creation' },
  { name: 'Gold Loan Maintenance', programName: 'LNGOLD', tableName: 'LN2001', page: 'loan-gold-maintenance' },
  { name: 'Deposit Loan Account Creation', programName: 'LNDEP', tableName: 'LN3001', page: 'loan-deposit-creation' },
]

export const chargesSubmodules = [
  { name: 'Charges Module', programName: 'CHGMST', tableName: 'CH0001', page: 'charges-landing' },
  { name: 'Charge', programName: 'CHGGRP', tableName: 'CH0002', page: 'charges-charge-landing' },
  { name: 'Tax', programName: 'TAXGRP', tableName: 'CH8000', page: 'charges-tax-landing' },
  { name: 'Charges List', programName: 'CHGLST', tableName: 'CH0003', page: 'charges-list' },
  { name: 'Cheque Book Issue Charges', programName: 'CHGCHQ', tableName: 'CH1001', page: 'charges-cheque-book' },
  { name: 'Cheque Stop Payment Charges', programName: 'CHGSTP', tableName: 'CH2001', page: 'charges-cheque-stop' },
  { name: 'NACH / ECS / Cheque Return Charges', programName: 'CHGRET', tableName: 'CH3001', page: 'charges-nach-return' },
  { name: 'Loan Processing Charges', programName: 'CHGLN', tableName: 'CH4001', page: 'charges-loan-processing' },
  { name: 'SMS Alert Charges', programName: 'CHGSMS', tableName: 'CH5001', page: 'charges-sms-alert' },
  { name: 'Locker Rent Charges', programName: 'CHGLCK', tableName: 'CH6001', page: 'charges-locker-rent' },
  { name: 'ATM Charges', programName: 'CHGATM', tableName: 'CH7001', page: 'charges-atm' },
  { name: 'Tax Code', programName: 'CHGTXL', tableName: 'CH8001', page: 'charges-tax-list' },
  { name: 'Tax Code Setup', programName: 'CHGTXF', tableName: 'CH8002', page: 'charges-tax-form' },
]

export const allSubmodules = [
  ...customerSubmodules,
  ...depositSubmodules,
  ...standingInstructionSubmodules,
  ...chequeBookSubmodules,
  ...depositScreenAliases,
  ...productMainModules,
  ...productSubmodules,
  ...productScreenAliases,
  ...transactionMainModules,
  ...transactionSubmodules,
  ...transactionScreenAliases,
  ...loanSubmodules,
  ...chargesSubmodules,
]

export const customerNavigationGroups = [
  {
    title: 'Individual Customer Master',
    items: [
      { id: 'customer-individual-basic', label: 'Basic Info' },
      { id: 'customer-individual-kyc', label: 'KYC Details' },
      { id: 'customer-individual-facilities', label: 'Facilities' },
      { id: 'customer-individual-address', label: 'Address' },
      { id: 'customer-individual-employment', label: 'Employment Details' },
      { id: 'customer-individual-networth', label: 'Networth' },
      { id: 'customer-individual-fatca', label: 'Fatca Details' },
      { id: 'customer-individual-documents', label: 'Documents Upload' },
    ],
  },
  {
    title: 'Corporate Customer Master',
    items: [
      { id: 'corporate-basic', label: 'Basic Info' },
      { id: 'corporate-kyc', label: 'KYC Details' },
      { id: 'corporate-facilities', label: 'Facilities' },
      { id: 'corporate-address', label: 'Address' },
      { id: 'corporate-documents', label: 'Documents' },
      { id: 'corporate-fatca', label: 'FATCA Details' },
    ],
  },
  {
    title: 'KYC Master',
    items: [
      { id: 'kyc-basic', label: 'Basic Info' },
      { id: 'kyc-documents', label: 'Documents' },
    ],
  },
  {
    title: 'TDS and Signature / Photo',
    items: [
      { id: 'tds-updation', label: 'TDS Updation' },
      { id: 'tds-documents', label: 'Signature / Photo Upload' },
    ],
  },
]
