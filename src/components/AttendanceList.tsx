import { AttendanceRecord } from '../hooks/useAttendance'

type AttendanceListProps = {
  records: AttendanceRecord[]
}

export default function AttendanceList({ records }: AttendanceListProps) {
  if (records.length === 0) {
    return <div className="empty">Chưa có lịch sử điểm danh nào</div>
  }

  return (
    <div className="attendance-list">
      {records.map((record) => (
        <div key={record.id} className="attendance-item">
          <div className="attendance-info">
            <div className="mssv">{record.mssv}</div>
            <div className="datetime">
              <span className="date">{record.date}</span>
              <span className="time">{record.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}


