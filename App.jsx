import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import UserCard from "./components/UserCard";
import PriceTag from "./components/PriceTag";
import TodoApp from "./components/TodoApp";
import "./App.css";

// ==========================================
// TIER 0: COMPONENT ĐẦU TIÊN
// ==========================================
function UserProfile() {
  return (
    <div className="profile-container">
      <h3>Bài 1: Hồ sơ cá nhân (UserProfile)</h3>
      <div className="profile">
        <h1>Hồ sơ cá nhân</h1>
        <img 
          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=60" 
          alt="Ảnh đại diện" 
          className="profile-avatar"
        />
        <table className="profile-table">
          <tbody>
            <tr>
              <td>Họ tên:</td>
              <td>Nguyễn Văn Minh</td>
            </tr>
            <tr>
              <td>Email:</td>
              <td>minh@example.com</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductInfo() {
  return (
    <div className="product-container">
      <h3>Bài 2: Thông tin sản phẩm (ProductInfo)</h3>
      <div className="product">
        <h2>iPhone 15 Pro Max</h2>
        <p className="price">29.990.000đ</p>
        <ul className="spec-list">
          <li>Màn hình: 6.7 inch, Super Retina XDR</li>
          <li>Camera: Chính 48MP, 5x Telephoto</li>
          <li>Pin: 4441 mAh, sạc nhanh 20W</li>
        </ul>
        <button className="btn-buy-now" onClick={() => alert("Cảm ơn bạn đã mua iPhone 15 Pro Max!")}>
          Mua ngay
        </button>
      </div>
    </div>
  );
}

function Tier0() {
  return (
    <div className="tier-content">
      <div className="tier-header">
        <h2>Tier 0 — Component đầu tiên (Làm quen cú pháp JSX)</h2>
        <p>Mục tiêu: Đưa HTML thuần về cú pháp React (đóng thẻ, className, htmlFor...)</p>
      </div>
      <div className="tier-body grid-2">
        <UserProfile />
        <ProductInfo />
      </div>
    </div>
  );
}

// ==========================================
// TIER 1: HIỂU LUỒNG REACT
// ==========================================
function LifecycleDemo() {
  console.log("1️⃣ Component LifecycleDemo được gọi (render)!");
  return (
    <div className="card-box demo-box">
      <h3>Bài 1.1: Lifecycle Demo</h3>
      <p className="highlight-text">Mở Console (F12) để xem nhật ký log mỗi khi component này chạy.</p>
      <p>Component này không đổi dữ liệu nên chỉ render lần đầu tiên khi được hiển thị (mount).</p>
    </div>
  );
}

function BadCounter() {
  let count = 0;
  const handleClick = () => {
    count = count + 1;
    console.log("BadCounter - Giá trị count tăng lên:", count);
  };
  return (
    <div className="card-box error-box">
      <h3>Bài 1.2a: Counter dùng biến thường</h3>
      <p className="counter-val">Bộ đếm hiện tại: <strong style={{color: "red"}}>{count}</strong></p>
      <button className="btn btn-danger" onClick={handleClick}>Tăng (+1)</button>
      <p className="note-error">⚠️ Nhấn nút {"->"} log console tăng nhưng số trên màn hình đứng im.</p>
    </div>
  );
}

function GoodCounter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    console.log("GoodCounter - Đã gọi setCount, count = ", count + 1);
  };
  return (
    <div className="card-box success-box">
      <h3>Bài 1.2b: Counter dùng useState</h3>
      <p className="counter-val">Bộ đếm hiện tại: <strong style={{color: "green"}}>{count}</strong></p>
      <button className="btn btn-success" onClick={handleClick}>Tăng (+1)</button>
      <p className="note-success">✅ Nhấn nút {"->"} Giao diện thay đổi ngay lập tức.</p>
    </div>
  );
}

