import { useState } from 'react'
import { BankingHeader } from './IndividualCustomerMaster.jsx'
import { depositSubmodules, standingInstructionSubmodules, chequeBookSubmodules } from './customerNavigation.js'
import './DepositModule.css'

const field = (name, label, type = 'text', options, required = false, segments, suffix) => ({
  name, label, type, options, required, segments, suffix,
})

const baseModules = [
  {
    id: 'casa',
    label: 'CASA Account Master',
    screens: [
      {
        id: 'deposit-casa-create',
        title: 'CASA Account Creation',
        fields: [
          field('customerNo', 'Customer No', 'digits', undefined, true),
          field('customerName', 'Customer Name', 'text', undefined, true),
          field('homeBranch', 'Home Branch', 'text', undefined, true),
          field('accountType', 'Account Type', 'select', ['Savings', 'Current', 'Basic Savings'], true),
          field('productCode', 'Product Code', 'text', undefined, true),
          field('currency', 'Currency', 'select', ['INR', 'USD', 'EUR'], true),
          field('modeOfOperation', 'Mode of Operation', 'select', ['Single', 'Jointly', 'Either or Survivor', 'Former or Survivor']),
          field('openingDate', 'Opening Date', 'date', undefined, true),
          field('openingBalance', 'Opening Balance', 'number', undefined, true),
          field('accountStatus', 'Account Status', 'select', ['Active', 'Inactive']),
        ],
      },
      {
        id: 'deposit-casa-info',
        title: 'Account Info',
        fields: [
          field('accountNo', 'Account No', 'digits', undefined, true),
          field('customerNo', 'Customer No', 'digits', undefined, true),
          field('customerName', 'Customer Name'),
          field('accountType', 'Account Type', 'select', ['Savings', 'Current', 'Basic Savings']),
          field('productCode', 'Product Code'),
          field('homeBranch', 'Home Branch'),
          field('currency', 'Currency', 'select', ['INR', 'USD', 'EUR']),
          field('openingDate', 'Opening Date', 'date'),
          field('accountStatus', 'Account Status', 'select', ['Active', 'Inactive', 'Frozen', 'Closed']),
          field('availableBalance', 'Available Balance', 'number'),
        ],
        lookupField: 'accountNo',
      },
      {
        id: 'deposit-casa-related',
        title: 'Related Party',
        fields: [
          field('accountNo', 'Account No', 'digits', undefined, true),
          field('customerNo', 'Related Customer No', 'digits', undefined, true),
          field('partyName', 'Name', 'text', undefined, true),
          field('relationship', 'Relationship', 'select', ['Joint Holder', 'Power of Attorney', 'Guardian', 'Other'], true),
          field('role', 'Role', 'select', ['Primary', 'Joint', 'Authorized Signatory']),
          field('effectiveDate', 'Effective Date', 'date'),
        ],
        table: { title: 'Related Parties', columns: ['customerNo', 'partyName', 'relationship', 'role', 'effectiveDate'] },
      },
      {
        id: 'deposit-casa-nomination',
        title: 'Nomination',
        fields: [
          field('accountNo', 'Account No', 'digits', undefined, true),
          field('nomineeName', 'Nominee Name', 'text', undefined, true),
          field('relationship', 'Relationship', 'select', ['Spouse', 'Child', 'Parent', 'Sibling', 'Other'], true),
          field('sharePercentage', 'Share Percentage', 'number', undefined, true),
          field('dateOfBirth', 'Date of Birth', 'date'),
          field('guardianName', 'Guardian Name'),
        ],
        table: { title: 'Nominees', columns: ['nomineeName', 'relationship', 'sharePercentage', 'dateOfBirth', 'guardianName'] },
      },
    ],
  },
  {
    id: 'td',
    label: 'TD Account Master',
    screens: [
      {
        id: 'deposit-td-create',
        title: 'Deposit Account Creation',
        fields: [
          field('customerNo', 'Customer No', 'digits', undefined, true),
          field('customerName', 'Customer Name', 'text', undefined, true),
          field('homeBranch', 'Home Branch', 'text', undefined, true),
          field('productCode', 'Deposit Product', 'text', undefined, true),
          field('depositType', 'Deposit Type', 'select', ['Fixed Deposit', 'Cumulative', 'Non-Cumulative'], true),
          field('currency', 'Currency', 'select', ['INR', 'USD', 'EUR'], true),
          field('principalAmount', 'Principal Amount', 'number', undefined, true),
          field('openingDate', 'Opening Date', 'date', undefined, true),
          field('tenureValue', 'Tenure', 'number', undefined, true),
          field('tenureUnit', 'Tenure Unit', 'select', ['Days', 'Months', 'Years'], true),
          field('interestRate', 'Interest Rate (%)', 'number'),
          field('maturityInstruction', 'Maturity Instruction', 'select', ['Renew Principal and Interest', 'Renew Principal', 'Credit to Account']),
          field('linkedAccountNo', 'Linked Account No', 'digits'),
        ],
      },
      {
        id: 'deposit-td-info',
        title: 'Account Info',
        fields: [
          field('accountNo', 'Deposit Account No', 'digits', undefined, true),
          field('customerNo', 'Customer No', 'digits', undefined, true),
          field('customerName', 'Customer Name'),
          field('productCode', 'Product Code'),
          field('principalAmount', 'Principal Amount', 'number'),
          field('openingDate', 'Opening Date', 'date'),
          field('maturityDate', 'Maturity Date', 'date'),
          field('accountStatus', 'Account Status', 'select', ['Active', 'Matured', 'Closed', 'Lien Marked']),
          field('homeBranch', 'Home Branch'),
          field('currency', 'Currency', 'select', ['INR', 'USD', 'EUR']),
        ],
        lookupField: 'accountNo',
      },
      {
        id: 'deposit-td-related',
        title: 'Related Party',
        fields: [
          field('accountNo', 'Deposit Account No', 'digits', undefined, true),
          field('customerNo', 'Related Customer No', 'digits', undefined, true),
          field('partyName', 'Name', 'text', undefined, true),
          field('relationship', 'Relationship', 'select', ['Joint Holder', 'Power of Attorney', 'Guardian', 'Other'], true),
          field('role', 'Role', 'select', ['Primary', 'Joint', 'Authorized Signatory']),
          field('effectiveDate', 'Effective Date', 'date'),
        ],
        table: { title: 'Related Parties', columns: ['customerNo', 'partyName', 'relationship', 'role', 'effectiveDate'] },
      },
      {
        id: 'deposit-td-details',
        title: 'Deposit Details',
        fields: [
          field('accountNo', 'Deposit Account No', 'digits', undefined, true),
          field('principalAmount', 'Principal Amount', 'number', undefined, true),
          field('tenureValue', 'Tenure', 'number', undefined, true),
          field('tenureUnit', 'Tenure Unit', 'select', ['Days', 'Months', 'Years'], true),
          field('interestRate', 'Interest Rate (%)', 'number', undefined, true),
          field('interestPaymentFrequency', 'Interest Payment Frequency', 'select', ['At Maturity', 'Monthly', 'Quarterly', 'Half-Yearly', 'Yearly']),
          field('openingDate', 'Value Date', 'date', undefined, true),
          field('maturityDate', 'Maturity Date', 'date'),
          field('maturityAmount', 'Maturity Amount', 'number'),
          field('maturityInstruction', 'Maturity Instruction', 'select', ['Renew Principal and Interest', 'Renew Principal', 'Credit to Account']),
          field('linkedAccountNo', 'Linked Account No', 'digits'),
        ],
      },
      {
        id: 'deposit-td-nomination',
        title: 'Nomination',
        fields: [
          field('accountNo', 'Deposit Account No', 'digits', undefined, true),
          field('nomineeName', 'Nominee Name', 'text', undefined, true),
          field('relationship', 'Relationship', 'select', ['Spouse', 'Child', 'Parent', 'Sibling', 'Other'], true),
          field('sharePercentage', 'Share Percentage', 'number', undefined, true),
          field('dateOfBirth', 'Date of Birth', 'date'),
          field('guardianName', 'Guardian Name'),
        ],
        table: { title: 'Nominees', columns: ['nomineeName', 'relationship', 'sharePercentage', 'dateOfBirth', 'guardianName'] },
      },
      {
        id: 'deposit-td-renew',
        title: 'Renew / Closure',
        fields: [
          field('accountNo', 'Deposit Account No', 'digits', undefined, true),
          field('actionType', 'Action', 'select', ['Renew', 'Premature Closure', 'Maturity Closure'], true),
          field('actionDate', 'Effective Date', 'date', undefined, true),
          field('renewalTenure', 'Renewal Tenure', 'number'),
          field('renewalUnit', 'Renewal Tenure Unit', 'select', ['Days', 'Months', 'Years']),
          field('maturityInstruction', 'Maturity Instruction', 'select', ['Renew Principal and Interest', 'Renew Principal', 'Credit to Account']),
          field('payoutAccountNo', 'Payout Account No', 'digits'),
          field('remarks', 'Remarks'),
        ],
        lookupField: 'accountNo',
      },
    ],
  },
  {
    id: 'dds',
    label: 'DDS Account Module',
    screens: [
      {
        id: 'deposit-dds-create',
        title: 'Daily Deposit Account Creation',
        fields: [
          field('customerNo', 'Customer No', 'digits', undefined, true),
          field('customerName', 'Customer Name', 'text', undefined, true),
          field('homeBranch', 'Home Branch', 'text', undefined, true),
          field('productCode', 'Product Code', 'text', undefined, true),
          field('installmentAmount', 'Daily Installment', 'number', undefined, true),
          field('currency', 'Currency', 'select', ['INR', 'USD', 'EUR'], true),
          field('openingDate', 'Opening Date', 'date', undefined, true),
          field('tenureValue', 'Tenure', 'number', undefined, true),
          field('tenureUnit', 'Tenure Unit', 'select', ['Months', 'Years'], true),
          field('collectionMode', 'Collection Mode', 'select', ['Agent', 'Standing Instruction', 'Branch']),
          field('agentCode', 'Agent Code'),
          field('maturityInstruction', 'Maturity Instruction', 'select', ['Renew', 'Credit to Account']),
        ],
      },
      {
        id: 'deposit-dds-info',
        title: 'Account Info',
        fields: [
          field('accountNo', 'DDS Account No', 'digits', undefined, true),
          field('customerNo', 'Customer No', 'digits', undefined, true),
          field('customerName', 'Customer Name'),
          field('productCode', 'Product Code'),
          field('installmentAmount', 'Daily Installment', 'number'),
          field('openingDate', 'Opening Date', 'date'),
          field('maturityDate', 'Maturity Date', 'date'),
          field('accountStatus', 'Account Status', 'select', ['Active', 'Matured', 'Closed', 'Overdue']),
          field('homeBranch', 'Home Branch'),
          field('agentCode', 'Agent Code'),
        ],
        lookupField: 'accountNo',
      },
      {
        id: 'deposit-dds-related',
        title: 'Related Party',
        fields: [
          field('accountNo', 'DDS Account No', 'digits', undefined, true),
          field('customerNo', 'Related Customer No', 'digits', undefined, true),
          field('partyName', 'Name', 'text', undefined, true),
          field('relationship', 'Relationship', 'select', ['Joint Holder', 'Power of Attorney', 'Guardian', 'Other'], true),
          field('role', 'Role', 'select', ['Primary', 'Joint', 'Authorized Signatory']),
          field('effectiveDate', 'Effective Date', 'date'),
        ],
        table: { title: 'Related Parties', columns: ['customerNo', 'partyName', 'relationship', 'role', 'effectiveDate'] },
      },
      {
        id: 'deposit-dds-details',
        title: 'Deposit Details',
        fields: [
          field('accountNo', 'DDS Account No', 'digits', undefined, true),
          field('installmentAmount', 'Daily Installment', 'number', undefined, true),
          field('totalInstallments', 'Total Installments', 'number'),
          field('installmentsPaid', 'Installments Paid', 'number'),
          field('openingDate', 'Opening Date', 'date', undefined, true),
          field('maturityDate', 'Maturity Date', 'date'),
          field('interestRate', 'Interest Rate (%)', 'number'),
          field('collectionMode', 'Collection Mode', 'select', ['Agent', 'Standing Instruction', 'Branch']),
          field('agentCode', 'Agent Code'),
          field('maturityInstruction', 'Maturity Instruction', 'select', ['Renew', 'Credit to Account']),
        ],
      },
      {
        id: 'deposit-dds-nomination',
        title: 'Nomination',
        fields: [
          field('accountNo', 'DDS Account No', 'digits', undefined, true),
          field('nomineeName', 'Nominee Name', 'text', undefined, true),
          field('relationship', 'Relationship', 'select', ['Spouse', 'Child', 'Parent', 'Sibling', 'Other'], true),
          field('sharePercentage', 'Share Percentage', 'number', undefined, true),
          field('dateOfBirth', 'Date of Birth', 'date'),
          field('guardianName', 'Guardian Name'),
        ],
        table: { title: 'Nominees', columns: ['nomineeName', 'relationship', 'sharePercentage', 'dateOfBirth', 'guardianName'] },
      },
      {
        id: 'deposit-dds-renew',
        title: 'Renew / Closure',
        fields: [
          field('accountNo', 'DDS Account No', 'digits', undefined, true),
          field('actionType', 'Action', 'select', ['Renew', 'Premature Closure', 'Maturity Closure'], true),
          field('actionDate', 'Effective Date', 'date', undefined, true),
          field('maturityInstruction', 'Maturity Instruction', 'select', ['Renew', 'Credit to Account']),
          field('payoutAccountNo', 'Payout Account No', 'digits'),
          field('remarks', 'Remarks'),
        ],
        lookupField: 'accountNo',
      },
      {
        id: 'deposit-dds-agent',
        title: 'Daily Deposit Agent Master',
        fields: [
          field('agentCode', 'Agent Code', 'text', undefined, true),
          field('agentName', 'Agent Name', 'text', undefined, true),
          field('branch', 'Branch', 'text', undefined, true),
          field('mobileNo', 'Mobile No', 'digits', undefined, true),
          field('commissionRate', 'Commission Rate (%)', 'number'),
          field('effectiveDate', 'Effective Date', 'date', undefined, true),
          field('agentStatus', 'Status', 'select', ['Active', 'Inactive'], true),
        ],
        table: { title: 'Registered Agents', columns: ['agentCode', 'agentName', 'branch', 'mobileNo', 'commissionRate', 'agentStatus'] },
      },
    ],
  },
  {
    id: 'lien',
    label: 'Lien Module',
    screens: [
      {
        id: 'deposit-lien-master',
        title: 'Lien Master',
        fields: [
          field('lienReference', 'Lien Reference', 'text', undefined, true),
          field('accountNo', 'Account No', 'digits', undefined, true),
          field('customerNo', 'Customer No', 'digits'),
          field('lienAmount', 'Lien Amount', 'number', undefined, true),
          field('lienReason', 'Lien Reason', 'select', ['Security', 'Court Order', 'Other'], true),
          field('effectiveDate', 'Effective Date', 'date', undefined, true),
          field('expiryDate', 'Expiry Date', 'date'),
          field('lienStatus', 'Status', 'select', ['Active', 'Released'], true),
          field('remarks', 'Remarks'),
        ],
        table: { title: 'Lien Records', columns: ['lienReference', 'accountNo', 'lienAmount', 'lienReason', 'effectiveDate', 'lienStatus'] },
      },
    ],
  },
  {
    id: 'standing',
    label: 'Standing Instructions Module',
    screens: [
      {
        id: 'deposit-si-master',
        title: 'Standing Instruction Master',
        fields: [
          field('instructionNo', 'Instruction No', 'text', undefined, true),
          field('customerNo', 'Customer No', 'digits', undefined, true),
          field('sourceAccountNo', 'Debit Account No', 'digits', undefined, true),
          field('destinationAccountNo', 'Credit Account No', 'digits', undefined, true),
          field('instructionType', 'Instruction Type', 'select', ['Internal Transfer', 'External Transfer', 'Loan Payment', 'Deposit Payment'], true),
          field('amount', 'Amount', 'number', undefined, true),
          field('frequency', 'Frequency', 'select', ['Daily', 'Weekly', 'Fortnightly', 'Monthly', 'Quarterly'], true),
          field('startDate', 'Start Date', 'date', undefined, true),
          field('endDate', 'End Date', 'date'),
          field('nextExecutionDate', 'Next Execution Date', 'date'),
          field('instructionStatus', 'Status', 'select', ['Active', 'Suspended', 'Cancelled']),
        ],
        table: { title: 'Standing Instructions', columns: ['instructionNo', 'sourceAccountNo', 'destinationAccountNo', 'amount', 'frequency', 'instructionStatus'] },
      },
      {
        id: 'deposit-si-next-date',
        title: 'Standing Instruction Next Execution Date Maintenance',
        fields: [
          field('instructionNo', 'Instruction No', 'text', undefined, true),
          field('customerNo', 'Customer No', 'digits'),
          field('currentExecutionDate', 'Current Next Execution Date', 'date'),
          field('nextExecutionDate', 'New Next Execution Date', 'date', undefined, true),
          field('reason', 'Reason', 'text', undefined, true),
        ],
        table: { title: 'Execution Date Changes', columns: ['instructionNo', 'currentExecutionDate', 'nextExecutionDate', 'reason'] },
        lookupField: 'instructionNo',
      },
      {
        id: 'deposit-si-status',
        title: 'Change Standing Instruction Status',
        fields: [
          field('instructionNo', 'Instruction No', 'text', undefined, true),
          field('instructionStatus', 'New Status', 'select', ['Active', 'Suspended', 'Cancelled'], true),
          field('effectiveDate', 'Effective Date', 'date', undefined, true),
          field('reason', 'Reason', 'text', undefined, true),
        ],
        table: { title: 'Status Changes', columns: ['instructionNo', 'instructionStatus', 'effectiveDate', 'reason'] },
        lookupField: 'instructionNo',
      },
    ],
  },
  {
    id: 'cheque',
    label: 'Cheque Book Module',
    screens: [
      {
        id: 'deposit-cheque-stock',
        title: 'Cheque Book Stock Maintenance',
        fields: [
          field('branch', 'Branch', 'text', undefined, true),
          field('stockReference', 'Stock Reference', 'text', undefined, true),
          field('bookNumber', 'Cheque Book No', 'text', undefined, true),
          field('startChequeNo', 'Starting Cheque No', 'digits', undefined, true),
          field('endChequeNo', 'Ending Cheque No', 'digits', undefined, true),
          field('leafCount', 'No. of Leaves', 'number', undefined, true),
          field('receivedDate', 'Received Date', 'date', undefined, true),
          field('stockStatus', 'Status', 'select', ['Available', 'Issued', 'Cancelled']),
        ],
        table: { title: 'Cheque Book Stock', columns: ['branch', 'bookNumber', 'startChequeNo', 'endChequeNo', 'leafCount', 'stockStatus'] },
      },
      {
        id: 'deposit-cheque-issue',
        title: 'Cheque Book Issuance',
        fields: [
          field('accountNo', 'Account No', 'digits', undefined, true),
          field('customerNo', 'Customer No', 'digits'),
          field('bookNumber', 'Cheque Book No', 'text', undefined, true),
          field('leafCount', 'No. of Leaves', 'number'),
          field('issueDate', 'Issue Date', 'date', undefined, true),
          field('issuedTo', 'Issued To', 'text', undefined, true),
          field('deliveryMode', 'Delivery Mode', 'select', ['Branch Collection', 'Registered Post']),
          field('remarks', 'Remarks'),
        ],
        table: { title: 'Cheque Book Issuances', columns: ['accountNo', 'bookNumber', 'leafCount', 'issueDate', 'issuedTo', 'deliveryMode'] },
      },
      {
        id: 'deposit-cheque-stop',
        title: 'Stop Payment Maintenance',
        fields: [
          field('accountNo', 'Account No', 'digits', undefined, true),
          field('chequeNo', 'Cheque No', 'digits', undefined, true),
          field('stopDate', 'Stop Date', 'date', undefined, true),
          field('reason', 'Reason', 'select', ['Lost', 'Stolen', 'Damaged', 'Other'], true),
          field('customerRequestRef', 'Customer Request Reference'),
          field('stopStatus', 'Status', 'select', ['Active', 'Revoked']),
          field('remarks', 'Remarks'),
        ],
        table: { title: 'Stop Payment Instructions', columns: ['accountNo', 'chequeNo', 'stopDate', 'reason', 'stopStatus'] },
      },
      {
        id: 'deposit-cheque-enquiry',
        title: 'Cheque Enquiry',
        fields: [
          field('accountNo', 'Account No', 'digits'),
          field('chequeNo', 'Cheque No', 'digits'),
          field('bookNumber', 'Cheque Book No'),
          field('chequeStatus', 'Cheque Status', 'select', ['All', 'Issued', 'Presented', 'Paid', 'Stopped', 'Unused']),
        ],
        table: { title: 'Cheque Enquiry Results', columns: ['accountNo', 'bookNumber', 'chequeNo', 'issueDate', 'chequeStatus'] },
      },
    ],
  },
]

