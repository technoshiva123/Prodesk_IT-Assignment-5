import TaskCard from './TaskCard';

function Column({ title, status, tasks, deleteTask, moveTask, updateTask }) {
  const filteredTasks = tasks.filter(t => t.status === status);

  const statusConfig = {
    todo: { color: 'bg-orange-500', label: 'To Do' },
    'in-progress': { color: 'bg-indigo-600', label: 'In Progress' },
    done: { color: 'bg-emerald-500', label: 'Completed' }
  };

  const config = statusConfig[status] || statusConfig.todo;

  return (
    <div className="w-full lg:w-80 shrink-0 flex flex-col">
      <div className="flex items-center justify-between mb-6 px-1">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${config.color} shadow-sm`}></div>
          <h2 className="font-bold text-[11px] text-gray-900 uppercase tracking-[0.15em]">
            {config.label}
          </h2>

          <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
            {filteredTasks.length}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4 min-h-[150px]">
        {filteredTasks.map(task => (
          <TaskCard key={task.id} task={task} deleteTask={deleteTask} moveTask={moveTask} updateTask={updateTask} />
        ))}

        {filteredTasks.length === 0 && (
          <div className="border border-dashed border-gray-500 rounded-2xl h-32 flex flex-col items-center justify-center bg-[#F9FBFC]/50 transition-all">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">
              No Tasks Yet
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Column;