function FlowDemo() {
  const [step, setStep] = useState(1);
  console.log(`🔄 Component FlowDemo render! Bước hiện tại: ${step}`);
  return (
    <div className="card-box full-width">
      <h3>Bài 1.3: Luồng hoạt động (Flow Demo)</h3>
      <p>Nhấp các nút bên dưới để đổi trạng thái state và xem re-render:</p>
      <div className="btn-group">
        <button className="btn btn-primary" onClick={() => setStep(step < 4 ? step + 1 : 4)} disabled={step === 4}>
          Bước tiếp theo →
        </button>
        <button className="btn btn-secondary" onClick={() => setStep(1)} disabled={step === 1}>
          Quay lại đầu
        </button>
      </div>
      <div className="step-indicator">
        <div className={`step-node ${step === 1 ? "active" : ""}`}>1</div>
        <div className={`step-node ${step === 2 ? "active" : ""}`}>2</div>
        <div className={`step-node ${step === 3 ? "active" : ""}`}>3</div>
        <div className={`step-node ${step === 4 ? "active" : ""}`}>4</div>
      </div>
      <div className="step-content-box">
        {step === 1 && <p>👋 <strong>Bước 1:</strong> Chào bạn đến với bài học React!</p>}
        {step === 2 && <p>📖 <strong>Bước 2:</strong> Học cách viết JSX và truyền dữ liệu.</p>}
        {step === 3 && <p>🎯 <strong>Bước 3:</strong> Tìm hiểu về useState để lưu trạng thái động.</p>}
        {step === 4 && <p>🎉 <strong>Bước 4:</strong> Hoàn thành lý thuyết luồng hoạt động!</p>}
      </div>
    </div>
  );
}

function Tier1() {
  return (
    <div className="tier-content">
      <div className="tier-header">
        <h2>Tier 1 — Luồng hoạt động của React</h2>
      </div>
      <div className="tier-body">
        <LifecycleDemo />
        <div className="grid-2">
          <BadCounter />
          <GoodCounter />
        </div>
        <FlowDemo />
      </div>
    </div>
  );
}