const accountInfoFields = (accountLabel = 'Account No') => [
  field('customerNo', 'Customer No', 'digits', undefined, true),
  field('accountNo', accountLabel, 'digits', undefined, true),
  field('productCode', 'Product Code', 'segments', undefined, true, [1, 5]),
  field('accountName', 'A/c Name', 'segments', undefined, true, [0.35, 1, 1, 1]),
  field('aliasName', 'Alias Name', 'segments', undefined, false, [0.35, 1]),
  field('customerType', 'Customer Type', 'select', ['Individual', 'Joint', 'Corporate']),
  field('freezeType', 'Freeze Type', 'select', ['None', 'Debit Freeze', 'Credit Freeze', 'Total Freeze']),
  field('collectCharges', 'Collect Charges', 'select', ['Yes', 'No']),
  field('allowSweep', 'Allow Sweep', 'select', ['Yes', 'No']),
  field('baseCcy', 'Base CCY', 'select', ['INR', 'USD', 'EUR']),
  field('relationshipManager', 'Relationship Mgr Emp. ID', 'segments', undefined, false, [1, 2]),
  field('schemeCode', 'Scheme Code', 'segments', undefined, true, [1, 3]),
  field('modeOfOperation', 'Mode of Operation', 'select', ['Single', 'Jointly', 'Either or Survivor', 'Former or Survivor']),
  field('freezeReason', 'Freeze Reason'),
  field('homeBranch', 'Home Branch', 'segments', undefined, true, [1, 3]),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('accountType', 'Account Type', 'select', ['Savings', 'Current', 'Basic Savings']),
  field('accountStatus', 'Account Status', 'select', ['Active', 'Inactive', 'Frozen', 'Closed']),
  field('panNo', 'PAN No'),
  field('statementFrequency', 'Statement frequency', 'select', ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually']),
  field('nextPrintingDate', 'Next Printing Date', 'date'),
  field('lastTransactionDate', 'Last Transaction Date', 'date'),
]

const accountInfoColumns = [
  ['customerNo', 'accountNo', 'productCode', 'accountName', 'aliasName', 'customerType', 'freezeType', 'collectCharges', 'allowSweep', 'baseCcy', 'relationshipManager'],
  ['schemeCode', 'modeOfOperation', 'freezeReason'],
  ['homeBranch', 'openingDate', 'accountType', 'accountStatus', 'panNo', 'statementFrequency', 'nextPrintingDate', 'lastTransactionDate'],
]

const relatedPartyFields = () => [
  field('customerNo', 'Customer No', 'digits', undefined, true),
  field('homeBranch', 'Home Branch'),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('nameType', 'Name Type', 'select', ['Individual', 'Joint', 'Corporate'], true),
  field('relatedCustomerNo', 'Related Customer No', 'digits', undefined, true),
  field('firstName', 'First Name', 'text', undefined, true),
  field('middleName', 'Middle Name'),
  field('lastName', 'Last Name'),
]

const nominationFields = (accountLabel = 'Account No') => [
  field('customerNo', 'Customer No', 'digits', undefined, true),
  field('homeBranch', 'Home Branch'),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('accountNo', accountLabel, 'digits'),
  field('fullName', 'Full Name', 'text', undefined, true),
  field('relation', 'Relation', 'select', ['Spouse', 'Child', 'Parent', 'Sibling', 'Other'], true),
  field('dateOfBirth', 'Date of Birth', 'date'),
  field('guardianName', 'Name of the Guardian', 'text'),
  field('mobileNo', 'Mobile Number', 'digits'),
  field('sharePercent', '% of Share', 'number', undefined, true),
]

const partyTable = {
  title: 'Related Party',
  columns: ['nameType', 'relatedCustomerNo', 'firstName', 'middleName', 'lastName'],
  headers: { nameType: 'Name Type', relatedCustomerNo: 'Customer No', firstName: 'First Name', middleName: 'Middle Name', lastName: 'Last Name' },
  emptyRows: 4,
  cellInputs: true,
}

const nomineeTable = {
  title: 'Nomination',
  columns: ['fullName', 'relation', 'dateOfBirth', 'guardianName', 'mobileNo', 'sharePercent'],
  headers: { fullName: 'Full Name', relation: 'Relation', dateOfBirth: 'Date of Birth', guardianName: 'Name of the Guardian (in case if Nominee is minor)', mobileNo: 'Mobile Number', sharePercent: '% of Share' },
  emptyRows: 4,
  nomineeActions: true,
  cellInputs: true,
}

const depositDetailFields = () => [
  field('customerNo', 'Customer No', 'digits'),
  field('depositAmount', 'Deposit/Instalment Amount', 'number', undefined, true),
  field('interestRate', 'Interest Rate', 'number'),
  field('homeBranch', 'Home Branch'),
  field('breakMultiples', 'Break Deposit in Multiples of', 'number'),
  field('debitAccountId', 'Debit A/c ID', 'segments', undefined, false, [1, 3]),
  field('maturityDate', 'Maturity Date', 'date'),
  field('tenure', 'Tenure (in months/days)', 'segments', undefined, false, [1, 1]),
  field('maturityValue', 'Maturity Value', 'number'),
  field('certificateDate', 'Certificate Date', 'date'),
  field('totalInterestRate', 'Total Interest Rate', 'number'),
  field('offsetRate', 'Offset Rate', 'number'),
  field('valueDate', 'Value Date', 'date'),
  field('linkedLoanAccount', 'Linked Loan Account', 'segments', undefined, false, [1, 3]),
  field('linkedLienAmount', 'Linked Lien Amount', 'number'),
  field('linkedLoanAccountSecondary', 'Linked Loan Account', 'segments', undefined, false, [1, 3]),
  field('interestCreditAccountId', 'Interest Credit A/c ID', 'segments', undefined, false, [1, 3]),
  field('printNomineeOnReceipt', 'Print Nominee on Receipt', 'select', ['Yes', 'No']),
  field('printReceipt', 'Print Receipt', 'select', ['Yes', 'No']),
]

const depositDetailColumns = [
  ['customerNo', 'depositAmount', 'interestRate', 'homeBranch', 'breakMultiples', 'debitAccountId'],
  ['maturityDate', 'tenure', 'maturityValue', 'certificateDate', 'totalInterestRate', 'offsetRate'],
  ['valueDate', 'linkedLoanAccount', 'linkedLienAmount', 'linkedLoanAccountSecondary', 'interestCreditAccountId', 'printNomineeOnReceipt', 'printReceipt'],
]

const renewalFields = (accountLabel = 'Account No') => [
  field('customerNo', 'Customer No', 'digits'),
  field('autoRenewalSchemeCode', 'Auto Renewal Scheme Code', 'segments', undefined, false, [1, 3]),
  field('homeBranch', 'Home Branch'),
  field('renewalPeriod', 'Renewal Period in months/days', 'segments', undefined, false, [1, 1]),
  field('autoClosure', 'Auto Closure', 'select', ['Yes', 'No']),
  field('autoRenewalInterest', 'Auto Renewal with Interest', 'select', ['Yes', 'No']),
  field('maturityProceedsMode', 'Maturity Proceeds Mode', 'select', ['Credit to Account', 'Renew', 'Pay by Cheque']),
  field('beneficiaryName', 'Ben. Name'),
  field('bankName', 'Bank Name'),
  field('beneficiaryAccountNo', 'Account No', 'segments', undefined, false, [1, 3]),
  field('beneficiaryAccountType', 'Account Type', 'select', ['Savings', 'Current']),
  field('ifscCode', 'IFSC Code'),
  field('mobileNo', 'Mobile No', 'digits'),
  field('remarks', 'Remarks'),
  field('branch', 'Branch'),
  field('productCode', 'Product Code'),
  field('accountNumber', accountLabel, 'segments', undefined, false, [1, 3]),
  field('productAccountType', 'Account Type', 'select', ['Savings', 'Current']),
]

const renewalColumns = [
  ['customerNo', 'autoRenewalSchemeCode', 'homeBranch', 'renewalPeriod', 'autoClosure', 'autoRenewalInterest', 'maturityProceedsMode'],
  ['beneficiaryName', 'bankName', 'beneficiaryAccountNo', 'beneficiaryAccountType', 'ifscCode', 'mobileNo', 'remarks'],
  ['branch', 'productCode', 'accountNumber', 'productAccountType'],
]

const ddsRenewalFields = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('autoClosure', 'Auto Closure', 'select', ['Yes', 'No']),
  field('beneficiaryName', 'Name'),
  field('maturityProceedsMode', 'Maturity Proceeds Mode', 'select', ['Credit to Account', 'Renew', 'Pay by Cheque']),
  field('bankName', 'Bank Name'),
  field('beneficiaryAccountNo', 'Account No', 'digits'),
  field('beneficiaryAccountType', 'Account Type', 'select', ['Savings', 'Current']),
  field('ifscCode', 'IFSC Code'),
  field('mobileNo', 'Mobile No', 'digits'),
  field('remarks', 'Remarks'),
  field('branch', 'Branch'),
  field('productCode', 'Product Code'),
  field('accountNumber', 'Account Number', 'digits'),
  field('productAccountType', 'Account Type', 'select', ['Savings', 'Current']),
]

