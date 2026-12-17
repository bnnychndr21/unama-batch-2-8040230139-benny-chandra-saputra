import { memo } from "react";

const TaskItem = memo(function TaskItem({ tugas, onToggleSelesai }) {
  return (
    <li className={`task-item ${tugas.selesai ? "task-item--selesai" : ""}`}>
      <span className="task-item__judul">{tugas.judul}</span>
      <button
        type="button"
        className="task-item__btn"
        aria-pressed={tugas.selesai}
        onClick={() => onToggleSelesai(tugas.id)}
      >
        {tugas.selesai ? "Selesai" : "Tandai Selesai"}
      </button>
    </li>
  );
});

export default TaskItem;
