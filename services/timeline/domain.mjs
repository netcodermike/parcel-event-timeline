export async function operation({ parcel, scans }, log) {
  const { history } = await log({ parcel, scans })
  const sequence = history.map(scan => scan.status)
  const firstScanAt = history[0]?.at ?? null
  const lastScanAt = history.at(-1)?.at ?? null
  const latestStatuses = [...new Set(history.filter(scan => scan.at === lastScanAt).map(scan => scan.status))]
  return {
    parcel, events: history.length, current: sequence.at(-1) ?? 'unknown', sequence, history,
    firstScanAt, lastScanAt, latestStatuses,
  }
}