const screenOverrides = {
  'deposit-casa-create': { fields: accountInfoFields(), columns: accountInfoColumns },
  'deposit-casa-info': { fields: accountInfoFields(), columns: accountInfoColumns, lookupField: 'accountNo' },
  'deposit-casa-related': { fields: relatedPartyFields(), columns: [['customerNo'], ['openingDate'], ['homeBranch']], table: partyTable },
  'deposit-casa-nomination': { fields: nominationFields(), columns: [['customerNo', 'accountNo'], ['openingDate'], ['homeBranch']], table: nomineeTable },
  'deposit-td-create': { fields: accountInfoFields(), columns: accountInfoColumns },
  'deposit-td-info': { fields: accountInfoFields(), columns: accountInfoColumns, lookupField: 'accountNo' },
  'deposit-td-related': { fields: relatedPartyFields(), columns: [['customerNo'], ['openingDate'], ['homeBranch']], table: partyTable },
  'deposit-td-details': { fields: depositDetailFields(), columns: depositDetailColumns },
  'deposit-td-nomination': { fields: nominationFields(), columns: [['customerNo', 'accountNo'], ['openingDate'], ['homeBranch']], table: nomineeTable },
  'deposit-td-renew': { title: 'Renew / Closure', fields: renewalFields('Deposit Account No'), columns: renewalColumns, lookupField: 'accountNo' },
  'deposit-dds-create': { fields: [...accountInfoFields(), field('agentId', 'Agent ID')], columns: [accountInfoColumns[0], accountInfoColumns[1], [...accountInfoColumns[2], 'agentId']] },
  'deposit-dds-info': { fields: [...accountInfoFields(), field('agentId', 'Agent ID')], columns: [accountInfoColumns[0], accountInfoColumns[1], [...accountInfoColumns[2], 'agentId']], lookupField: 'accountNo' },
  'deposit-dds-related': { fields: relatedPartyFields(), columns: [['customerNo'], ['openingDate'], ['homeBranch']], table: partyTable },
  'deposit-dds-details': { fields: depositDetailFields(), columns: depositDetailColumns },
  'deposit-dds-nomination': { fields: nominationFields(), columns: [['customerNo', 'accountNo'], ['openingDate'], ['homeBranch']], table: nomineeTable },
  'deposit-dds-renew': { title: 'Renew / Closure', fields: ddsRenewalFields, columns: [['customerNo', 'autoClosure', 'bankName', 'ifscCode', 'branch'], ['homeBranch', 'maturityProceedsMode', 'beneficiaryAccountNo', 'mobileNo', 'productCode'], ['beneficiaryName', 'beneficiaryAccountType', 'remarks', 'accountNumber', 'productAccountType']] },
  'deposit-dds-agent': {
    title: 'Daily Deposit Agent Master',
    fields: [
      field('customerNo', 'Customer No', 'digits'), field('effectiveDate', 'Effective Date', 'date'),
      field('agentName', 'Name of the Agent', 'text', undefined, true), field('mapAccountNo', 'Map Account No', 'digits'),
      field('transactionLimit', 'Transaction Limit', 'number'), field('accountStatus', 'Account Status', 'select', ['Active', 'Inactive']),
      field('commissionRate', 'Commission %', 'number'), field('mobileNo', 'Mobile Number', 'digits', undefined, true),
      field('emailId', 'Email ID', 'email'), field('alternateMobileNo', 'Alternate Mobile Number', 'digits'),
      field('collectionArea', 'Collection Area'), field('todAllowed', 'Allow TOD', 'select', ['Yes', 'No']),
      field('todInterestRate', 'TOD Interest %', 'number'), field('commissionCycle', 'Commission Cycle', 'select', ['Daily', 'Weekly', 'Monthly']),
      field('securityDepositAmount', 'Security Deposit Amount', 'number'), field('agentAccountNo', 'Account No', 'digits'),
      field('depositDate', 'Date of Deposit', 'date'), field('depositAmount', 'Deposit Amount', 'number'),
      field('maturityAmount', 'Maturity Amount', 'number'), field('interestRate', 'Int. Rate', 'number'),
      field('maturityDate', 'Maturity Date', 'date'), field('securityStatus', 'Status', 'select', ['Active', 'Matured']),
      field('acceptSecurityDeposit', 'Accept Security Deposit', 'select', ['Yes', 'No']),
    ],
    columns: [
      ['customerNo', 'agentName', 'transactionLimit', 'commissionRate', 'emailId', 'collectionArea', 'todInterestRate', 'securityDepositAmount'],
      ['effectiveDate', 'mapAccountNo', 'accountStatus', 'mobileNo', 'alternateMobileNo', 'todAllowed', 'commissionCycle', 'agentAccountNo'],
      ['depositDate', 'depositAmount', 'maturityAmount', 'interestRate', 'maturityDate', 'securityStatus', 'acceptSecurityDeposit'],
    ],
    table: {
      title: 'Security Deposit Details',
      columns: ['agentAccountNo', 'depositDate', 'depositAmount', 'maturityAmount', 'interestRate', 'maturityDate', 'securityStatus'],
      emptyRows: 3,
    },
  },
  'deposit-lien-master': {
    title: 'Lien Master',
    fields: [
      field('lienId', 'Lien ID', 'digits', undefined, true), field('lienExpiryDate', 'Lien Expiry Date', 'date'),
      field('lienReasonCode', 'Lien Reason Code'), field('effectiveDate', 'Effective Date', 'date', undefined, true),
      field('remarks', 'Remarks'), field('lienAmount', 'Lien Amount', 'number', undefined, true),
      field('lienType', 'Lien Type', 'select', ['Account', 'Loan', 'Deposit']),
      field('customerNo', 'Customer No', 'digits', undefined, true), field('branch', 'Branch'),
      field('customerName', 'Name'),
      field('loanAccountNo', 'Loan Account No', 'digits'), field('accountStatus', 'Account Status'),
      field('outstandingBalance', 'Balance O/s', 'number'), field('lienStatus', 'Lien Status', 'select', ['Active', 'Released']),
      field('accountNo', 'Account No', 'digits'), field('productType', 'Product Type'),
      field('accountBalance', 'Account Balance', 'number'), field('markLien', 'Mark', 'select', ['Yes', 'No']),
    ],
    columns: [
      ['lienId', 'effectiveDate', 'remarks', 'customerNo', 'branch', 'customerName', 'accountNo', 'accountBalance'],
      ['lienExpiryDate', 'lienAmount', 'lienType', 'loanAccountNo', 'productType', 'markLien'],
      ['lienReasonCode', 'accountStatus', 'outstandingBalance', 'lienStatus'],
    ],
    table: { title: 'Lien Accounts', columns: ['branch', 'accountNo', 'productType', 'accountStatus', 'accountBalance', 'markLien'], emptyRows: 4 },
  },
  'deposit-si-master': {
    title: 'Standing Instruction Master',
    fields: [
      field('instructionNo', 'S.I. Number', 'text', undefined, true), field('debitAmount', 'Debit Amount', 'number', undefined, true),
      field('lastExecutionDate', 'Last Execution Date', 'date'), field('effectiveDate', 'Effective Date', 'date'),
      field('nextExecutionDate', 'Next Execution Date', 'date'), field('executionDate', 'Execution Date', 'date'),
      field('expiryDate', 'Expiry Date', 'date'), field('debitAccountNo', 'Debit Account No', 'digits', undefined, true),
      field('debitAccountStatus', 'Account Status'), field('creditAccountId', 'Credit Account ID', 'digits'),
      field('creditAccountStatus', 'Account Status'), field('status', 'Status', 'select', ['Active', 'Suspended', 'Cancelled']),
      field('currentBalance', 'Current Balance', 'number'), field('conditional', 'Conditional [Y/N]', 'select', ['Y', 'N']),
      field('balanceCondition', 'If Debit Account Balance is', 'select', ['Greater than', 'Less than', 'Equal to']),
      field('failureRetryCount', 'No. of times to repeat if failed', 'number'),
      field('tenure', 'Tenure (months)', 'number'), field('smsForFailure', 'SMS for failure', 'select', ['Yes', 'No']),
      field('reminderSms', 'Reminder SMS', 'select', ['Yes', 'No']), field('reminderDays', 'Reminder in days', 'number'),
      field('charges', 'Charges', 'number'), field('installmentPending', 'Instalment Pending', 'number'),
      field('installmentCompleted', 'Instalment Completed', 'number'),
    ],
    columns: [
      ['instructionNo', 'effectiveDate', 'expiryDate', 'debitAccountStatus', 'status', 'conditional', 'failureRetryCount', 'smsForFailure', 'reminderSms', 'charges', 'installmentPending'],
      ['debitAmount', 'nextExecutionDate', 'debitAccountNo', 'creditAccountId', 'currentBalance', 'balanceCondition', 'tenure', 'reminderDays', 'installmentCompleted'],
      ['lastExecutionDate', 'executionDate', 'creditAccountStatus'],
    ],
    table: null,
  },
  'deposit-si-next-date': {
    title: 'Standing Instruction Next Execution Date Maintenance',
    fields: [
      field('instructionNo', 'S.I. Number', 'text', undefined, true), field('debitAmount', 'Debit Amount', 'number'),
      field('lastExecutionDate', 'Last Execution Date', 'date'), field('siDate', 'S. I. Date', 'date'),
      field('nextExecutionDate', 'Next Execution Date', 'date', undefined, true), field('executionDate', 'Execution Date', 'date'),
      field('expiryDate', 'Expiry Date', 'date'), field('debitAccountNo', 'Debit Account No', 'digits'),
      field('debitAccountStatus', 'Account Status'), field('creditAccountId', 'Credit Account ID', 'digits'),
      field('creditAccountStatus', 'Account Status'), field('status', 'Status'),
      field('currentBalance', 'Current Balance', 'number'), field('conditional', 'Conditional [Y/N]', 'select', ['Y', 'N']),
      field('balanceCondition', 'If Debit Account Balance is', 'select', ['Greater than', 'Less than', 'Equal to']),
      field('failureRetryCount', 'No. of times to repeat if failed', 'number'),
      field('tenure', 'Tenure (months)', 'number'), field('installmentPending', 'Instalment Pending', 'number'),
      field('installmentCompleted', 'Instalment Completed', 'number'),
    ],
    columns: [
      ['instructionNo', 'siDate', 'expiryDate', 'debitAccountStatus', 'status', 'conditional', 'failureRetryCount'],
      ['debitAmount', 'nextExecutionDate', 'debitAccountNo', 'creditAccountId', 'currentBalance', 'balanceCondition', 'tenure', 'installmentPending'],
      ['lastExecutionDate', 'executionDate', 'creditAccountStatus', 'installmentCompleted'],
    ],
    lookupField: 'instructionNo',
    table: null,
  },
  'deposit-si-status': {
    title: 'Change Standing Instruction Status',
    fields: [
      field('instructionNo', 'S.I. Number', 'text', undefined, true), field('lastExecutionDate', 'Last Execution Date', 'date'),
      field('siDate', 'S.I. Date', 'date'), field('nextExecutionDate', 'Next Execution Date', 'date'),
      field('expiryDate', 'Expiry Date', 'date'), field('debitAccountNo', 'Debit Account No', 'digits'),
      field('debitAccountStatus', 'Account Status'), field('status', 'Status', 'select', ['Active', 'Suspended', 'Cancelled']),
      field('currentBalance', 'Current Balance', 'number'), field('installmentPending', 'Instalment Pending', 'number'),
      field('installmentCompleted', 'Instalment Completed', 'number'), field('changeStatus', 'Change Status', 'select', ['Active', 'Suspended', 'Cancelled'], true),
    ],
    columns: [
      ['instructionNo', 'siDate', 'expiryDate', 'debitAccountStatus', 'currentBalance', 'installmentPending'],
      ['lastExecutionDate', 'nextExecutionDate', 'debitAccountNo', 'status', 'installmentCompleted'],
      ['changeStatus'],
    ],
    lookupField: 'instructionNo',
    table: null,
  },
  'deposit-cheque-stock': {
    title: 'Cheque Book Stock Maintenance',
    fields: [
      field('alphaCode', 'Alpha Code', 'text', undefined, true), field('effectiveDate', 'Effective Date', 'date', undefined, true),
      field('endInstrumentNo', 'End Instrument No', 'digits', undefined, true), field('noOfBooks', 'No. of Books', 'number', undefined, true),
      field('startInstrumentNo', 'Start Instrument No', 'digits', undefined, true), field('status', 'Status', 'select', ['Available', 'Issued', 'Exhausted']),
      field('schemeCode', 'Scheme Code'), field('employeeCode', 'Employee Code'), field('branchCode', 'Branch Code'),
      field('vendorCode', 'Vendor Code'), field('bookSize', 'Book Size', 'select', ['10', '25', '50', '100']),
    ],
    columns: [['alphaCode', 'noOfBooks', 'startInstrumentNo', 'schemeCode', 'branchCode'], ['effectiveDate', 'status', 'employeeCode', 'vendorCode'], ['endInstrumentNo', 'bookSize']],
    table: null,
  },
  'deposit-cheque-issue': {
    title: 'Cheque Book Issuance',
    fields: [
      field('alphaCode', 'Alpha Code'), field('effectiveDate', 'Effective Date', 'date'),
      field('endInstrumentNo', 'End Instrument No', 'digits'), field('noOfBooks', 'No. of Books', 'number'),
      field('startInstrumentNo', 'Start Instrument No', 'digits'), field('accountStatus', 'Account Status'),
      field('accountNo', 'Issued to Account No', 'digits', undefined, true), field('branchCode', 'Branch Code'),
      field('bookSize', 'Book Size', 'select', ['10', '25', '50', '100']), field('modeOfDelivery', 'Mode of Delivery', 'select', ['Branch', 'Post']),
      field('currentBalance', 'Current Balance', 'number'), field('branch', 'Branch'),
      field('issuedAccountNo', 'Account No', 'digits'), field('issuedAlphaCode', 'Alpha Code'),
      field('issuedBookSize', 'Book Size'), field('fromInstrumentNo', 'From Instrument No', 'digits'),
      field('toInstrumentNo', 'To Instrument No', 'digits'), field('usedLeaves', 'Used Leaves', 'number'),
      field('balanceLeaves', 'Balance Cheque Leaves', 'number'),
    ],
    columns: [['alphaCode', 'noOfBooks', 'startInstrumentNo', 'accountStatus', 'bookSize', 'currentBalance', 'issuedAccountNo', 'fromInstrumentNo', 'usedLeaves'], ['effectiveDate', 'branchCode', 'modeOfDelivery', 'branch', 'issuedAlphaCode', 'toInstrumentNo', 'balanceLeaves'], ['endInstrumentNo']],
    table: { title: 'Cheque Book Details', columns: ['branch', 'accountNo', 'alphaCode', 'bookSize', 'fromInstrumentNo', 'toInstrumentNo', 'usedLeaves', 'balanceLeaves'], emptyRows: 3 },
  },
  'deposit-cheque-stop': {
    title: 'Stop Payment Maintenance',
    fields: [
      field('effectiveDate', 'Effective Date', 'date', undefined, true), field('chequeDate', 'Cheque Date', 'date'),
      field('chequeAmount', 'Cheque Amount', 'number'), field('chequeNo', 'Cheque No', 'digits', undefined, true),
      field('accountStatus', 'Account Status'), field('accountNo', 'Issued to Account No', 'digits', undefined, true),
      field('branchCode', 'Branch Code'), field('payeesName', 'Payees Name'),
      field('remarks', 'Remarks'), field('currentBalance', 'Current Balance', 'number'),
      field('branch', 'Branch'), field('alphaCode', 'Alpha Code'), field('bookSize', 'Book Size'),
      field('fromInstrumentNo', 'From Instrument No', 'digits'), field('toInstrumentNo', 'To Instrument No', 'digits'),
      field('usedLeaves', 'Used Leaves', 'number'), field('balanceLeaves', 'Balance Chq Leaves', 'number'),
      field('instrumentStopped', 'Instrument Stopped', 'digits'),
    ],
    columns: [['effectiveDate', 'chequeAmount', 'accountStatus', 'branchCode', 'remarks', 'branch', 'bookSize', 'usedLeaves', 'instrumentStopped'], ['chequeDate', 'chequeNo', 'accountNo', 'payeesName', 'currentBalance', 'alphaCode', 'fromInstrumentNo', 'balanceLeaves'], ['toInstrumentNo']],
    table: { title: 'Cheque Book Details', columns: ['branch', 'accountNo', 'alphaCode', 'bookSize', 'fromInstrumentNo', 'toInstrumentNo', 'usedLeaves', 'balanceLeaves', 'instrumentStopped'], emptyRows: 3 },
  },
  'deposit-cheque-enquiry': {
    title: 'Cheque Enquiry',
    fields: [
      field('fateOfCheque', 'Fate of Cheque', 'select', ['Paid', 'Unpaid', 'Stopped', 'Unused']),
      field('accountStatus', 'Account Status'), field('accountNo', 'Issued to Account No', 'digits'),
      field('instrumentNumber', 'Instrument Number', 'digits', undefined, true), field('currentBalance', 'Current Balance', 'number'),
      field('encashedOn', 'Encashed on', 'date'), field('chequeDate', 'Cheque Date', 'date'),
      field('chequeAmount', 'Cheque Amount', 'number'), field('payeesName', 'Payees Name'),
      field('presentingBank', 'Presenting Bank'), field('presentingMicr', 'Presenting MICR'),
    ],
    columns: [['fateOfCheque', 'accountNo', 'currentBalance', 'chequeDate', 'payeesName', 'presentingMicr'], ['accountStatus', 'instrumentNumber', 'encashedOn', 'chequeAmount', 'presentingBank']],
    lookupField: 'accountNo',
    table: {
      title: 'Image Details',
      columns: ['instrumentNumber', 'chequeDate', 'chequeAmount', 'payeesName', 'presentingBank', 'presentingMicr', 'fateOfCheque'],
      emptyRows: 2,
    },
  },
}

