export const customerSubmodules = [
  { name: 'Individual Customer Master', programName: 'AAIC', tableName: 'CD9001', page: 'customer-individual-basic' },
  { name: 'Corporate Customer Master', programName: 'AACC', tableName: 'CD9002', page: 'corporate-basic' },
  { name: 'CKYC Master', programName: 'AACKY', tableName: 'CD9003', page: 'kyc-basic' },
  { name: 'Re-KYC Master', programName: 'AARKY', tableName: 'CD9004', page: 'kyc-basic' },
  { name: 'TDS Updation', programName: 'AATDS', tableName: 'CD9005', page: 'tds-updation' },
  { name: 'Signature / Photo Master', programName: 'AASP', tableName: 'CD9006', page: 'tds-documents' },
  { name: 'Address & Contact Master', programName: 'AADC', tableName: 'CD9007', page: 'customer-individual-address' },
  { name: 'Related Details Master', programName: 'AARD', tableName: 'CD9008', page: 'customer-individual-basic' },
]

export const depositSubmodules = [
  { name: 'CASA Account Master', programName: 'AACASA', tableName: 'DM9001', page: 'deposit-casa-create' },
  { name: 'Deposit Account Master', programName: 'AADA', tableName: 'DM9002', page: 'deposit-td-create' },
  { name: 'Nomination Updation', programName: 'AANUPM', tableName: 'DM9003', page: 'deposit-td-nomination' },
  { name: 'Lien Master', programName: 'AALIEN', tableName: 'DM9004', page: 'deposit-lien-master' },
  { name: 'FD Receipt Printing', programName: 'FDRCPRN', tableName: 'DM9005', page: 'deposit-td-details' },
  { name: 'Passbook Printing', programName: 'PBPRN', tableName: 'DM9006', page: 'deposit-casa-create' },
  { name: 'TDS Projection', programName: 'AATDSUP', tableName: 'DM9007', page: 'deposit-td-details' },
]

export const allSubmodules = [
  ...customerSubmodules,
  ...depositSubmodules,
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