// ==========================================
// TIER 2: BIẾN TRONG JSX
// ==========================================
function Tier2() {
  const [name] = useState("Nguyễn Văn Minh");
  const [age] = useState(20);
  const [hometown] = useState("Hà Nội");
  const [weight, setWeight] = useState(65);
  const [height, setHeight] = useState(1.72);
  const bmi = (weight / (height * height)).toFixed(2);
  
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Chào buổi sáng 🌅";
    if (hours < 18) return "Chào buổi chiều ☀️";
    return "Chào buổi tối 🌙";
  };

  const [isOnline, setIsOnline] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [stock, setStock] = useState(5);

  const [products] = useState([
    { id: 1, name: "Ốp lưng iPhone 15", price: 150000 },
    { id: 2, name: "Tai nghe Bluetooth Hoco", price: 350000 },
    { id: 3, name: "Bàn phím cơ Akko", price: 1250000 },
    { id: 4, name: "Chuột Gaming Logitech G102", price: 450000 },
    { id: 5, name: "Màn hình Dell UltraSharp", price: 6800000 }
  ]);

  const totalPrice = products.reduce((sum, prod) => sum + prod.price, 0);

  return (
    <div className="tier-content">
      <div className="tier-header">
        <h2>Tier 2 — Biến trong JSX (Đưa dữ liệu vào giao diện)</h2>
      </div>
      <div className="tier-body">
        <div className="grid-2">
          <div className="card-box">
            <h3>Thử thách 2.1: Hiển thị biến & BMI</h3>
            <p><strong>Lời chào:</strong> {getGreeting()}</p>
            <p><strong>Thông tin:</strong> {name} - {age} tuổi - Quê: {hometown}</p>
            <div className="bmi-calc">
              <div className="input-row">
                <label>Cân nặng (kg): </label>
                <input type="number" value={weight} onChange={(e) => setWeight(parseFloat(e.target.value) || 0)} />
                <label>Chiều cao (m): </label>
                <input type="number" step="0.01" value={height} onChange={(e) => setHeight(parseFloat(e.target.value) || 1)} />
              </div>
              <p>Chỉ số BMI: <strong>{bmi}</strong> ({bmi < 18.5 ? "Gầy" : bmi < 24.9 ? "Bình thường" : "Thừa cân"})</p>
            </div>
          </div>
          <div className="card-box">
            <h3>Thử thách 2.2: Hiện có điều kiện</h3>
            <p>Online: <button className="btn-small" onClick={() => setIsOnline(!isOnline)}>{isOnline ? "🟢 Online" : "🔴 Offline"}</button></p>
            <button className="btn btn-secondary" onClick={() => setIsLoggedIn(!isLoggedIn)}>{isLoggedIn ? "Đăng xuất" : "Đăng nhập"}</button>
            {isLoggedIn && <div className="nav-menu">Trang chủ | Cài đặt | Hồ sơ</div>}
            <p>Kho hàng: <strong>{stock}</strong> sản phẩm</p>
            <button className="btn-small" onClick={() => setStock(0)}>Giả lập hết hàng</button>
            <button className="btn-small" onClick={() => setStock(5)}>Giả lập nhập hàng</button>
            {stock === 0 ? <p className="badge badge-error">❌ Hết hàng</p> : <p className="badge badge-success">📦 Còn hàng</p>}
          </div>
        </div>
        <div className="card-box full-width">
          <h3>Thử thách 2.3: Render danh sách</h3>
          <table className="student-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Sản phẩm</th>
                <th>Giá</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, idx) => (
                <tr key={p.id}>
                  <td>{idx + 1}</td>
                  <td>{p.name}</td>
                  <td style={{ color: p.price > 1000000 ? "red" : "black", fontWeight: p.price > 1000000 ? "bold" : "normal" }}>
                    {p.price.toLocaleString()}đ
                  </td>
                </tr>
              ))}
              <tr style={{ background: "#eaeaea", fontWeight: "bold" }}>
                <td colSpan="2">Tổng cộng:</td>
                <td style={{ color: "blue" }}>{totalPrice.toLocaleString()}đ</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TIER 3: CHIA COMPONENT VÀ PROPS