const yesNoOptions = ['Yes', 'No']
const accountTypeOptions = ['Savings', 'Current', 'Basic Savings']
const modeOfOperationOptions = ['Single', 'Jointly', 'Either or Survivor', 'Former or Survivor']

const casaAccountFields = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('accountNo', 'Account No', 'digits'),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('productCode', 'Product Code', 'segments', undefined, false, [1, 5]),
  field('schemeCode', 'Scheme Code', 'segments', undefined, false, [1, 4]),
  field('accountName', 'A/c Name', 'segments', undefined, false, [0.35, 1, 1, 1]),
  field('aliasName', 'Alias Name', 'segments', undefined, false, [0.35, 1]),
  field('accountType', 'Account Type', 'select', accountTypeOptions),
  field('customerType', 'Customer Type', 'select', ['Individual', 'Joint', 'Corporate']),
  field('modeOfOperation', 'Mode of Operation', 'select', modeOfOperationOptions),
  field('accountStatus', 'Account Status', 'select', ['Active', 'Inactive', 'Frozen', 'Closed']),
  field('freezeType', 'Freeze Type', 'select', ['None', 'Debit Freeze', 'Credit Freeze', 'Total Freeze']),
  field('freezeReason', 'Freeze Reason'),
  field('panNo', 'PAN No'),
  field('collectCharges', 'Collect Charges', 'select', yesNoOptions),
  field('statementFrequency', 'Statement frequency', 'select', ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually']),
  field('allowSweep', 'Allow Sweep', 'select', yesNoOptions),
  field('nextPrintingDate', 'Next Printing Date', 'date'),
  field('baseCcy', 'Base CCY', 'select', ['INR', 'USD', 'EUR']),
  field('lastTransactionDate', 'Last Transaction Date', 'date'),
  field('relationshipManager', 'Relationship Mgr Emp. ID'),
]

const depositAccountFields = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('accountNo', 'Account No', 'digits'),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('productCode', 'Product Code', 'segments', undefined, false, [1, 5]),
  field('schemeCode', 'Scheme Code', 'segments', undefined, false, [1, 4]),
  field('accountName', 'A/c Name', 'segments', undefined, false, [0.35, 1, 1, 1]),
  field('aliasName', 'Alias Name', 'segments', undefined, false, [0.35, 1]),
  field('accountType', 'Account Type', 'select', accountTypeOptions),
  field('customerType', 'Customer Type', 'select', ['Individual', 'Joint', 'Corporate']),
  field('modeOfOperation', 'Mode of Operation', 'select', modeOfOperationOptions),
  field('accountStatus', 'Account Status', 'select', ['Active', 'Inactive', 'Frozen', 'Closed']),
  field('freezeType', 'Freeze Type', 'select', ['None', 'Debit Freeze', 'Credit Freeze', 'Total Freeze']),
  field('freezeReason', 'Freeze Reason'),
  field('panNo', 'PAN No'),
  field('baseCcy', 'Base CCY', 'select', ['INR', 'USD', 'EUR']),
  field('statementFrequency', 'Statement frequency', 'select', ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually']),
  field('allowSweep', 'Allow Sweep', 'select', yesNoOptions),
  field('lastTransactionDate', 'Last Transaction Date', 'date'),
  field('baseCcySecondary', 'Base CCY', 'select', ['INR', 'USD', 'EUR']),
]

const ddsAccountFields = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('agentId', 'Agent ID', 'segments', undefined, false, [1, 4]),
  field('accountNo', 'Account No', 'digits'),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('productCode', 'Product Code', 'segments', undefined, false, [1, 5]),
  field('schemeCode', 'Scheme Code', 'segments', undefined, false, [1, 4]),
  field('accountName', 'A/c Name', 'segments', undefined, false, [0.35, 1, 1, 1]),
  field('aliasName', 'Alias Name', 'segments', undefined, false, [0.35, 1]),
  field('accountType', 'Account Type', 'select', accountTypeOptions),
  field('customerType', 'Customer Type', 'select', ['Individual', 'Joint', 'Corporate']),
  field('modeOfOperation', 'Mode of Operation', 'select', modeOfOperationOptions),
  field('accountStatus', 'Account Status', 'select', ['Active', 'Inactive', 'Frozen', 'Closed']),
  field('freezeType', 'Freeze Type', 'select', ['None', 'Debit Freeze', 'Credit Freeze', 'Total Freeze']),
  field('freezeReason', 'Freeze Reason'),
  field('panNo', 'PAN No'),
  field('baseCcy', 'Base CCY', 'select', ['INR', 'USD', 'EUR']),
  field('statementFrequency', 'Statement frequency', 'select', ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Annually']),
  field('allowSweep', 'Allow Sweep', 'select', yesNoOptions),
  field('lastTransactionDate', 'Last Transaction Date', 'date'),
  field('baseCcySecondary', 'Base CCY', 'select', ['INR', 'USD', 'EUR']),
]

const relatedPartyFieldsReference = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('name', 'Name'),
  field('nameType', 'Name Type'),
  field('relatedCustomerNo', 'Customer No', 'digits'),
  field('firstName', 'First Name'),
  field('middleName', 'Middle Name'),
  field('lastName', 'Last Name'),
]

const nominationFieldsReference = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('accountNo', 'Account No', 'digits'),
  field('openingDate', 'A/c Opening Date', 'date'),
  field('fullName', 'Full Name'),
  field('relation', 'Relation'),
  field('dateOfBirth', 'Date of Birth', 'date'),
  field('guardianName', 'Name of the Guardian (in case if Nominee is minor)'),
  field('mobileNo', 'Mobile Number', 'digits'),
  field('sharePercent', '% of Share', 'number'),
]

const relatedPartyTable = {
  id: 'related-party',
  columns: ['nameType', 'relatedCustomerNo', 'firstName', 'middleName', 'lastName'],
  headers: {
    nameType: 'Name Type',
    relatedCustomerNo: 'Customer No',
    firstName: 'First Name',
    middleName: 'Middle Name',
    lastName: 'Last Name',
  },
  showSerial: true,
  cellInputs: true,
  emptyRows: 5,
}

const nominationTable = {
  id: 'nomination',
  columns: ['fullName', 'relation', 'dateOfBirth', 'guardianName', 'mobileNo', 'sharePercent'],
  headers: {
    fullName: 'Full Name',
    relation: 'Relation',
    dateOfBirth: 'Date of Birth',
    guardianName: 'Name of the Guardian (in case if Nominee is minor)',
    mobileNo: 'Mobile Number',
    sharePercent: '% of Share',
  },
  showSerial: true,
  cellInputs: true,
  emptyRows: 5,
  actionPosition: 'center',
  actions: [
    { label: 'Add Nominee Details', type: 'add', clearFields: ['fullName', 'relation', 'dateOfBirth', 'guardianName', 'mobileNo', 'sharePercent'] },
    { label: 'Remove Nominee Details', type: 'remove' },
  ],
}

