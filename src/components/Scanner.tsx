import { useEffect, useRef } from 'react'
import { BrowserMultiFormatReader, Result } from '@zxing/library'

type ScannerProps = {
  onScan: (text: string) => void
  onError?: (message: string) => void
  isActive: boolean
}

export default function Scanner({ onScan, onError, isActive }: ScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const readerRef = useRef<BrowserMultiFormatReader | null>(null)

  useEffect(() => {
    async function start() {
      try {
        const reader = new BrowserMultiFormatReader()
        readerRef.current = reader
        const video = videoRef.current
        if (!video) return
        await reader.decodeFromVideoDevice(null, video, (result: Result | null, err?: Error) => {
          if (result) {
            onScan(result.getText())
          }
          if (err && !(err instanceof Error && err.name === 'NotFoundException')) {
            console.error(err)
          }
        })
      } catch (e) {
        console.error(e)
        onError?.('Không thể truy cập camera. Vui lòng cho phép quyền camera.')
      }
    }

    if (isActive) {
      start()
    }
    return () => {
      if (readerRef.current) {
        readerRef.current.reset()
        readerRef.current = null
      }
    }
  }, [isActive, onScan, onError])

  return (
    <div className="video-container">
      <video ref={videoRef} className="scanner-video" />
      {!isActive && (
        <div className="scanner-overlay">
          <div className="scanner-placeholder">
            <div className="scanner-icon">📷</div>
            <p>Nhấn "Bắt đầu quét" để điểm danh</p>
          </div>
        </div>
      )}
    </div>
  )
}


