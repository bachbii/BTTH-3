import React from "react";

// Component hien thi thong tin sinh vien o dau trang
function Header() {
  return (
    <header className="student-header">
      <div className="header-container">
        <div className="school-logo">
          <h2>FIT - TLU</h2>
          <p>Khoa Công Nghệ Thông Tin</p>
          <p>Đại học Thủy Lợi</p>
        </div>
        <div className="project-title">
          <h1>BÀI TẬP THỰC HÀNH REACTJS BASICS</h1>
          <p className="subtitle">Học phần: Lập trình Web nâng cao - Bộ bài tập từ Tier 0 đến Tier 7</p>
        </div>
        <div className="student-info">
          <p><strong>Sinh viên:</strong> Nguyễn Văn Minh</p>
          <p><strong>Mã SV:</strong> 2251061999</p>
          <p><strong>Lớp:</strong> K64-CNTT-2</p>
          <span className="badge-status">Đã hoàn thành 100%</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
