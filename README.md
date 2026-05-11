# English Easier - Ứng dụng học Tiếng Anh

Ứng dụng web học tiếng Anh thông qua flashcard, được xây dựng bằng React + TypeScript + Vite.

## Tính năng

### 📚 Flashcard System
- Tạo và quản lý các bộ flashcard theo chủ đề
- Thêm từ vựng tiếng Anh kèm nghĩa tiếng Việt
- Tổ chức các bộ flashcard vào thư mục
- Tùy chỉnh màu sắc và biểu tượng cho mỗi bộ

### 🎯 Đa dạng chế độ học
- **Lật thẻ**: Xem từ và tự kiểm tra bằng cách lật thẻ
- **Trắc nghiệm**: Chọn đáp án đúng trong 4 lựa chọn
- **Điền từ (Anh → Việt)**: Gõ nghĩa tiếng Việt
- **Điền từ (Việt → Anh)**: Gõ từ tiếng Anh

### 🍅 Pomodoro Timer
- Timer tập trung học tập theo kỹ thuật Pomodoro
- Tùy chỉnh thời gian làm việc và nghỉ ngơi
- Thống kê thời gian tập trung

### 🏆 Hệ thống xếp hạng
- Tích điểm qua việc học tập
- 6 cấp bậc: Người mới → Học viên → Trung cấp → Thành thạo → Chuyên gia → Bậc thầy
- Bảng xếp hạng tuần và tổng thể
- Hệ thống thành tích

### 👤 Tài khoản người dùng
- Đăng ký / Đăng nhập
- Lưu trữ dữ liệu cục bộ
- Hồ sơ cá nhân với thống kê

## Cài đặt

1. Clone repository
2. Cài đặt dependencies:
```bash
npm install
```

3. Chạy development server:
```bash
npm run dev
```

4. Build cho production:
```bash
npm run build
```

## Công nghệ sử dụng

- **React 18** - UI Framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Router** - Routing
- **Lucide React** - Icons
- **Supabase** - Backend (optional)

## Deploy lên Vercel

1. Push code lên GitHub
2. Kết nối repository với Vercel
3. Vercel sẽ tự động detect Vite project và deploy

## Cấu trúc thư mục

```
src/
├── components/     # Các component dùng chung
├── pages/          # Các trang của ứng dụng
├── stores/         # Zustand stores
├── types/          # TypeScript type definitions
├── utils/          # Utility functions & constants
├── lib/            # External library configs
├── App.tsx         # Main App component
├── main.tsx        # Entry point
└── index.css       # Global styles
```

## Demo Mode

Ứng dụng hiện hoạt động ở chế độ demo với local storage. Để sử dụng với Supabase backend:

1. Tạo project trên [Supabase](https://supabase.com)
2. Copy `.env.example` thành `.env`
3. Điền thông tin Supabase URL và Anon Key

## Tích hợp Theme + i18n + Import từ vựng hàng loạt

### 1. Theme (Dark/Light)
- Theme được quản lý qua `src/theme/ThemeProvider.tsx`
- Trạng thái được lưu trong `localStorage` với key: `englisheasier-theme`
- Biến màu dùng trong `src/index.css` thông qua `:root[data-theme='light'|'dark']`
- Nút đổi theme nằm trong `src/components/GlobalPreferences.tsx` (hiển thị toàn cục)

### 2. i18n (vi/en/zh)
- Provider: `src/i18n/I18nProvider.tsx`
- Language files:
  - `src/i18n/locales/vi.ts` (mặc định)
  - `src/i18n/locales/en.ts`
  - `src/i18n/locales/zh.ts`
- Dùng hook `useI18n()`:
```tsx
const { t } = useI18n();
return <h1>{t('createSet.title')}</h1>;
```
- Thêm ngôn ngữ mới:
  1. Tạo file locale mới trong `src/i18n/locales`
  2. Đăng ký locale trong `I18nProvider.tsx`
  3. Thêm option chọn ngôn ngữ trong `GlobalPreferences.tsx`

### 3. Tạo flashcard bằng nhập hàng loạt
- Parser: `src/utils/vocabularyParser.ts`
- Trang tạo bộ mới: `src/pages/CreateSetPage.tsx`
- Định dạng nhập:
```txt
eng:viet
eng:viet
eng:viet
```
- Parser hỗ trợ:
  - Tự động trim khoảng trắng
  - Bỏ qua dòng rỗng/dòng lỗi
  - Giữ nguyên phần nghĩa kể cả khi có thêm dấu `:`
  - Xem trước danh sách hợp lệ trước khi lưu

## License

MIT License