const depositDetailFieldsReference = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('name', 'Name'),
  field('certificateDate', 'Certificate Date', 'date'),
  field('valueDate', 'Value Date', 'date'),
  field('depositAmount', 'Deposit/Instalment Amount', 'number'),
  field('tenure', 'Tenure (in months/days)', 'segments', undefined, false, [1, 1]),
  field('interestRate', 'Interest Rate', 'number'),
  field('offsetRate', 'Offset Rate', 'number'),
  field('totalInterestRate', 'Total Interest Rate', 'number'),
  field('breakMultiples', 'Break Deposit in Multiples of', 'number'),
  field('maturityValue', 'Maturity Value', 'number'),
  field('maturityDate', 'Maturity Date', 'date'),
  field('debitAccountId', 'Debit A/c ID', 'segments', undefined, false, [1, 1, 1, 3]),
  field('interestCreditAccountId', 'Interest Credit A/c ID', 'segments', undefined, false, [1, 1, 1, 3]),
  field('printNomineeOnReceipt', 'Print Nominee on Receipt', 'select', yesNoOptions),
  field('printReceipt', 'Print Receipt', 'select', yesNoOptions),
  field('linkedLoanAccount', 'Linked Loan Account', 'segments', undefined, false, [1, 1, 1, 3]),
  field('linkedLienAmount', 'Linked Lien Amount', 'segments', undefined, false, [1, 1, 1, 3]),
  field('linkedLoanAccountSecondary', 'Linked Loan Account', 'segments', undefined, false, [1, 1, 1, 3]),
]

const ddsDepositDetailFieldsReference = depositDetailFieldsReference.filter(
  ({ name }) => !['breakMultiples', 'debitAccountId', 'interestCreditAccountId', 'printNomineeOnReceipt', 'printReceipt'].includes(name),
)

const renewalTopFields = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('name', 'Name'),
  field('autoClosure', 'Auto Closure', 'select', yesNoOptions),
  field('autoRenewalInterest', 'Auto Renewal with Interest', 'select', yesNoOptions),
  field('autoRenewalSchemeCode', 'Auto Renewal Scheme Code', 'segments', undefined, false, [1, 4]),
  field('renewalPeriod', 'Renewal Period in months/days', 'segments', undefined, false, [1, 1]),
  field('maturityProceedsMode', 'Maturity Proceeds Mode'),
]

const renewalTableFields = [
  field('branch', 'Branch'),
  field('productCode', 'Product Code'),
  field('accountNumber', 'Account Number', 'digits'),
  field('branchAccountType', 'Account Type'),
  field('beneficiaryName', 'Ben. Name'),
  field('bankName', 'Bank Name'),
  field('beneficiaryAccountNo', 'Account No', 'digits'),
  field('beneficiaryAccountType', 'Account Type'),
  field('ifscCode', 'IFSC Code'),
  field('mobileNo', 'Mobile No', 'digits'),
  field('remarks', 'Remarks'),
]

const renewalTables = [
  {
    id: 'renewal-account',
    columns: ['branch', 'productCode', 'accountNumber', 'branchAccountType'],
    headers: {
      branch: 'Branch',
      productCode: 'Product Code',
      accountNumber: 'Account Number',
      branchAccountType: 'Account Type',
    },
    cellInputs: true,
    emptyRows: 3,
  },
  {
    id: 'renewal-beneficiary',
    columns: ['beneficiaryName', 'bankName', 'beneficiaryAccountNo', 'beneficiaryAccountType', 'ifscCode', 'mobileNo', 'remarks'],
    headers: {
      beneficiaryName: 'Ben. Name',
      bankName: 'Bank Name',
      beneficiaryAccountNo: 'Account No',
      beneficiaryAccountType: 'Account Type',
      ifscCode: 'IFSC Code',
      mobileNo: 'Mobile No',
      remarks: 'Remarks',
    },
    cellInputs: true,
    emptyRows: 3,
  },
]

const ddsRenewalTopFields = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('name', 'Name'),
  field('autoClosure', 'Auto Closure', 'select', yesNoOptions),
  field('maturityProceedsMode', 'Maturity Proceeds Mode'),
]

const agentFieldsReference = [
  field('customerNo', 'Customer No', 'digits'),
  field('homeBranch', 'Home Branch'),
  field('agentName', 'Name of the Agent'),
  field('effectiveDate', 'Effective Date', 'date'),
  field('mapAccountNo', 'Map Account No', 'segments', undefined, false, [1, 1, 1, 3]),
  field('accountStatus', 'Account Status'),
  field('transactionLimit', 'Transaction Limit', 'number'),
  field('commissionRate', 'Commission %', 'number'),
  field('mobileNo', 'Mobile Number', 'digits'),
  field('emailId', 'Email ID', 'email'),
  field('alternateMobileNo', 'Alternate Mobile Number', 'digits'),
  field('collectionArea', 'Collection Area'),
  field('transactionLimitSecondary', 'Transaction Limit', 'number'),
  field('todAllowed', 'Allow TOD'),
  field('todInterestRate', 'TOD Interest %', 'number'),
  field('commissionCycle', 'Commission Cycle'),
  field('acceptSecurityDeposit', 'Accept Security Deposit'),
  field('securityDepositAmount', 'Security Deposit Amount', 'number'),
  field('agentAccountNo', 'Account No', 'digits'),
  field('depositDate', 'Date of Deposit', 'date'),
  field('depositAmount', 'Deposit Amount', 'number'),
  field('maturityAmount', 'Maturity Amount', 'number'),
  field('interestRate', 'Int. Rate', 'number'),
  field('maturityDate', 'Maturity Date', 'date'),
  field('securityStatus', 'Status'),
]

