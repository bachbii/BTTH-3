import React, { useState, useEffect } from "react";
import TodoItem from "./TodoItem";
import TodoFilter from "./TodoFilter";

// === BÀI TẬP TIER 7: DỰ ÁN MINI - TODO APP HOÀN CHỈNH ===

function TodoApp() {
  // State luu tru danh sach cong viec (nap tu localStorage neu co)
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("student_todos");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Lỗi đọc dữ liệu từ localStorage:", e);
      }
    }
    // Mac dinh ban dau
    const todayMs = Date.now();
    const yesterdayMs = todayMs - 24 * 60 * 60 * 1000;
    return [
      { id: yesterdayMs, text: "Hoàn thành bài tập lý thuyết ReactJS", done: true, category: "Học tập" },
      { id: yesterdayMs + 1000, text: "Thực hành chia nhỏ component (Tier 3)", done: true, category: "Học tập" },
      { id: todayMs, text: "Lập trình ứng dụng Todo App hoàn chỉnh này", done: false, category: "Công việc" }
    ];
  });

  // State nhap lieu va bo loc
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");
  
  // States cho Level 3: Danh muc va Bo loc Tag
  const [selectedCategory, setSelectedCategory] = useState("Chung");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // State cho keo tha
  const [draggedIndex, setDraggedIndex] = useState(null);

  // Dong bo vao localStorage
  useEffect(() => {
    localStorage.setItem("student_todos", JSON.stringify(todos));
  }, [todos]);

  // Thay doi placeholder theo bo loc
  const getInputPlaceholder = () => {
    if (filter === "active") return "Thêm việc cần làm (Chưa hoàn thành)...";
    if (filter === "completed") return "Thêm việc đã làm xong (Đã hoàn thành)...";
    return "Nhập nội dung công việc mới...";
  };

  // Them todo moi
  const handleAddTodo = () => {
    if (inputValue.trim() === "") {
      alert("Nội dung công việc không được bỏ trống!");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      done: filter === "completed" ? true : false,
      category: selectedCategory
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTodo();
    }
  };

  // Toggle trang thai hoan thanh
  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  // Sua noi dung inline
  const handleUpdateTodo = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  // Xoa cong viec
  const handleDeleteTodo = (id) => {
    if (window.confirm("Bạn muốn xóa công việc này?")) {
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  // Keo tha
  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const draggedItemOriginal = filteredTodos[draggedIndex];
    const targetItemOriginal = filteredTodos[targetIndex];

    const originalDraggedIdx = todos.findIndex(t => t.id === draggedItemOriginal.id);
    const originalTargetIdx = todos.findIndex(t => t.id === targetItemOriginal.id);

    if (originalDraggedIdx !== -1 && originalTargetIdx !== -1) {
      const newTodos = [...todos];
      const [item] = newTodos.splice(originalDraggedIdx, 1);
      newTodos.splice(originalTargetIdx, 0, item);
      setTodos(newTodos);
    }

    setDraggedIndex(null);
  };

  // Loc todo
  const filteredTodos = todos.filter(todo => {
    let matchStatus = true;
    if (filter === "active") matchStatus = !todo.done;
    if (filter === "completed") matchStatus = todo.done;

    let matchCategory = true;
    if (categoryFilter !== "all") {
      matchCategory = (todo.category || "Chung") === categoryFilter;
    }

    return matchStatus && matchCategory;
  });

  // Phan nhom theo ngay
  const getGroupLabel = (timestamp) => {
    const todoDate = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);

    if (todoDate.toDateString() === today.toDateString()) {
      return "Hôm nay";
    }
    if (todoDate.toDateString() === yesterday.toDateString()) {
      return "Hôm qua";
    }
    return `Ngày ${todoDate.getDate().toString().padStart(2, "0")}/${(todoDate.getMonth() + 1).toString().padStart(2, "0")}/${todoDate.getFullYear()}`;
  };

  const groupedTodos = {};
  filteredTodos.forEach(todo => {
    const label = getGroupLabel(todo.id);
    if (!groupedTodos[label]) groupedTodos[label] = [];
    groupedTodos[label].push(todo);
  });

  const groupKeys = Object.keys(groupedTodos).sort((a, b) => {
    if (a === "Hôm nay") return -1;
    if (b === "Hôm nay") return 1;
    if (a === "Hôm qua") return -1;
    if (b === "Hôm qua") return 1;
    return b.localeCompare(a);
  });

  const totalCount = todos.length;
  const activeCount = todos.filter(todo => !todo.done).length;
  const completedCount = todos.filter(todo => todo.done).length;

  return (
    <div className="todo-app-container" style={{ maxWidth: "600px" }}>
      <h1 className="todo-title">📋 DANH SÁCH VIỆC CẦN LÀM</h1>
      
      <div className="todo-input-section" style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "15px" }}>
        <div className="todo-input-bar" style={{ marginBottom: 0 }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={getInputPlaceholder()}
            className="todo-main-input"
          />
          <button className="todo-add-btn" onClick={handleAddTodo}>Thêm</button>
        </div>
        
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "13px", padding: "2px" }}>
          <span>Phân loại công việc:</span>
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="Chung">Chung</option>
            <option value="Học tập">Học tập</option>
            <option value="Cá nhân">Cá nhân</option>
            <option value="Công việc">Công việc</option>
          </select>
        </div>
      </div>

      <TodoFilter filter={filter} setFilter={setFilter} />

      <div className="category-filter-bar" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", marginBottom: "15px", backgroundColor: "#fff", padding: "8px", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
        <span>Lọc theo thẻ Tag:</span>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} style={{ flexGrow: 1 }}>
          <option value="all">Tất cả danh mục</option>
          <option value="Chung">Chung</option>
          <option value="Học tập">Học tập</option>
          <option value="Cá nhân">Cá nhân</option>
          <option value="Công việc">Công việc</option>
        </select>
      </div>

      <div className="todo-list-wrapper">
        {filteredTodos.length === 0 ? (
          <div className="todo-empty-state">
            {todos.length === 0 ? "📝 Chưa có công việc nào." : "Không tìm thấy công việc phù hợp."}
          </div>
        ) : (
          groupKeys.map(groupLabel => (
            <div key={groupLabel} className="todo-date-group">
              <div className="todo-group-title" style={{ textAlign: "left", fontSize: "12px", fontWeight: "bold", color: "#4a5568", margin: "12px 0 6px 4px", borderBottom: "1px solid #e2e8f0", paddingBottom: "2px" }}>
                📅 {groupLabel}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {groupedTodos[groupLabel].map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={handleToggleTodo}
                    onDelete={handleDeleteTodo}
                    onUpdate={handleUpdateTodo}
                    index={filteredTodos.indexOf(todo)}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="todo-footer-stats">
        <span>Tổng số việc: <strong>{totalCount}</strong></span>
        <span>Chưa làm: <strong style={{color: "orange"}}>{activeCount}</strong></span>
        <span>Đã làm: <strong style={{color: "green"}}>{completedCount}</strong></span>
      </div>

      <div className="todo-tips-box">
        <p>🎯 <strong>Các chức năng nâng cao đã tích hợp:</strong></p>
        <p>1. Kéo thả sắp xếp thứ tự bằng cách nhấn giữ biểu tượng <code>⣿</code> ở đầu dòng.</p>
        <p>2. Phân nhóm tự động theo các ngày (Hôm nay, Hôm qua, Ngày khác).</p>
        <p>3. Gán thẻ phân loại (Học tập, Cá nhân...) và lọc theo thẻ.</p>
      </div>
    </div>
  );
}

export default TodoApp;
