# QR Attendance (React + Vite + TypeScript + Capacitor)

Ứng dụng điểm danh bằng cách quét QR code định dạng `ATTEND:<MSSV>`.

## Tính năng
- Quét QR bằng camera (web/mobile) với `@zxing/library`
- Lưu lịch sử điểm danh vào localStorage: MSSV, ngày, giờ, ISO timestamp
- Hiển thị danh sách điểm danh (mới nhất trước)
- Xuất lịch sử ra CSV
- Reset/xoá toàn bộ lịch sử

## Cấu trúc chính
- `src/pages/AttendancePage.tsx`: Trang chính ghép các thành phần
- `src/components/Scanner.tsx`: Thành phần camera + quét QR
- `src/components/AttendanceList.tsx`: Danh sách lịch sử
- `src/hooks/useAttendance.ts`: State + localStorage
- `src/utils/csv.ts`: Xuất CSV
- `src/App.tsx`: Mount `AttendancePage`

## Cài đặt
```bash
npm install
```

## Chạy web (dev)
```bash
npm run dev
```
Mở trình duyệt: http://localhost:5173

- Dùng trên điện thoại trong LAN:
  - Chạy: `npm run dev -- --host`
  - Truy cập: `http://IP_MAY_TINH:5173`
  - Lưu ý: Trình duyệt di động chỉ cho camera trên HTTPS; địa chỉ LAN không phải localhost có thể bị chặn quyền camera. Nếu gặp vấn đề, dùng bản app Capacitor.

## Build web
```bash
npm run build
npm run preview
```

## Capacitor (Android/iOS)
Đã cấu hình `capacitor.config.ts` (`webDir: dist`).

1) Đồng bộ web vào native
```bash
npm run build
npm run cap:sync
```

2) Android (lần đầu cần tạo project Android)
```bash
npm run cap:add:android   # chỉ chạy lần đầu
npm run cap:open:android  # mở Android Studio rồi Run trên máy thật
```

3) iOS (trên macOS)
```bash
npm run cap:add:ios       # chỉ chạy lần đầu
npm run cap:open:ios      # mở Xcode rồi Run trên iPhone thật
```

## Định dạng QR
- Bắt buộc: `ATTEND:<MSSV>`
- Ví dụ: `ATTEND:20112345`
- Có thể dùng bất kỳ QR generator để tạo chuỗi trên rồi quét.

## Cách sử dụng
1. Mở ứng dụng và nhấn “Bắt đầu quét QR”, cho phép quyền camera
2. Đưa mã QR đúng định dạng vào khung camera
3. Khi quét thành công, lịch sử sẽ hiển thị MSSV, ngày, giờ
4. Dùng “Xuất CSV” để tải dữ liệu; “Reset” để xoá toàn bộ lịch sử

## Scripts hữu ích
- `npm run dev`: chạy dev server Vite
- `npm run build`: build web vào `dist`
- `npm run preview`: preview build
- `npm run cap:sync`: đồng bộ web vào dự án native
- `npm run cap:add:android` / `npm run cap:add:ios`: tạo project native
- `npm run cap:open:android` / `npm run cap:open:ios`: mở IDE native

## Ghi chú & khắc phục sự cố
- Quyền camera: đảm bảo cho phép trên trình duyệt/thiết bị
- HTTPS: một số trình duyệt chỉ cấp quyền camera trên HTTPS (localhost được coi là an toàn)
- Ánh sáng/tiêu cự: cần đủ sáng và giữ QR trong khung để nhận diện nhanh
