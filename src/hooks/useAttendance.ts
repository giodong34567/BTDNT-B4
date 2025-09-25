import { useCallback, useEffect, useState } from 'react'

export type AttendanceRecord = {
  id: string
  mssv: string
  timestamp: string
  date: string
  time: string
}

const STORAGE_KEY = 'attendance_records'

export function useAttendance() {
  const [records, setRecords] = useState<AttendanceRecord[]>([])
  const [lastScanned, setLastScanned] = useState<string | null>(null)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as AttendanceRecord[]
        setRecords(parsed.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()))
      }
    } catch (e) {
      console.error('Error loading attendance records:', e)
    }
  }, [])

  const save = useCallback((next: AttendanceRecord[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setRecords(next.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()))
    } catch (e) {
      console.error('Error saving attendance records:', e)
    }
  }, [])

  const add = useCallback((mssv: string) => {
    const now = new Date()
    const record: AttendanceRecord = {
      id: `${mssv}_${now.getTime()}`,
      mssv,
      timestamp: now.toISOString(),
      date: now.toLocaleDateString('vi-VN'),
      time: now.toLocaleTimeString('vi-VN'),
    }
    const next = [record, ...records]
    save(next)
    setLastScanned(mssv)
  }, [records, save])

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setRecords([])
  }, [])

  return { records, lastScanned, add, reset }
}


