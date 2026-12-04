export const ROW_VALIDATION_MESSAGE =
  'Please complete all mandatory fields in the current row before adding a new row.'

/**
 * Returns true if the table is empty or the last row has all mandatory keys filled.
 * When mandatoryKeys is omitted, checks that at least one non-id/non-sr field is filled.
 */
export function isLastRowComplete(rows, mandatoryKeys) {
  if (!Array.isArray(rows) || rows.length === 0) return true
  const lastRow = rows[rows.length - 1]
  if (!lastRow || typeof lastRow !== 'object') return false

  if (Array.isArray(mandatoryKeys) && mandatoryKeys.length > 0) {
    return mandatoryKeys.every((key) => String(lastRow[key] ?? '').trim().length > 0)
  }

  const candidateKeys = Object.keys(lastRow).filter((k) => k !== 'id' && k !== 'sr')
  if (candidateKeys.length === 0) return true
  return candidateKeys.some((key) => String(lastRow[key] ?? '').trim().length > 0)
}