// ==========================================
function Tier3() {
  const products = [
    { id: 1, name: "iPhone 15", price: "25.000.000", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&auto=format&fit=crop&q=60" },
    { id: 2, name: "Samsung Galaxy S24", price: "22.000.000", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200&auto=format&fit=crop&q=60" },
    { id: 3, name: "Xiaomi 14 Pro", price: "15.000.000", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&auto=format&fit=crop&q=60" }
  ];
  const users = [
    { id: 1, name: "Trần Thu Hà", email: "ha.tran@example.com", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=60" },
    { id: 2, name: "Phạm Quốc Anh", email: "anh.pham@example.com", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=60" },
    { id: 3, name: "Lê Mỹ Linh", email: "linh.le@example.com", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=60" }
  ];
  const priceDeals = [
    { id: 1, originalPrice: 1200000, salePrice: 890000 },
    { id: 2, originalPrice: 500000, salePrice: 450000 },
    { id: 3, originalPrice: 3500000, salePrice: 2190000 }
  ];

  return (
    <div className="tier-content">
      <div className="tier-header">
        <h2>Tier 3 — Chia Component & Props</h2>
      </div>
      <div className="tier-body">
        <div className="card-box full-width">
          <h3>Bài tập 1 & 2: Component ProductCard</h3>
          <div className="products-grid">
            {products.map((p) => <ProductCard key={p.id} name={p.name} price={p.price} image={p.image} />)}
          </div>
        </div>
        <div className="grid-2">
          <div className="card-box">
            <h3>Thử thách 3.3a: UserCard Component</h3>
            <div className="user-cards-container">
              {users.map((u) => <UserCard key={u.id} name={u.name} email={u.email} avatar={u.avatar} />)}
            </div>
          </div>
          <div className="card-box">
            <h3>Thử thách 3.3b: PriceTag Component</h3>
            <div className="price-tags-demo">
              {priceDeals.map((d) => (
                <div key={d.id} className="price-tag-wrapper">
                  <span>Sản phẩm #{d.id}:</span>
                  <PriceTag originalPrice={d.originalPrice} salePrice={d.salePrice} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TIER 4: USESTATE CƠ BẢN
// ==========================================
function Tier4() {
  const [count, setCount] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [accordionOpen, setAccordionOpen] = useState(false);
  const [isLightOn, setIsLightOn] = useState(false);

  // Form states
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regAge, setRegAge] = useState("");
  const [isStudent, setIsStudent] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    if (!regName || !regEmail || !regAge) {
      alert("Hãy nhập đầy đủ thông tin!");
      return;
    }
    if (!regEmail.includes("@")) {
      alert("Email thiếu ký tự @!");
      return;
    }
    const ageNum = parseInt(regAge);
    if (isNaN(ageNum) || ageNum <= 0 || ageNum >= 100) {
      alert("Tuổi phải từ 1 đến 99!");
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <div className="tier-content">
      <div className="tier-header">
        <h2>Tier 4 — useState cơ bản</h2>
      </div>
      <div className="tier-body grid-2">
        <div className="card-box">
          <h3>Bài 4.1: State Số (Counter)</h3>
          <p className="counter-val" style={{ color: count > 0 ? "green" : count < 0 ? "red" : "black", fontWeight: "bold" }}>
            Số đếm: {count}
          </p>
          <div className="btn-group" style={{justifyContent: "center"}}>
            <button className="btn btn-primary" onClick={() => setCount(count + 1)}>+1</button>
            <button className="btn btn-primary" onClick={() => setCount(count - 1)}>-1</button>
            <button className="btn btn-secondary" onClick={() => setCount(count + 5)}>+5</button>
            <button className="btn btn-secondary" onClick={() => setCount(0)}>Reset</button>
          </div>
        </div>
        <div className="card-box">
          <h3>Bài 4.2: State Chuỗi (Input)</h3>
          <input className="form-control" value={inputVal} onChange={(e) => setInputVal(e.target.value.slice(0, 100))} placeholder="Nhập email..." />
          <p className="char-counter text-right">{inputVal.length}/100 ký tự</p>
          {inputVal && <p>{inputVal.includes("@") ? "✓ Email hợp lệ" : "✗ Email thiếu @"}</p>}
        </div>
        <div className="card-box">
          <h3>Bài 4.3: State Boolean (Toggle)</h3>
          <button className="btn btn-primary" onClick={() => setIsVisible(!isVisible)}>{isVisible ? "Ẩn" : "Hiện"} hộp tin</button>
          {isVisible && <div className="alert alert-info">Tin nhắn Toggle!</div>}
          <div className="accordion">
            <div className="accordion-header" onClick={() => setAccordionOpen(!accordionOpen)}>
              {accordionOpen ? "▼" : "▶"} Nhấp xem chi tiết
            </div>
            {accordionOpen && <div className="accordion-content">Bài học useState Boolean dùng để Toggle.</div>}
          </div>
          <div className="text-center">
            <span style={{fontSize: "30px"}}>{isLightOn ? "💡" : "⚫"}</span>
            <button className="btn-small" onClick={() => setIsLightOn(!isLightOn)}>Bật/Tắt đèn</button>
          </div>
        </div>
        <div className="card-box">
          <h3>Bài 4.4: Form đăng ký thành viên</h3>
          {!isSubmitted ? (
            <form onSubmit={handleRegister} className="student-form">
              <input className="form-control" value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="Họ tên" style={{marginBottom: "5px"}} />
              <input className="form-control" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="Email" style={{marginBottom: "5px"}} />
              <input className="form-control" type="number" value={regAge} onChange={(e) => setRegAge(e.target.value)} placeholder="Tuổi" style={{marginBottom: "5px"}} />
              <div className="form-group-checkbox">
                <input type="checkbox" id="studentCheck" checked={isStudent} onChange={(e) => setIsStudent(e.target.checked)} />
                <label htmlFor="studentCheck">Là sinh viên Thủy Lợi</label>
              </div>
              <button type="submit" className="btn btn-success" style={{width: "100%"}}>Đăng ký</button>
            </form>
          ) : (
            <div className="registration-success">
              <h4>✅ Đăng ký thành công!</h4>
              <p>Chào mừng {regName} ({regAge} tuổi) - {isStudent ? "Sinh viên TLU" : "Khác"}</p>
              <button className="btn btn-secondary" onClick={() => setIsSubmitted(false)}>Đăng ký lại</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TIER 5: XỬ LÝ SỰ KIỆN (EVENTS)
// ==========================================
function Tier5() {
  const [randomBgColor, setRandomBgColor] = useState("#f0f0f0");
  const [btnClicks, setBtnClicks] = useState({ btnA: 0, btnB: 0 });
  const [isLiked, setIsLiked] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [emailError, setEmailError] = useState("");
  const [wordCountText, setWordCountText] = useState("");
  
  // Game doan phim & keyboard
  const keysList = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const [targetKey, setTargetKey] = useState("A");
  const [gameResult, setGameResult] = useState("Click khung để bắt đầu chơi!");
  const [boxPos, setBoxPos] = useState({ x: 50, y: 50 });
  const [ctrlDBg, setCtrlDBg] = useState(false);

  // Form submit
  const [formEmail, setFormEmail] = useState("");
  const [formPass, setFormPass] = useState("");
  const [formConfirmPass, setFormConfirmPass] = useState("");
  const [errors, setErrors] = useState({ email: "", pass: "", confirm: "" });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleRandomColor = () => {
    const colors = ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7", "#a29bfe"];
    setRandomBgColor(colors[Math.floor(Math.random() * colors.length)]);
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmailInput(val);
    setEmailError(val && !val.includes("@") ? "Email thiếu kí tự @!" : "");
  };

  const handleKeyDownArea = (e) => {
    const pressedKey = e.key.toUpperCase();
    if (keysList.includes(pressedKey)) {
      if (pressedKey === targetKey) {
        setGameResult(`🎉 Đúng! Đã bấm [${pressedKey}].`);
        setTargetKey(keysList[Math.floor(Math.random() * keysList.length)]);
      } else {
        setGameResult(`❌ Sai! Bạn bấm [${pressedKey}], tìm phím [${targetKey}].`);
      }
    }

    const step = 10;
    if (e.key === "ArrowUp") { e.preventDefault(); setBoxPos(p => ({ ...p, y: Math.max(0, p.y - step) })); }
    if (e.key === "ArrowDown") { e.preventDefault(); setBoxPos(p => ({ ...p, y: Math.min(180, p.y + step) })); }
    if (e.key === "ArrowLeft") { e.preventDefault(); setBoxPos(p => ({ ...p, x: Math.max(0, p.x - step) })); }
    if (e.key === "ArrowRight") { e.preventDefault(); setBoxPos(p => ({ ...p, x: Math.min(230, p.x + step) })); }

    if (e.ctrlKey && pressedKey === "D") {
      e.preventDefault();
      setCtrlDBg(prev => !prev);
    }
  };

  const handleFormInputChange = (field, val) => {
    if (field === "email") {
      setFormEmail(val);
      setErrors(p => ({ ...p, email: !val ? "Email trống!" : !val.includes("@") ? "Email thiếu @!" : "" }));
    }
    if (field === "pass") {
      setFormPass(val);
      setErrors(p => ({ ...p, pass: val.length < 6 ? "Mật khẩu ngắn quá (< 6 ký tự)!" : "" }));
    }
    if (field === "confirm") {
      setFormConfirmPass(val);
      setErrors(p => ({ ...p, confirm: val !== formPass ? "Mật khẩu xác nhận không khớp!" : "" }));
    }
  };

  return (
    <div className="tier-content">
      <div className="tier-header">
        <h2>Tier 5 — Xử lý Events</h2>
      </div>
      <div className="tier-body grid-2">
        <div className="card-box" style={{ background: ctrlDBg ? "#ffe8d6" : "white" }}>
          <h3>Bài 5.1: Click Events</h3>
          <div style={{ backgroundColor: randomBgColor, padding: "10px", borderRadius: "4px" }}>
            <button className="btn btn-secondary" onClick={handleRandomColor}>Đổi màu nền</button>
          </div>
          <button className="btn-small" onClick={() => setBtnClicks(p => ({ ...p, btnA: p.btnA + 1 }))}>Nút A ({btnClicks.btnA})</button>
          <button className="btn-small" onClick={() => setBtnClicks(p => ({ ...p, btnB: p.btnB + 1 }))}>Nút B ({btnClicks.btnB})</button>
          <button className={`btn ${isLiked ? "btn-danger" : "btn-secondary"}`} onClick={() => setIsLiked(!isLiked)}>
            {isLiked ? "❤️ Đã thích" : "🤍 Thích"}
          </button>
        </div>
        <div className="card-box">
          <h3>Bài 5.2: Input Events</h3>
          <input className="form-control" value={emailInput} onChange={handleEmailChange} placeholder="Email..." />
          {emailError && <p className="text-danger">{emailError}</p>}
          <textarea className="form-control" value={wordCountText} onChange={(e) => setWordCountText(e.target.value)} placeholder="Nhập văn bản..." rows="2" />
          <p>Số từ: {wordCountText.trim() ? wordCountText.trim().split(/\s+/).length : 0} từ</p>
        </div>
        <div className="card-box" tabIndex={0} onKeyDown={handleKeyDownArea} style={{ outline: "2px dashed #cbd5e0", cursor: "pointer" }}>
          <h3>Bài 5.3: Keyboard (Click vào khung này để chơi)</h3>
          <p>Tìm phím: <span className="badge badge-success">{targetKey}</span> (Chỉ gõ phím từ A đến H)</p>
          <p>{gameResult}</p>
          <div className="box-container-rel" style={{height: "150px"}}>
            <div className="movable-box" style={{ left: `${boxPos.x}px`, top: `${boxPos.y}px`, width: "20px", height: "20px" }} />
          </div>
          <p style={{fontSize: "11px"}}>Di chuyển ô xanh bằng phím mũi tên. Bấm <b>Ctrl+D</b> đổi màu nền.</p>
        </div>
        <div className="card-box">
          <h3>Bài 5.4: Form Submit & Realtime error</h3>
          {!submitSuccess ? (
            <form onSubmit={(e) => { e.preventDefault(); if (!errors.email && !errors.pass && !errors.confirm && formEmail) setSubmitSuccess(true); else alert("Kiểm tra lại form!"); }}>
              <input className="form-control" value={formEmail} onChange={(e) => handleFormInputChange("email", e.target.value)} placeholder="Email" style={{marginBottom: "5px"}} />
              {errors.email && <span className="text-danger" style={{fontSize: "11px"}}>{errors.email}<br/></span>}
              <input className="form-control" type="password" value={formPass} onChange={(e) => handleFormInputChange("pass", e.target.value)} placeholder="Mật khẩu" style={{marginBottom: "5px"}} />
              {errors.pass && <span className="text-danger" style={{fontSize: "11px"}}>{errors.pass}<br/></span>}
              <input className="form-control" type="password" value={formConfirmPass} onChange={(e) => handleFormInputChange("confirm", e.target.value)} placeholder="Nhập lại mật khẩu" style={{marginBottom: "5px"}} />
              {errors.confirm && <span className="text-danger" style={{fontSize: "11px"}}>{errors.confirm}<br/></span>}
              <button type="submit" className="btn btn-success" style={{width: "100%"}}>Đăng nhập</button>
            </form>
          ) : (
            <div className="alert alert-success">Đăng nhập thành công! <button className="btn-small" onClick={() => setSubmitSuccess(false)}>Đăng xuất</button></div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TIER 6: LISTS & CRUD (DANH SÁCH & THÊM/SỬA/XÓA)
// ==========================================
function Tier6() {
  const [students, setStudents] = useState([
    { id: 1, name: "Nguyễn Văn Minh", age: 20 },
    { id: 2, name: "Lê Thị An", age: 21 },
    { id: 3, name: "Phạm Hồng Linh", age: 19 }
  ]);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [studentActionMsg, setStudentActionMsg] = useState("");
  const [lastDeletedStudent, setLastDeletedStudent] = useState(null);
  const [showUndoBanner, setShowUndoBanner] = useState(false);
  const undoTimeoutRef = useRef(null);

  // Mon hoc states
  const [subjects, setSubjects] = useState([{ id: 1, name: "Cơ sở dữ liệu" }, { id: 2, name: "Lập trình Web" }]);
  const [newSubjectName, setNewSubjectName] = useState("");
  const [subjectAlertMsg, setSubjectAlertMsg] = useState("");
  const subjectInputRef = useRef(null);

  const startEdit = (student) => {
    setEditingId(student.id);
    setEditName(student.name);
    setEditAge(student.age.toString());
  };

  const saveEdit = () => {
    if (!editName.trim() || !editAge) {
      alert("Không được để trống thông tin!");
      return;
    }
    setStudents(students.map(std => std.id === editingId ? { ...std, name: editName, age: parseInt(editAge) } : std));
    setStudentActionMsg("Đã lưu chỉnh sửa!");
    setTimeout(() => setStudentActionMsg(""), 2000);
    setEditingId(null);
  };

  const handleDeleteStudent = (id, name) => {
    if (!window.confirm(`Xóa sinh viên "${name}"?`)) return;
    const deleted = students.find(std => std.id === id);
    setLastDeletedStudent(deleted);
    setStudents(students.filter(std => std.id !== id));
    setStudentActionMsg(`Đã xóa sinh viên: ${name}`);
    setTimeout(() => setStudentActionMsg(""), 2000);

    setShowUndoBanner(true);
    if (undoTimeoutRef.current) clearTimeout(undoTimeoutRef.current);
    undoTimeoutRef.current = setTimeout(() => setShowUndoBanner(false), 5000);
  };

  const handleUndoDelete = () => {
    if (lastDeletedStudent) {
      setStudents(prev => [...prev, lastDeletedStudent].sort((a,b) => a.id - b.id));
      setShowUndoBanner(false);
      setStudentActionMsg("Đã hoàn tác!");
      setTimeout(() => setStudentActionMsg(""), 2000);
    }
  };

  const handleAddSubject = () => {
    if (!newSubjectName.trim()) {
      alert("Tên môn học trống!");
      subjectInputRef.current.focus();
      return;
    }
    setSubjects([...subjects, { id: Date.now(), name: newSubjectName.trim() }]);
    setNewSubjectName("");
    setSubjectAlertMsg("Đã thêm thành công! 🎉");
    setTimeout(() => setSubjectAlertMsg(""), 2000);
    setTimeout(() => subjectInputRef.current && subjectInputRef.current.focus(), 50);
  };

  return (
    <div className="tier-content">
      <div className="tier-header">
        <h2>Tier 6 — Lists & CRUD</h2>
      </div>
      <div className="tier-body">
        {showUndoBanner && (
          <div className="undo-toast-banner">
            <span>Đã xóa sinh viên.</span>
            <button className="btn-undo-action" onClick={handleUndoDelete}>↩️ HOÀN TÁC (5s)</button>
          </div>
        )}
        <div className="card-box full-width">
          <h3>Quản lý sinh viên (Sửa & Xóa)</h3>
          {studentActionMsg && <div className="alert alert-success">{studentActionMsg}</div>}
          <table className="student-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Tên</th>
                <th>Tuổi</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id} className={editingId === student.id ? "row-editing-active" : ""}>
                  <td>{index + 1}</td>
                  <td>
                    {editingId === student.id ? (
                      <input className="form-control edit-inline-input" value={editName} onChange={(e) => setEditName(e.target.value)} style={{background: "#fffae6"}} />
                    ) : student.name}
                  </td>
                  <td style={{ color: student.age >= 20 ? "green" : "inherit", fontWeight: student.age >= 20 ? "bold" : "normal" }}>
                    {editingId === student.id ? (
                      <input className="form-control edit-inline-input" type="number" value={editAge} onChange={(e) => setEditAge(e.target.value)} style={{background: "#fffae6", width: "70px"}} />
                    ) : `${student.age} tuổi`}
                  </td>
                  <td>
                    {editingId === student.id ? (
                      <div className="btn-group-small">
                        <button className="btn-small btn-success" onClick={saveEdit}>Lưu</button>
                        <button className="btn-small" onClick={() => setEditingId(null)}>Hủy</button>
                      </div>
                    ) : (
                      <div className="btn-group-small">
                        <button className="btn-small btn-primary" onClick={() => startEdit(student)}>Sửa</button>
                        <button className="btn-small btn-danger" onClick={() => handleDeleteStudent(student.id, student.name)}>Xóa</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {students.length > 0 && (
                <tr className="summary-row-student">
                  <td colSpan="2" style={{textAlign: "right"}}>Tuổi trung bình:</td>
                  <td colSpan="2">{(students.reduce((s, d) => s + d.age, 0) / students.length).toFixed(1)} tuổi</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card-box">
          <h3>Thêm Môn học mới (Focus Ref)</h3>
          {subjectAlertMsg && <p className="text-success">{subjectAlertMsg}</p>}
          <div className="input-with-button">
            <input className="form-control" value={newSubjectName} onChange={(e) => setNewSubjectName(e.target.value)} placeholder="Tên môn học..." ref={subjectInputRef} onKeyDown={(e) => e.key === "Enter" && handleAddSubject()} />
            <button className="btn btn-primary btn-addon" onClick={handleAddSubject}>Thêm</button>
          </div>
          <ul className="simple-list" style={{marginTop: "10px"}}>
            {subjects.map((s, idx) => <li key={s.id} className="list-item-show">{idx+1}. {s.name}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT & NAVIGATION SWITCH
// ==========================================
function App() {
  const [activeTier, setActiveTier] = useState("tier7");

  const tiersList = [
    { id: "tier0", name: "Tier 0", desc: "Component đầu" },
    { id: "tier1", name: "Tier 1", desc: "Luồng React" },
    { id: "tier2", name: "Tier 2", desc: "Biến JSX" },
    { id: "tier3", name: "Tier 3", desc: "Chia Component" },
    { id: "tier4", name: "Tier 4", desc: "useState" },
    { id: "tier5", name: "Tier 5", desc: "Events" },
    { id: "tier6", name: "Tier 6", desc: "Lists & CRUD" },
    { id: "tier7", name: "Tier 7", desc: "Todo App" }
  ];

  const renderActiveTierComponent = () => {
    switch (activeTier) {
      case "tier0": return <Tier0 />;
      case "tier1": return <Tier1 />;
      case "tier2": return <Tier2 />;
      case "tier3": return <Tier3 />;
      case "tier4": return <Tier4 />;
      case "tier5": return <Tier5 />;
      case "tier6": return <Tier6 />;
      case "tier7": return <TodoApp />;
      default: return <Tier0 />;
    }
  };

  return (
    <div className="app-container">
      <Header />
      <nav className="tier-navigation">
        <div className="nav-container">
          {tiersList.map((tier) => (
            <button
              key={tier.id}
              onClick={() => setActiveTier(tier.id)}
              className={`nav-tab-btn ${activeTier === tier.id ? "active-tab" : ""}`}
            >
              <span className="tab-title">{tier.name}</span>
              <span className="tab-desc">{tier.desc}</span>
            </button>
          ))}
        </div>
      </nav>
      <main className="main-content-area">
        <div className="content-card">
          {renderActiveTierComponent()}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
