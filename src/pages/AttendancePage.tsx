import { useState } from 'react'
import Scanner from '../components/Scanner'
import AttendanceList from '../components/AttendanceList'
import { useAttendance } from '../hooks/useAttendance'
import { downloadAttendanceCSV } from '../utils/csv'

export default function AttendancePage() {
  const { records, lastScanned, add, reset } = useAttendance()
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  function handleScan(text: string) {
    if (!text) return
    if (text.startsWith('ATTEND:')) {
      const mssv = text.replace('ATTEND:', '').trim()
      if (mssv) {
        add(mssv)
        setSuccess(`Điểm danh thành công: ${mssv}`)
        setTimeout(() => setSuccess(null), 2500)
        setIsScanning(false)
        return
      }
      setError('Mã QR không hợp lệ: thiếu MSSV')
    } else {
      setError('Mã QR không hợp lệ: phải bắt đầu bằng "ATTEND:"')
    }
  }

  function onExport() {
    if (records.length === 0) {
      setError('Không có dữ liệu để xuất')
      return
    }
    downloadAttendanceCSV(records)
    setSuccess('Xuất CSV thành công')
    setTimeout(() => setSuccess(null), 2000)
  }

  function onReset() {
    if (confirm('Bạn có chắc muốn xóa tất cả lịch sử điểm danh?')) {
      reset()
      setSuccess('Đã xóa tất cả lịch sử điểm danh')
      setTimeout(() => setSuccess(null), 2000)
    }
  }

  return (
    <div className="container">
      <h1>QR Attendance - Điểm danh bằng QR</h1>

      <div className="scanner-section">
        <Scanner isActive={isScanning} onScan={handleScan} onError={setError} />
        <div className="scanner-controls">
          {!isScanning ? (
            <button className="primary" onClick={() => { setError(null); setSuccess(null); setIsScanning(true) }}>Bắt đầu quét QR</button>
          ) : (
            <button className="danger" onClick={() => setIsScanning(false)}>Dừng quét</button>
          )}
        </div>
      </div>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      {lastScanned && (
        <div className="last-scanned">
          <strong>Vừa quét:</strong> {lastScanned}
        </div>
      )}

      <div className="attendance-section">
        <div className="section-header">
          <h2>Lịch sử điểm danh ({records.length})</h2>
          <div className="section-actions">
            <button className="secondary" onClick={onExport} disabled={records.length === 0}>Xuất CSV</button>
            <button className="danger" onClick={onReset} disabled={records.length === 0}>Reset</button>
          </div>
        </div>
        <AttendanceList records={records} />
      </div>

      <div className="instructions">
        <h3>Hướng dẫn sử dụng:</h3>
        <ul>
          <li>Mã QR phải có định dạng: <code>ATTEND:MSSV</code></li>
          <li>Ví dụ: <code>ATTEND:20112345</code></li>
          <li>Cho phép quyền truy cập camera khi được yêu cầu</li>
          <li>Xuất CSV để lưu trữ dữ liệu điểm danh</li>
        </ul>
      </div>
    </div>
  )
}


