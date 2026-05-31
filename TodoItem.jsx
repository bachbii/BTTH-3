import React, { useState } from "react";

// Component hien thi tung dong cong viec trong Todo List
function TodoItem({ todo, onToggle, onDelete, onUpdate, index, onDragStart, onDragOver, onDrop }) {
  // state phuc vu viec sua truc tiep (edit inline)
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  // Ham bat che do sua
  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  // Luu phan noi dung vua sua
  const handleSave = () => {
    if (editText.trim() === "") {
      alert("Nội dung công việc không được để trống!");
      return;
    }
    onUpdate(todo.id, editText);
    setIsEditing(false);
  };

  // Bat key press trong o input edit
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setIsEditing(false); // Huy khong sua nua
      setEditText(todo.text);
    }
  };

  // Dinh dang thoi gian tao todo (Lay gio:phut)
  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
  };

  // Tra ve mau cho tung tag/category de giao dien sinh dong
  const getCategoryColor = (cat) => {
    switch (cat) {
      case "Học tập": return "#3498db";
      case "Cá nhân": return "#2ecc71";
      case "Công việc": return "#e67e22";
      default: return "#95a5a6";
    }
  };

  return (
    <div 
      className={`todo-item ${todo.done ? "todo-done" : ""}`} 
      onDoubleClick={handleDoubleClick}
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={(e) => onDrop(e, index)}
      style={{ cursor: "grab" }}
    >
      {/* Icon keo tha */}
      <span className="drag-handle" title="Kéo thả để sắp xếp vị trí">⣿</span>

      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
          className="todo-edit-input"
        />
      ) : (
        <div className="todo-text-container">
          <div className="todo-row-main">
            <span className="todo-text">{todo.text}</span>
            {/* Hien thi Tag Category */}
            <span 
              className="todo-cat-badge" 
              style={{ backgroundColor: getCategoryColor(todo.category || "Chung") }}
            >
              {todo.category || "Chung"}
            </span>
          </div>
          <span className="todo-time">Tạo lúc: {formatTime(todo.id)}</span>
        </div>
      )}

      <div className="todo-actions">
        {!isEditing && (
          <button className="btn-edit" onClick={handleDoubleClick} title="Sửa công việc">
            ✏️
          </button>
        )}
        <button className="btn-delete" onClick={() => onDelete(todo.id)} title="Xóa công việc">
          🗑
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