const referenceScreenDefinitions = {
  'deposit-casa-create': {
    title: 'Account Info',
    fields: casaAccountFields,
    columns: [
      ['customerNo', 'accountNo', 'productCode', 'accountName', 'aliasName', 'customerType', 'freezeType', 'collectCharges', 'allowSweep', 'baseCcy', 'relationshipManager'],
      [null, null, 'schemeCode', null, null, 'modeOfOperation', 'freezeReason'],
      ['homeBranch', 'openingDate', null, null, 'accountType', 'accountStatus', 'panNo', 'statementFrequency', 'nextPrintingDate', 'lastTransactionDate'],
    ],
  },
  'deposit-casa-related': {
    title: 'Related Party',
    fields: relatedPartyFieldsReference,
    columns: [['customerNo', 'name'], [], ['homeBranch', 'openingDate']],
    table: relatedPartyTable,
    retainFieldsAfterSave: ['customerNo', 'homeBranch', 'openingDate', 'name'],
  },
  'deposit-casa-nomination': {
    title: 'Nomination',
    fields: nominationFieldsReference,
    columns: [['customerNo', 'accountNo'], [], ['homeBranch', 'openingDate']],
    table: nominationTable,
    retainFieldsAfterSave: ['customerNo', 'homeBranch', 'accountNo', 'openingDate'],
  },
  'deposit-td-create': {
    title: 'Account Info',
    fields: depositAccountFields,
    columns: [
      ['customerNo', 'accountNo', 'productCode', 'accountName', 'aliasName', 'customerType', 'freezeType', 'baseCcy', 'allowSweep', 'baseCcySecondary'],
      [null, null, 'schemeCode', null, null, 'modeOfOperation', 'freezeReason'],
      ['homeBranch', 'openingDate', null, null, 'accountType', 'accountStatus', 'panNo', 'statementFrequency', 'lastTransactionDate'],
    ],
  },
  'deposit-td-related': {
    title: 'Related Party',
    fields: relatedPartyFieldsReference,
    columns: [['customerNo', 'name'], [], ['homeBranch', 'openingDate']],
    table: relatedPartyTable,
    retainFieldsAfterSave: ['customerNo', 'homeBranch', 'openingDate', 'name'],
  },
  'deposit-td-details': {
    title: 'Deposit Details',
    fields: depositDetailFieldsReference,
    columns: [
      ['customerNo', 'name', 'certificateDate', 'depositAmount', 'interestRate', 'breakMultiples', 'debitAccountId', 'interestCreditAccountId', 'linkedLoanAccount', 'linkedLienAmount', 'linkedLoanAccountSecondary'],
      [null, null, null, null, 'offsetRate'],
      ['homeBranch', null, 'valueDate', 'tenure', 'totalInterestRate', 'maturityValue', 'maturityDate', 'printNomineeOnReceipt', 'printReceipt'],
    ],
  },
  'deposit-td-renew': {
    title: 'Renew / Closure',
    fields: [...renewalTopFields, ...renewalTableFields],
    columns: [
      ['customerNo', 'name', 'autoClosure', 'autoRenewalSchemeCode', 'maturityProceedsMode'],
      [],
      ['homeBranch', null, 'autoRenewalInterest', 'renewalPeriod'],
    ],
    tables: renewalTables,
    lookupField: null,
  },
  'deposit-td-nomination': {
    title: 'Nomination',
    fields: nominationFieldsReference,
    columns: [['customerNo', 'accountNo'], [], ['homeBranch', 'openingDate']],
    table: nominationTable,
    retainFieldsAfterSave: ['customerNo', 'homeBranch', 'accountNo', 'openingDate'],
  },
  'deposit-dds-create': {
    title: 'Account Info',
    fields: ddsAccountFields,
    columns: [
      ['customerNo', 'agentId', 'productCode', 'accountName', 'aliasName', 'customerType', 'freezeType', 'baseCcy', 'allowSweep', 'baseCcySecondary'],
      [null, 'accountNo', 'schemeCode', null, null, 'modeOfOperation', 'freezeReason'],
      ['homeBranch', 'openingDate', null, null, 'accountType', 'accountStatus', 'panNo', 'statementFrequency', 'lastTransactionDate'],
    ],
  },
  'deposit-dds-related': {
    title: 'Related Party',
    fields: relatedPartyFieldsReference,
    columns: [['customerNo', 'name'], [], ['homeBranch', 'openingDate']],
    table: relatedPartyTable,
    retainFieldsAfterSave: ['customerNo', 'homeBranch', 'openingDate', 'name'],
  },
  'deposit-dds-details': {
    title: 'Deposit Details',
    fields: ddsDepositDetailFieldsReference,
    columns: [
      ['customerNo', 'name', 'certificateDate', 'depositAmount', 'interestRate', 'maturityDate', 'linkedLoanAccount', 'linkedLienAmount', 'linkedLoanAccountSecondary'],
      [null, null, null, null, 'offsetRate'],
      ['homeBranch', null, 'valueDate', 'tenure', 'totalInterestRate', 'maturityValue'],
    ],
  },
  'deposit-dds-renew': {
    title: 'Renew / Closure',
    fields: [...ddsRenewalTopFields, ...renewalTableFields],
    columns: [['customerNo', 'name', 'autoClosure', 'maturityProceedsMode'], [], ['homeBranch']],
    tables: renewalTables,
  },
  'deposit-dds-nomination': {
    title: 'Nomination',
    fields: nominationFieldsReference,
    columns: [['customerNo', 'accountNo'], [], ['homeBranch', 'openingDate']],
    table: nominationTable,
    retainFieldsAfterSave: ['customerNo', 'homeBranch', 'accountNo', 'openingDate'],
  },
  'deposit-dds-agent': {
    title: 'Daily Deposit Agent Master',
    tab: false,
    fields: agentFieldsReference,
    columns: [
      ['customerNo', 'agentName', 'mapAccountNo', 'transactionLimit', 'mobileNo', 'collectionArea', 'todAllowed', 'commissionCycle'],
      [null, null, null, null, 'alternateMobileNo', null, null, 'acceptSecurityDeposit'],
      ['homeBranch', 'effectiveDate', 'accountStatus', 'commissionRate', 'emailId', 'transactionLimitSecondary', 'todInterestRate', 'securityDepositAmount'],
    ],
    table: {
      id: 'agent-security',
      columns: ['agentAccountNo', 'depositDate', 'depositAmount', 'maturityAmount', 'interestRate', 'maturityDate', 'securityStatus'],
      headers: {
        agentAccountNo: 'Account No',
        depositDate: 'Date of Deposit',
        depositAmount: 'Deposit Amount',
        maturityAmount: 'Maturity Amount',
        interestRate: 'Int. Rate',
        maturityDate: 'Maturity Date',
        securityStatus: 'Status',
      },
      cellInputs: true,
      emptyRows: 2,
    },
  },
  'deposit-lien-master': {
    title: 'Lien Master',
    fields: [
      field('lienId', 'Lien ID', 'digits'),
      field('lienStatus', 'Lien Status'),
      field('effectiveDate', 'Effective Date', 'date'),
      field('customerNo', 'Customer No', 'digits'),
      field('customerName', 'Name'),
      field('branch', 'Branch'),
      field('tableBranch', 'Branch'),
      field('accountNo', 'Account No', 'digits'),
      field('productType', 'Product Type'),
      field('tableAccountStatus', 'Account Status'),
      field('accountBalance', 'Account Balance', 'number'),
      field('markLien', 'Mark'),
      field('loanAccountNo', 'Loan Account No', 'segments', undefined, false, [1, 1, 1, 3]),
      field('outstandingBalance', 'Balance O/s', 'number'),
      field('loanAccountStatus', 'Account Status'),
      field('lienAmount', 'Lien Amount', 'number'),
      field('lienType', 'Lien Type'),
      field('lienExpiryDate', 'Lien Expiry Date', 'date'),
      field('lienReasonCode', 'Lien Reason Code'),
      field('remarks', 'Remarks'),
    ],
    columns: [['lienId', 'customerNo'], ['lienStatus', 'customerName'], ['effectiveDate', 'branch']],
    bottomColumns: [
      ['loanAccountNo', 'lienAmount', 'lienExpiryDate', 'remarks'],
      [null, 'outstandingBalance'],
      ['loanAccountStatus', 'lienType', 'lienReasonCode'],
    ],
    table: {
      id: 'lien-accounts',
      columns: ['tableBranch', 'accountNo', 'productType', 'tableAccountStatus', 'accountBalance', 'markLien'],
      headers: {
        tableBranch: 'Branch',
        accountNo: 'Account No',
        productType: 'Product Type',
        tableAccountStatus: 'Account Status',
        accountBalance: 'Account Balance',
        markLien: 'Mark',
      },
      emptyRows: 3,
    },
  },
  'deposit-si-master': {
    title: 'Standing Instruction Master',
    fields: [
      field('instructionNo', 'S.I. Number'),
      field('status', 'Status'),
      field('effectiveDate', 'Effective Date', 'date'),
      field('debitAccountNo', 'Debit Account No', 'segments', undefined, false, [1, 1, 1, 3]),
      field('currentBalance', 'Current Balance', 'number'),
      field('debitAccountStatus', 'Account Status'),
      field('conditional', 'Conditional [Y/N]', 'select', ['Y', 'N']),
      field('balanceCondition', 'If Debit Account Balance is', 'number', undefined, false, undefined, 'than available Balance'),
      field('executionDate', 'Execution Date', 'date'),
      field('debitAmount', 'Debit Amount', 'number'),
      field('failureRetryCount', 'No. of times to repeat if failed', 'number'),
      field('tenure', 'Tenure', 'number', undefined, false, undefined, 'months'),
      field('creditAccountId', 'Credit Account ID', 'segments', undefined, false, [1, 1, 1, 3]),
      field('creditAccountStatus', 'Account Status'),
      field('expiryDate', 'Expiry Date', 'date'),
      field('nextExecutionDate', 'Next Execution Date', 'date'),
      field('lastExecutionDate', 'Last Execution Date', 'date'),
      field('smsForFailure', 'SMS for failure'),
      field('reminderSms', 'Reminder SMS'),
      field('charges', 'Charges', 'number'),
      field('reminderDays', 'Reminder in days', 'number'),
      field('installmentPending', 'Instalment Pending', 'number'),
      field('installmentCompleted', 'Instalment Completed', 'number'),
    ],
    columns: [
      ['instructionNo', 'debitAccountNo', 'conditional', 'executionDate', 'debitAmount', 'creditAccountId', 'expiryDate', 'nextExecutionDate', 'smsForFailure', 'charges', 'installmentPending'],
      ['status', 'currentBalance', 'balanceCondition', null, null, null, null],
      ['effectiveDate', 'debitAccountStatus', null, null, 'tenure', 'creditAccountStatus', null, 'lastExecutionDate', 'reminderSms', 'reminderDays', 'installmentCompleted'],
    ],
    signatureView: true,
  },
  'deposit-si-next-date': {
    title: 'Standing Instruction Next Execution Date Maintenance',
    fields: [
      field('instructionNo', 'S.I. Number'),
      field('status', 'Status'),
      field('siDate', 'S. I. Date', 'date'),
      field('debitAccountNo', 'Debit Account No', 'segments', undefined, false, [1, 1, 1, 3]),
      field('currentBalance', 'Current Balance', 'number'),
      field('debitAccountStatus', 'Account Status'),
      field('conditional', 'Conditional [Y/N]', 'select', ['Y', 'N']),
      field('balanceCondition', 'If Debit Account Balance is', 'number', undefined, false, undefined, 'than available Balance'),
      field('executionDate', 'Execution Date', 'date'),
      field('debitAmount', 'Debit Amount', 'number'),
      field('failureRetryCount', 'No. of times to repeat if failed', 'number'),
      field('tenure', 'Tenure', 'number', undefined, false, undefined, 'months'),
      field('creditAccountId', 'Credit Account ID', 'segments', undefined, false, [1, 1, 1, 3]),
      field('creditAccountStatus', 'Account Status'),
      field('expiryDate', 'Expiry Date', 'date'),
      field('nextExecutionDate', 'Next Execution Date', 'date'),
      field('lastExecutionDate', 'Last Execution Date', 'date'),
      field('installmentPending', 'Instalment Pending', 'number'),
      field('installmentCompleted', 'Instalment Completed', 'number'),
    ],
    columns: [
      ['instructionNo', 'debitAccountNo', 'conditional', 'executionDate', 'debitAmount', 'creditAccountId', 'expiryDate', 'nextExecutionDate', 'installmentPending'],
      ['status', 'currentBalance', 'balanceCondition', null, null, null, null],
      ['siDate', 'debitAccountStatus', null, null, 'tenure', 'creditAccountStatus', null, 'lastExecutionDate', 'installmentCompleted'],
    ],
    lookupField: null,
    signatureView: true,
  },
  'deposit-si-status': {
    title: 'Change Standing Instruction Status',
    fields: [
      field('instructionNo', 'S.I. Number'),
      field('status', 'Status'),
      field('siDate', 'S.I. Date', 'date'),
      field('debitAccountNo', 'Debit Account No', 'segments', undefined, false, [1, 1, 1, 3]),
      field('currentBalance', 'Current Balance', 'number'),
      field('debitAccountStatus', 'Account Status'),
      field('expiryDate', 'Expiry Date', 'date'),
      field('nextExecutionDate', 'Next Execution Date', 'date'),
      field('lastExecutionDate', 'Last Execution Date', 'date'),
      field('installmentPending', 'Instalment Pending', 'number'),
      field('installmentCompleted', 'Instalment Completed', 'number'),
      field('changeStatus', 'Change Status'),
    ],
    columns: [
      ['instructionNo', 'debitAccountNo', 'expiryDate', 'nextExecutionDate', 'installmentPending', 'changeStatus'],
      ['status', 'currentBalance'],
      ['siDate', 'debitAccountStatus', 'lastExecutionDate', 'installmentCompleted'],
    ],
    lookupField: null,
  },
  'deposit-cheque-stock': {
    title: 'Cheque Book Stock Maintenance',
    fields: [
      field('alphaCode', 'Alpha Code', 'segments', undefined, false, [1, 2]),
      field('bookSize', 'Book Size'),
      field('schemeCode', 'Scheme Code', 'segments', undefined, false, [1, 3]),
      field('employeeCode', 'Employee Code', 'segments', undefined, false, [1, 3]),
      field('startInstrumentNo', 'Start Instrument No', 'digits'),
      field('noOfBooks', 'No. of Books', 'number'),
      field('vendorCode', 'Vendor Code', 'segments', undefined, false, [1, 3]),
      field('branchCode', 'Branch Code', 'segments', undefined, false, [1, 3]),
      field('effectiveDate', 'Effective Date', 'date'),
      field('status', 'Status'),
      field('endInstrumentNo', 'End Instrument No', 'digits'),
    ],
    columns: [
      ['alphaCode', 'bookSize', 'schemeCode', 'employeeCode', 'startInstrumentNo', 'noOfBooks', 'vendorCode'],
      [null, null, null, 'branchCode'],
      ['effectiveDate', null, 'status', 'endInstrumentNo'],
    ],
  },
  'deposit-cheque-issue': {
    title: 'Cheque Book Issuance',
    fields: [
      field('branchCode', 'Branch Code', 'segments', undefined, false, [1, 1, 4]),
      field('effectiveDate', 'Effective Date', 'date'),
      field('issuedToAccountNo', 'Issued to Account No', 'segments', undefined, false, [1, 1, 1, 3]),
      field('accountStatus', 'Account Status'),
      field('currentBalance', 'Current Balance', 'number'),
      field('contactNumber', 'Contact Number', 'digits'),
      field('alphaCode', 'Alpha Code', 'segments', undefined, false, [1, 3]),
      field('startInstrumentNo', 'Start Instrument No', 'digits'),
      field('endInstrumentNo', 'End Instrument No', 'digits'),
      field('noOfBooks', 'No. of Books', 'number'),
      field('bookSize', 'Book Size'),
      field('modeOfDelivery', 'Mode of Delivery'),
    ],
    columns: [
      ['branchCode', 'issuedToAccountNo', 'currentBalance'],
      [],
      ['effectiveDate', 'accountStatus', 'contactNumber'],
    ],
    dialogColumns: [['alphaCode', 'startInstrumentNo', 'endInstrumentNo', 'noOfBooks', 'bookSize', 'modeOfDelivery']],
    dialogFields: ['alphaCode', 'startInstrumentNo', 'endInstrumentNo', 'noOfBooks', 'bookSize', 'modeOfDelivery'],
    quickActions: ['Joint Names', 'Transaction View', 'Customer 360', 'Signature View'],
    table: {
      id: 'cheque-issuances',
      columns: ['branch', 'accountNo', 'alphaCode', 'bookSize', 'fromInstrumentNo', 'toInstrumentNo', 'usedLeaves', 'balanceLeaves'],
      headers: {
        branch: 'Branch',
        accountNo: 'Account No',
        alphaCode: 'Alpha Code',
        bookSize: 'Book Size',
        fromInstrumentNo: 'From Instrument No',
        toInstrumentNo: 'To Instrument No',
        usedLeaves: 'Used Leaves',
        balanceLeaves: 'Balance Cheque Leaves',
      },
      emptyRows: 3,
      actions: [{ label: 'Add New', type: 'add', clearFields: ['alphaCode', 'startInstrumentNo', 'endInstrumentNo', 'noOfBooks', 'bookSize', 'modeOfDelivery'] }],
    },
  },
  'deposit-cheque-stop': {
    title: 'Stop Payment Maintenance',
    fields: [
      field('branchCode', 'Branch Code', 'segments', undefined, false, [1, 1, 4]),
      field('effectiveDate', 'Effective Date', 'date'),
      field('issuedToAccountNo', 'Issued to Account No', 'segments', undefined, false, [1, 1, 1, 3]),
      field('accountStatus', 'Account Status'),
      field('currentBalance', 'Current Balance', 'number'),
      field('alphaCode', 'Alpha Code', 'segments', undefined, false, [1, 3]),
      field('chequeNo', 'Cheque No', 'digits'),
      field('chequeDate', 'Cheque Date', 'date'),
      field('chequeAmount', 'Cheque Amount', 'number'),
      field('payeesName', 'Payees Name'),
      field('remarks', 'Remarks'),
    ],
    columns: [['branchCode', 'issuedToAccountNo', 'currentBalance'], [], ['effectiveDate', 'accountStatus']],
    dialogColumns: [['alphaCode', 'chequeNo', 'chequeDate', 'chequeAmount', 'payeesName', 'remarks']],
    dialogFields: ['alphaCode', 'chequeNo', 'chequeDate', 'chequeAmount', 'payeesName', 'remarks'],
    quickActions: ['Joint Names', 'Transaction View', 'Customer 360', 'Signature View'],
    table: {
      id: 'stop-payments',
      columns: ['branch', 'accountNo', 'alphaCode', 'bookSize', 'fromInstrumentNo', 'toInstrumentNo', 'usedLeaves', 'balanceLeaves', 'instrumentStopped'],
      headers: {
        branch: 'Branch',
        accountNo: 'Account No',
        alphaCode: 'Alpha Code',
        bookSize: 'Book Size',
        fromInstrumentNo: 'From Instrument No',
        toInstrumentNo: 'To Instrument No',
        usedLeaves: 'Used Leaves',
        balanceLeaves: 'Balance Chq Leaves',
        instrumentStopped: 'Instrument Stopped',
      },
      emptyRows: 3,
      actions: [{ label: 'Add New', type: 'add', clearFields: ['alphaCode', 'chequeNo', 'chequeDate', 'chequeAmount', 'payeesName', 'remarks'] }],
    },
  },
  'deposit-cheque-enquiry': {
    title: 'Fate of Cheque',
    navigationLabel: 'Cheque Enquiry',
    fields: [
      { ...field('instrumentNumber', 'Instrument Number', 'digits'), extraActionLabel: 'Get Image' },
      field('encashedOn', 'Encashed on', 'date'),
      field('chequeDate', 'Cheque Date', 'date'),
      field('chequeAmount', 'Cheque Amount', 'number'),
      field('payeesName', 'Payees Name'),
      field('issuedToAccountNo', 'Issued to Account No', 'segments', undefined, false, [1, 1, 1, 3]),
      field('currentBalance', 'Current Balance', 'number'),
      field('presentingBank', 'Presenting Bank'),
      field('presentingMicr', 'Presenting MICR'),
      field('accountStatus', 'Account Status'),
    ],
    columns: [
      ['instrumentNumber', 'encashedOn', 'chequeDate', 'chequeAmount', 'payeesName', 'issuedToAccountNo', 'currentBalance'],
      ['presentingBank', 'presentingMicr', null, null, null, 'accountStatus'],
    ],
    lookupField: 'instrumentNumber',
    table: null,
    imagePanel: true,
    hideFooter: true,
  },
}

const screenOrder = {
  casa: ['deposit-casa-create', 'deposit-casa-related', 'deposit-casa-nomination'],
  td: ['deposit-td-create', 'deposit-td-related', 'deposit-td-details', 'deposit-td-renew', 'deposit-td-nomination'],
  dds: ['deposit-dds-create', 'deposit-dds-related', 'deposit-dds-details', 'deposit-dds-renew', 'deposit-dds-nomination', 'deposit-dds-agent'],
  lien: ['deposit-lien-master'],
  standing: ['deposit-si-master', 'deposit-si-next-date', 'deposit-si-status'],
  cheque: ['deposit-cheque-stock', 'deposit-cheque-issue', 'deposit-cheque-stop', 'deposit-cheque-enquiry'],
}

const modules = baseModules.map((module) => {
  const sourceScreen = (id) => module.screens.find((screen) => screen.id === id)
  const resolveScreen = (id) => ({
    ...sourceScreen(id),
    ...screenOverrides[id],
    ...referenceScreenDefinitions[id],
    id,
  })

  return {
    ...module,
    hasTabs: ['casa', 'td', 'dds'].includes(module.id),
    pageTitle: {
      casa: 'CASA Account Master',
      td: 'TD Account Master',
      dds: 'DDS Account Module',
      lien: 'Lien Module',
      standing: 'Standing Instructions Module',
      cheque: 'Cheque Book Module',
    }[module.id],
    screens: screenOrder[module.id].map(resolveScreen),
    standaloneScreens: [],
  }
})

