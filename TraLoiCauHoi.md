# BÁO CÁO TRẢ LỜI CÂU HỎI LÝ THUYẾT REACT BASICS
**Sinh viên thực hiện:** Nguyễn Văn Minh  
**Mã số sinh viên:** 2251061999  
**Lớp:** K64-CNTT-2  
**Học phần:** Lập trình Web nâng cao - FIT TLU  

---

## 📁 TIER 0 — Component đầu tiên

### Câu hỏi 1: File `.jsx` khác gì file `.js`?
* **Trả lời:** 
  * File `.js` là file JavaScript thuần túy, chỉ chứa mã code JavaScript tiêu chuẩn được trình duyệt đọc trực tiếp.
  * File `.jsx` (JavaScript XML) là file JavaScript mở rộng cho phép viết trực tiếp các thẻ giống HTML bên trong code JavaScript (ví dụ: `return <h1>Hello</h1>`). Trình duyệt không thể chạy trực tiếp file `.jsx`, mà nó cần phải được biên dịch qua các công cụ như Babel/Esbuild (trong Vite) thành các hàm JavaScript thuần (`React.createElement` hoặc `_jsx`) trước khi chạy.

### Câu hỏi 2: Tại sao phải viết `export default App` ở cuối file?
* **Trả lời:**
  * Trong cơ chế Module của JavaScript (ES6 Modules), mỗi file được coi là một không gian độc lập.
  * Để các file khác (chẳng hạn như `main.jsx`) có thể import và sử dụng component `App` này, ta bắt buộc phải xuất (export) nó ra.
  * `export default` dùng để định nghĩa đây là export chính/mặc định của file này. Nhờ đó khi file khác import, họ chỉ cần viết `import App from "./App"` mà không cần dấu ngoặc nhọn `{ App }` và có thể đặt tên bất kỳ khi import.

### Câu hỏi 3: Thử xóa dòng `export default` ở cuối file đi -> chuyện gì xảy ra?
* **Trả lời:**
  * Hệ thống sẽ báo lỗi biên dịch ngay lập tức (Compile Error).
  * Cụ thể, file `main.jsx` (nơi import `App`) sẽ báo lỗi dạng: `"requested module does not provide an export named 'default'"` (Module được yêu cầu không cung cấp xuất mặc định), vì `main.jsx` cố tình import `App` dưới dạng mặc định từ một file không hề export cái gì. Ứng dụng React sẽ bị crash và không thể hiển thị giao diện.

---

## 📁 TIER 1 — Luồng hoạt động của React

### Câu hỏi 1: Tại sao component chỉ render 1 lần duy nhất trong ví dụ `LifecycleDemo.jsx`?
* **Trả lời:**
  * Component trong React chỉ được gọi lại (re-render) khi có một trong các yếu tố sau thay đổi:
    1. Trạng thái nội bộ của component thay đổi (gọi hàm cập nhật state của `useState`).
    2. Props truyền từ component cha xuống thay đổi.
    3. Component cha của nó bị re-render.
  * Trong ví dụ `LifecycleDemo.jsx`, component này không hề định nghĩa state nào, không nhận bất kỳ props nào thay đổi, và component cha của nó cũng không thay đổi trạng thái. Do đó, React chỉ chạy hàm `LifecycleDemo()` đúng một lần duy nhất lúc đưa component lên màn hình (mount).

### Câu hỏi 2: Khi nào component sẽ render lại (re-render)?
* **Trả lời:**
  * Component sẽ được React gọi chạy lại (re-render) trong 3 trường hợp chính:
    1. **Khi gọi hàm thay đổi State (gọi `setSomething` từ `useState`)**: Đây là lý do phổ biến nhất. Khi state thay đổi, React nhận biết được và chạy lại component để tính toán giao diện JSX mới.
    2. **Khi nhận Props mới**: Khi component cha truyền dữ liệu props mới xuống cho component con, component con sẽ tự động re-render để cập nhật thông tin mới.
    3. **Khi Component cha bị re-render**: Theo mặc định của React, khi một component cha bị re-render thì toàn bộ các component con nằm bên trong nó cũng sẽ bị re-render theo (trừ khi sử dụng các kỹ thuật tối ưu nâng cao như `React.memo`).
