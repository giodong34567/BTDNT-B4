import { AttendanceRecord } from '../hooks/useAttendance'

export function downloadAttendanceCSV(records: AttendanceRecord[]) {
  const headers = ['MSSV', 'Ngày', 'Giờ', 'Timestamp']
  const csv = [
    headers.join(','),
    ...records.map((r) => [r.mssv, r.date, r.time, r.timestamp].join(',')),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', `attendance_${new Date().toISOString().split('T')[0]}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}


