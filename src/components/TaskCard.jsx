import { useState } from 'react';

function TaskCard({ task, deleteTask, moveTask, updateTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const priorityStyles = {
    high: { border: 'border-l-red-500', text: 'text-red-600', bg: 'bg-red-50/50' },
    medium: { border: 'border-l-amber-500', text: 'text-amber-600', bg: 'bg-amber-50/50' },
    low: { border: 'border-l-emerald-500', text: 'text-emerald-600', bg: 'bg-emerald-50/50' }
  };

  const style = priorityStyles[task.priority] || priorityStyles.low;

  return (
    <div className={`group relative bg-white p-4 rounded-xl border border-gray-100 border-l-4 ${style.border} shadow-sm hover:shadow-md transition-all duration-300 w-full`}>

      <div className="flex justify-between items-center mb-3">
        <span className={`text-[10px] font-black uppercase tracking-widest ${style.text} ${style.bg} px-2 py-0.5 rounded-md`}>
          {task.priority}
        </span>

        <button
          onClick={() => deleteTask(task.id)}
          className="h-7 w-7 flex items-center justify-center rounded-full text-gray-300 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
          title="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {isEditing ? (
        <input
          autoFocus value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={() => { updateTask(task.id, editText); setIsEditing(false); }}
          className="w-full bg-gray-50 p-2 rounded-lg text-sm font-semibold outline-none border border-indigo-200"
        />
      ) : (
        <p
          onClick={() => setIsEditing(true)}
          className="text-sm font-bold text-gray-700 leading-tight cursor-text hover:text-indigo-600 transition-colors line-clamp-2"
        >
          {task.text}
        </p>
      )}

      <div className="flex justify-end mt-4 pt-3 border-t border-gray-50">
        {task.status !== 'done' && (
          <button
            onClick={() => moveTask(task.id, task.status === 'todo' ? 'in-progress' : 'done')}
            className="text-[10px] font-black text-indigo-500 hover:text-indigo-700 uppercase flex items-center gap-1 group/btn"
          >
            Advance
            <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default TaskCard;