const allScreens = modules.flatMap((item) => [...item.screens, ...(item.standaloneScreens ?? [])])
const screensForModule = (module) => [...module.screens, ...(module.standaloneScreens ?? [])]
const getModuleForScreen = (screenId) => {
  if (screenId.startsWith('deposit-si-')) {
    return modules.find((item) => item.id === 'standing') ?? modules[0]
  }
  if (screenId.startsWith('deposit-cheque-')) {
    return modules.find((item) => item.id === 'cheque') ?? modules[0]
  }
  return modules.find((item) => screensForModule(item).some(({ id }) => id === screenId)) ?? modules[0]
}
const formatColumnLabel = (name) => name
  .replace(/([a-z])([A-Z])/g, '$1 $2')
  .replace(/^./, (character) => character.toUpperCase())

function DepositField({ item, value, error, onChange, onLookup, onExtraAction }) {
  const control = item.type === 'segments' ? (
    <div className="deposit-segmented-inputs">
      {item.segments.map((weight, index) => (
        <input
          key={`${item.name}-${index}`}
          id={`deposit-${item.name}-${index}`}
          type="text"
          value={value?.[index] ?? ''}
          style={{ '--segment-weight': weight }}
          onChange={(event) => onChange(item.name, { ...(value ?? {}), [index]: event.target.value })}
          aria-invalid={Boolean(error)}
        />
      ))}
    </div>
  ) : item.type === 'select' ? (
    <select
      id={`deposit-${item.name}`}
      value={value ?? ''}
      onChange={(event) => onChange(item.name, event.target.value)}
      aria-invalid={Boolean(error)}
    >
      <option value="">-- Select --</option>
      {item.options.map((option) => <option key={option} value={option}>{option}</option>)}
    </select>
  ) : (
    <input
      id={`deposit-${item.name}`}
      type={item.type === 'digits' ? 'text' : item.type}
      inputMode={item.type === 'digits' ? 'numeric' : undefined}
      min={item.type === 'number' ? 0 : undefined}
      value={value ?? ''}
      readOnly={item.readOnly}
      onChange={(event) => {
        const nextValue = item.type === 'digits' ? event.target.value.replace(/\D/g, '') : event.target.value
        onChange(item.name, nextValue)
      }}
      aria-invalid={Boolean(error)}
    />
  )

  return (
    <div className="field deposit-field">
      <label htmlFor={item.type === 'segments' ? `deposit-${item.name}-0` : `deposit-${item.name}`}>
        {item.label}{item.required && <span className="required-mark"> *</span>}
      </label>
      <div className="deposit-field-control">
        {control}
        {onLookup && <button className="small-action-button" type="button" onClick={onLookup}>Get Info</button>}
        {onExtraAction && <button className="small-action-button" type="button" onClick={onExtraAction}>{item.extraActionLabel}</button>}
        {item.suffix && <span className="deposit-field-suffix">{item.suffix}</span>}
      </div>
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  )
}

function DepositTableInput({ item, value, error, onChange, rowId }) {
  const id = `deposit-table-${rowId}-${item.name}`
  const commonProps = {
    id,
    className: 'table-input',
    'aria-label': item.label,
    'aria-invalid': Boolean(error),
  }
  if (item.type === 'select') {
    return (
      <select {...commonProps} value={value ?? ''} onChange={(event) => onChange(item.name, event.target.value)}>
        <option value="">-- Select --</option>
        {item.options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    )
  }
  return (
    <input
      {...commonProps}
      type={item.type === 'digits' ? 'text' : item.type}
      inputMode={item.type === 'digits' ? 'numeric' : undefined}
      min={item.type === 'number' ? 0 : undefined}
      value={value ?? ''}
      readOnly={item.readOnly}
      onChange={(event) => {
        const nextValue = item.type === 'digits' ? event.target.value.replace(/\D/g, '') : event.target.value
        onChange(item.name, nextValue)
      }}
    />
  )
}

function DepositModule({ page, pageTitle, onPageChange, onBack, searchValue, searchMessage, onSearchChange, onSearch, onNavigateHome }) {
  const activeModule = getModuleForScreen(page)
  const screen = screensForModule(activeModule).find(({ id }) => id === page) ?? activeModule.screens[0]
  const [valuesByPage, setValuesByPage] = useState({})
  const [errors, setErrors] = useState({})
  const [recordsByPage, setRecordsByPage] = useState({})
  const [selectedRecordId, setSelectedRecordId] = useState(null)
  const [notice, setNotice] = useState('')
  const [selectedAcctCategory, setSelectedAcctCategory] = useState('casa')
  const [accountCounts, setAccountCounts] = useState({ casa: '12', deposits: '8', loans: '5', ccod: '3' })
  const [accountRows, setAccountRows] = useState(() =>
    Array.from({ length: 7 }, (_, idx) => ({
      id: idx + 1,
      branch: '',
      productType: '',
      accountNo: '',
      accountName: '',
      openDate: '',
      accountStatus: '',
      modeOfOperation: '',
    }))
  )
  const values = valuesByPage[screen.id] ?? {}
  const records = recordsByPage[screen.id] ?? []
  const tables = screen.tables ?? (screen.table ? [screen.table] : [])
  const formColumns = screen.columns ?? [screen.fields.map(({ name }) => name)]
  const fieldByName = new Map(screen.fields.map((item) => [item.name, item]))
  const navigateTo = (nextPage, nextTitle) => {
    setNotice('')
    setErrors({})
    setSelectedRecordId(null)
    onPageChange(nextPage, nextTitle)
  }

  const setField = (name, value) => {
    setValuesByPage((current) => ({ ...current, [screen.id]: { ...(current[screen.id] ?? {}), [name]: value } }))
    setErrors((current) => {
      const next = { ...current }
      delete next[name]
      return next
    })
    setNotice('')
  }

  const resetForm = () => {
    setValuesByPage((current) => ({ ...current, [screen.id]: {} }))
    setErrors({})
    setSelectedRecordId(null)
    setNotice('')
  }

  const clearFields = (names) => {
    setValuesByPage((current) => {
      const next = { ...(current[screen.id] ?? {}) }
      names.forEach((name) => delete next[name])
      return { ...current, [screen.id]: next }
    })
    setErrors((current) => {
      const next = { ...current }
      names.forEach((name) => delete next[name])
      return next
    })
    setSelectedRecordId(null)
    setNotice('')
  }

  const validate = () => {
    const nextErrors = {}
    screen.fields.forEach((item) => {
      const value = item.type === 'segments'
        ? Object.values(values[item.name] ?? {}).join('').trim()
        : values[item.name]?.trim?.() ?? values[item.name] ?? ''
      if (item.required && !value) nextErrors[item.name] = `${item.label} is required.`
      if (value && item.type === 'number' && (!Number.isFinite(Number(value)) || Number(value) < 0)) {
        nextErrors[item.name] = `${item.label} must be a non-negative number.`
      }
      if (value && ['sharePercent', 'sharePercentage'].includes(item.name) && Number(value) > 100) {
        nextErrors[item.name] = `${item.label} cannot exceed 100.`
      }
      if (value && item.name === 'mobileNo' && !/^\d{10}$/.test(value)) {
        nextErrors[item.name] = 'Mobile No must contain exactly 10 digits.'
      }
    })
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const save = () => {
    if (!validate()) {
      setNotice('Please correct the highlighted fields.')
      return
    }
    if (screen.id === 'deposit-cheque-enquiry') {
      getInfo()
      return
    }
    if (tables.length) {
      if (screen.id.endsWith('-nomination') && !tables.some((table) => (
        table.columns.some((name) => String(values[name] ?? '').trim())
      ))) {
        setNotice('Nomination details submitted.')
        return
      }
      const row = { ...values }
      if (screen.id === 'deposit-cheque-issue') {
        Object.assign(row, {
          branch: values.branchCode,
          accountNo: values.issuedToAccountNo,
          fromInstrumentNo: values.startInstrumentNo,
          toInstrumentNo: values.endInstrumentNo,
          usedLeaves: '',
          balanceLeaves: '',
        })
      }
      if (screen.id === 'deposit-cheque-stop') {
        const issuedBook = (recordsByPage['deposit-cheque-issue'] ?? []).find((record) => (
          record.accountNo === values.issuedToAccountNo &&
          Number(values.chequeNo) >= Number(record.fromInstrumentNo) &&
          Number(values.chequeNo) <= Number(record.toInstrumentNo)
        ))
        Object.assign(row, {
          branch: values.branchCode,
          accountNo: values.issuedToAccountNo,
          bookSize: issuedBook?.bookSize ?? '',
          fromInstrumentNo: issuedBook?.fromInstrumentNo ?? '',
          toInstrumentNo: issuedBook?.toInstrumentNo ?? '',
          usedLeaves: issuedBook?.usedLeaves ?? '',
          balanceLeaves: issuedBook?.balanceLeaves ?? '',
          instrumentStopped: values.chequeNo,
        })
      }
      const id = Math.max(0, ...records.map((item) => item.id)) + 1
      setRecordsByPage((current) => ({ ...current, [screen.id]: [...(current[screen.id] ?? []), { ...row, id }] }))
      const retainedFields = new Set(screen.retainFieldsAfterSave ?? [])
      setValuesByPage((current) => ({
        ...current,
        [screen.id]: Object.fromEntries(Object.entries(current[screen.id] ?? {}).filter(([name]) => retainedFields.has(name))),
      }))
      setErrors({})
      setSelectedRecordId(null)
      setNotice(`${screen.title} record added.`)
      return
    }
    setNotice(`${screen.title} details passed validation and are saved for this session. No backend submission was performed.`)
  }

  const cancel = () => {
    if (Object.values(values).some(Boolean) && !window.confirm('Cancel and clear the information entered on this screen?')) return
    resetForm()
  }

  const removeRecord = (recordId) => {
    setRecordsByPage((current) => ({ ...current, [screen.id]: (current[screen.id] ?? []).filter(({ id }) => id !== recordId) }))
    setSelectedRecordId(null)
    setNotice('Record removed.')
  }

  const getInfo = () => {
    const key = screen.lookupField
    const lookupValue = values[key]?.trim()
    if (!lookupValue) {
      setErrors((current) => ({ ...current, [key]: `${screen.fields.find((item) => item.name === key)?.label ?? key} is required.` }))
      setNotice('Enter a value before using Get Info.')
      return
    }
    if (screen.id === 'deposit-cheque-enquiry') {
      const number = Number(lookupValue)
      const accountNo = values.issuedToAccountNo
      const issuedBook = (recordsByPage['deposit-cheque-issue'] ?? []).find((record) => (
        (!accountNo || record.accountNo === accountNo) &&
        Number.isFinite(number) &&
        number >= Number(record.fromInstrumentNo) &&
        number <= Number(record.toInstrumentNo)
      ))
      const stoppedCheque = (recordsByPage['deposit-cheque-stop'] ?? []).find((record) => (
        (!accountNo || record.accountNo === accountNo) && record.instrumentStopped === lookupValue
      ))
      const found = stoppedCheque ?? issuedBook
      if (found) {
        setValuesByPage((current) => ({
          ...current,
          [screen.id]: {
            ...current[screen.id],
            issuedToAccountNo: found.accountNo ?? '',
            accountStatus: found.accountStatus ?? '',
            currentBalance: found.currentBalance ?? '',
            encashedOn: found.effectiveDate ?? '',
            chequeDate: found.chequeDate ?? '',
            chequeAmount: found.chequeAmount ?? '',
            payeesName: found.payeesName ?? '',
          },
        }))
        setNotice('Instrument details were loaded from a record saved in this session.')
      } else {
        setNotice('No matching instrument was found in this session.')
      }
      return
    }
    const found = allScreens
      .filter((item) => item.id !== screen.id)
      .flatMap((item) => (recordsByPage[item.id] ?? []).map((record) => ({ item, record })))
      .find(({ record }) => record[key] === lookupValue)
    if (found) {
      const matchingFields = Object.fromEntries(screen.fields
        .filter((item) => found.record[item.name] !== undefined)
        .map((item) => [item.name, found.record[item.name]]))
      setValuesByPage((current) => ({ ...current, [screen.id]: { ...current[screen.id], ...matchingFields } }))
      setNotice('Matching information from a record saved in this session was loaded.')
    } else {
      setNotice('No matching record was found in this session.')
    }
  }

  const acknowledge = () => {
    if (validate()) setNotice(`${screen.title} details are valid.`)
    else setNotice('Please correct the highlighted fields.')
  }

  const renderColumns = (columns, keyPrefix) => (
    <div className={`deposit-form-columns ${keyPrefix}`} style={{ '--deposit-column-count': columns.length }}>
      {columns.map((column, columnIndex) => (
        <div className="deposit-form-column" key={`${screen.id}-${keyPrefix}-${columnIndex}`}>
          {column.map((name, rowIndex) => {
            if (!name) return <div className="deposit-empty-slot" key={`${columnIndex}-${rowIndex}`} aria-hidden="true" />
            const item = fieldByName.get(name)
            if (!item) return null
            return (
              <DepositField
                key={item.name}
                item={item}
                value={values[item.name]}
                error={errors[item.name]}
                onChange={setField}
                onLookup={screen.lookupField === item.name ? getInfo : undefined}
                onExtraAction={item.extraActionLabel ? () => setNotice('Image request recorded for this instrument.') : undefined}
              />
            )
          })}
        </div>
      ))}
    </div>
  )

  const renderTable = (table) => {
    const showSerial = Boolean(table.showSerial)
    const emptyRowCount = Math.max(0, (table.emptyRows ?? 0) - records.length - (table.cellInputs ? 1 : 0))
    const columnSpan = table.columns.length + (showSerial ? 1 : 0)

    return (
      <section className={`deposit-records ${table.id}`} key={table.id} aria-label={table.title ?? screen.title}>
        {table.actions?.length > 0 && (
          <div className={`deposit-table-actions ${table.actionPosition ?? 'right'}`}>
            {table.actions.map((action) => (
              <button
                className="small-action-button"
                key={action.label}
                type="button"
                onClick={() => {
                  if (action.type === 'add' && table.id === 'nomination') {
                    const row = Object.fromEntries(table.columns.map((name) => [name, values[name] ?? '']))
                    if (!Object.values(row).some((value) => String(value).trim())) {
                      setNotice('Enter nominee details before adding.')
                      return
                    }
                    const id = Math.max(0, ...records.map((item) => item.id)) + 1
                    setRecordsByPage((current) => ({ ...current, [screen.id]: [...(current[screen.id] ?? []), { ...row, id }] }))
                    clearFields(table.columns)
                    setNotice('Nominee details added.')
                  } else if (action.type === 'add') clearFields(action.clearFields ?? [])
                  else if (selectedRecordId !== null) removeRecord(selectedRecordId)
                  else setNotice('Select a record to remove.')
                }}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
        {table.title && <h2 className="deposit-records-heading">{table.title}</h2>}
        <div className="table-scroll">
          <table className="document-table deposit-record-table">
            <thead>
              <tr>
                {showSerial && <th>Sr.</th>}
                {table.columns.map((name) => (
                  <th key={name}>{table.headers?.[name] ?? fieldByName.get(name)?.label ?? formatColumnLabel(name)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map((record, index) => (
                <tr
                  key={record.id}
                  className={selectedRecordId === record.id ? 'selected-record' : ''}
                  onClick={() => setSelectedRecordId(record.id)}
                >
                  {showSerial && <td>{index + 1}</td>}
                  {table.columns.map((name) => <td key={name}>{record[name] ?? ''}</td>)}
                </tr>
              ))}
              {table.cellInputs && (
                <tr className="deposit-draft-row">
                  {showSerial && <td>{records.length + 1}</td>}
                  {table.columns.map((name) => {
                    const item = fieldByName.get(name)
                    return (
                      <td key={name}>
                        {item && <DepositTableInput item={item} value={values[name]} error={errors[name]} onChange={setField} rowId={table.id} />}
                      </td>
                    )
                  })}
                </tr>
              )}
              {Array.from({ length: emptyRowCount }, (_, index) => (
                <tr key={`empty-${table.id}-${index}`} aria-hidden="true">
                  {showSerial && <td>{records.length + index + (table.cellInputs ? 2 : 1)}</td>}
                  {table.columns.map((name) => <td key={name}>&nbsp;</td>)}
                </tr>
              ))}
              {!records.length && !table.cellInputs && !table.emptyRows && (
                <tr><td className="empty-table" colSpan={columnSpan}>No records added.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  return (
    <main className={`cif-app remaining-page ${page === 'deposit-submodules' || page === 'deposit-si-landing' || page === 'deposit-cheque-landing' ? 'customer-landing-page' : 'deposit-page compact-tabs'}`}>
      <BankingHeader
        pageTitle={
          page === 'deposit-landing' || page === 'deposit-account-module'
            ? 'Account Module'
            : page === 'deposit-submodules'
            ? 'Deposit Module'
            : page === 'deposit-si-landing'
            ? 'Standing Instructions Module'
            : page === 'deposit-cheque-landing'
            ? 'Cheque Book Module'
            : (pageTitle || activeModule.label)
        }
        searchValue={searchValue}
        searchMessage={searchMessage}
        onSearchChange={onSearchChange}
        onSearch={onSearch}
        onNavigateHome={onBack || onNavigateHome}
      />
      {page === 'deposit-landing' || page === 'deposit-account-module' ? (
        <section className="work-area deposit-screen-work-area">
          <div className="form-content deposit-content deposit-account-overview">
            {(() => {
              const acctCategories = [
                {
                  key: 'casa',
                  label: 'CASA',
                  cls: 'card-casa',
                  target: 'deposit-casa-create',
                  title: 'CASA Account Master',
                  createTarget: 'deposit-casa-create',
                  createTitle: 'CASA Account Master',
                  sampleRows: [
                    { branch: '001', productType: 'Savings', accountNo: '001010000142', accountName: 'Ramesh Kulkarni', openDate: '2026-01-15', accountStatus: 'Active', modeOfOperation: 'Single' },
                    { branch: '001', productType: 'Current', accountNo: '001020000289', accountName: 'Mahalaxmi Traders', openDate: '2026-02-10', accountStatus: 'Active', modeOfOperation: 'Jointly' },
                  ],
                },
                {
                  key: 'deposits',
                  label: 'DEPOSITS',
                  cls: 'card-deposits',
                  target: 'deposit-td-create',
                  title: 'TD Account Master',
                  createTarget: 'deposit-td-create',
                  createTitle: 'TD Account Master',
                  sampleRows: [
                    { branch: '001', productType: 'Fixed Deposit', accountNo: '001030000410', accountName: 'Sneha Deshmukh', openDate: '2026-03-05', accountStatus: 'Active', modeOfOperation: 'Single' },
                    { branch: '002', productType: 'Daily Deposit', accountNo: '002030000512', accountName: 'Vikram Joshi', openDate: '2026-04-12', accountStatus: 'Active', modeOfOperation: 'Either or Survivor' },
                  ],
                },
                {
                  key: 'loans',
                  label: 'LOANS',
                  cls: 'card-loans',
                  target: 'loan-account-creation',
                  title: 'Account Creation',
                  createTarget: 'loan-account-creation',
                  createTitle: 'Account Creation',
                  sampleRows: [
                    { branch: '001', productType: 'Term Loan', accountNo: '001040000701', accountName: 'Apex Enterprises', openDate: '2026-05-18', accountStatus: 'Active', modeOfOperation: 'Jointly' },
                    { branch: '001', productType: 'Gold Loan', accountNo: '001040000815', accountName: 'Anita Patil', openDate: '2026-06-22', accountStatus: 'Active', modeOfOperation: 'Single' },
                  ],
                },
                {
                  key: 'ccod',
                  label: 'CC/OD',
                  cls: 'card-ccod',
                  target: 'deposit-casa-info',
                  title: 'CASA Account Master',
                  createTarget: 'deposit-casa-info',
                  createTitle: 'CASA Account Master',
                  sampleRows: [
                    { branch: '001', productType: 'Cash Credit', accountNo: '001050000902', accountName: 'Sahyadri Steel', openDate: '2026-07-08', accountStatus: 'Active', modeOfOperation: 'Jointly' },
                    { branch: '002', productType: 'Overdraft', accountNo: '002050000944', accountName: 'City Power Corp', openDate: '2026-08-14', accountStatus: 'Active', modeOfOperation: 'Single' },
                  ],
                },
              ]
              const activeCat = acctCategories.find((c) => c.key === selectedAcctCategory) || acctCategories[0]

              const handleViewDetails = (cat) => {
                setSelectedAcctCategory(cat.key)
                setAccountRows(
                  Array.from({ length: 7 }, (_, idx) => ({
                    id: idx + 1,
                    ...(cat.sampleRows[idx] || {
                      branch: '',
                      productType: '',
                      accountNo: '',
                      accountName: '',
                      openDate: '',
                      accountStatus: '',
                      modeOfOperation: '',
                    }),
                  }))
                )
              }

              return (
                <>
                  <div className="deposit-acct-cards">
                    {acctCategories.map((card) => (
                      <div className="deposit-acct-col" key={card.key}>
                        <button
                          type="button"
                          className={`deposit-acct-box ${card.cls} ${selectedAcctCategory === card.key ? 'active' : ''}`}
                          onClick={() => navigateTo(card.target, card.title)}
                        >
                          {card.label}
                        </button>
                        <div className="deposit-acct-count-row">
                          <label htmlFor={`acct-count-${card.key}`}>No of Accounts</label>
                          <input
                            id={`acct-count-${card.key}`}
                            type="text"
                            value={accountCounts[card.key] ?? ''}
                            onChange={(e) => setAccountCounts((prev) => ({ ...prev, [card.key]: e.target.value }))}
                          />
                        </div>
                        <button
                          type="button"
                          className={`small-action-button deposit-acct-view-btn ${selectedAcctCategory === card.key ? 'active' : ''}`}
                          onClick={() => handleViewDetails(card)}
                        >
                          View Details
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="deposit-acct-table-actions">
                    <button
                      type="button"
                      className="small-action-button"
                      onClick={() => navigateTo(activeCat.createTarget, activeCat.createTitle)}
                    >
                      Create New
                    </button>
                  </div>
                </>
              )
            })()}

            <div className="table-scroll">
              <table className="document-table deposit-record-table deposit-acct-table">
                <thead>
                  <tr>
                    <th>Branch</th>
                    <th>Product Type</th>
                    <th>Account No</th>
                    <th>Account Name</th>
                    <th>Open Date</th>
                    <th>Account Status</th>
                    <th>Mode of Operation</th>
                  </tr>
                </thead>
                <tbody>
                  {accountRows.map((row) => (
                    <tr key={row.id}>
                      <td><input className="table-input" aria-label={`Branch row ${row.id}`} value={row.branch} onChange={(e) => setAccountRows((p) => p.map((r) => r.id === row.id ? { ...r, branch: e.target.value } : r))} /></td>
                      <td><input className="table-input" aria-label={`Product Type row ${row.id}`} value={row.productType} onChange={(e) => setAccountRows((p) => p.map((r) => r.id === row.id ? { ...r, productType: e.target.value } : r))} /></td>
                      <td><input className="table-input" aria-label={`Account No row ${row.id}`} value={row.accountNo} onChange={(e) => setAccountRows((p) => p.map((r) => r.id === row.id ? { ...r, accountNo: e.target.value } : r))} /></td>
                      <td><input className="table-input" aria-label={`Account Name row ${row.id}`} value={row.accountName} onChange={(e) => setAccountRows((p) => p.map((r) => r.id === row.id ? { ...r, accountName: e.target.value } : r))} /></td>
                      <td><input className="table-input" aria-label={`Open Date row ${row.id}`} type="date" value={row.openDate} onChange={(e) => setAccountRows((p) => p.map((r) => r.id === row.id ? { ...r, openDate: e.target.value } : r))} /></td>
                      <td><input className="table-input" aria-label={`Account Status row ${row.id}`} value={row.accountStatus} onChange={(e) => setAccountRows((p) => p.map((r) => r.id === row.id ? { ...r, accountStatus: e.target.value } : r))} /></td>
                      <td><input className="table-input" aria-label={`Mode of Operation row ${row.id}`} value={row.modeOfOperation} onChange={(e) => setAccountRows((p) => p.map((r) => r.id === row.id ? { ...r, modeOfOperation: e.target.value } : r))} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="deposit-overview-next-row">
              <button
                type="button"
                className="action-button primary"
                onClick={() => navigateTo('deposit-submodules', 'Deposit Module')}
              >
                NEXT
              </button>
            </div>
          </div>
        </section>
      ) : page === 'deposit-submodules' ? (
        <section className="work-area module-landing">
          <h1>Deposit Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {depositSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
                type="button"
                onClick={() => navigateTo(item.page, item.name)}
              >
                <strong>{item.name}</strong>
              </button>
            ))}
          </div>
        </section>
      ) : page === 'deposit-si-landing' ? (
        <section className="work-area module-landing">
          <h1>Standing Instructions Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {standingInstructionSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
                type="button"
                onClick={() => navigateTo(item.page, item.name)}
              >
                <strong>{item.name}</strong>
              </button>
            ))}
          </div>
        </section>
      ) : page === 'deposit-cheque-landing' ? (
        <section className="work-area module-landing">
          <h1>Cheque Book Module</h1>
          <p>Select a submodule to open its page.</p>
          <div className="module-box-grid">
            {chequeBookSubmodules.map((item) => (
              <button
                className="module-box"
                key={item.name}
                type="button"
                onClick={() => navigateTo(item.page, item.name)}
              >
                <strong>{item.name}</strong>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <>
          {activeModule.hasTabs && screen.tab !== false && (
            <nav className="tab-bar deposit-screen-nav" aria-label={`${activeModule.label} tabs`}>
              {activeModule.screens.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`tab-button ${screen.id === item.id ? 'active' : ''}`}
                  aria-current={screen.id === item.id ? 'page' : undefined}
                  onClick={() => navigateTo(item.id)}
                >
                  {item.title}
                </button>
              ))}
            </nav>
          )}
          <section className="work-area remaining-work-area deposit-screen-work-area">
            {notice && <div className="form-notice" role="status">{notice}</div>}
            <div className="form-content remaining-content deposit-content">
              {renderColumns(formColumns, 'deposit-primary-fields')}
              {tables.map(renderTable)}
              {screen.bottomColumns && renderColumns(screen.bottomColumns, 'deposit-bottom-fields')}
              {screen.dialogColumns && (
                <div className="deposit-lower-layout">
                  <section className="deposit-entry-panel" aria-label={`${screen.title} entry`}>
                    {renderColumns(screen.dialogColumns, 'deposit-dialog-fields')}
                    <div className="deposit-dialog-actions">
                      <button className="action-button secondary" type="button" onClick={save}>Submit</button>
                      <button className="action-button secondary" type="button" onClick={() => clearFields(screen.dialogFields)}>Cancel</button>
                    </div>
                  </section>
                  {screen.quickActions && (
                    <div className="deposit-quick-actions">
                      {screen.quickActions.map((label) => (
                        <button className="action-button secondary" type="button" key={label} onClick={() => setNotice(`${label} view requested.`)}>
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {screen.imagePanel && (
                <section className="deposit-image-panel" aria-label="Image Details">
                  <h2>Image Details</h2>
                </section>
              )}
              <div className="deposit-screen-actions">
                <button className="action-button secondary" type="button" onClick={acknowledge}>OK</button>
                {screen.signatureView && (
                  <button className="action-button secondary" type="button" onClick={() => setNotice('Signature View requested.')}>
                    Signature View
                  </button>
                )}
              </div>
            </div>
            {!screen.hideFooter && (
              <div className="form-footer">
                <div className="footer-left">
                  <button className="action-button primary" type="button" onClick={save}>Submit</button>
                  <button className="action-button secondary" type="button" onClick={cancel}>Cancel</button>
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default DepositModule
