import { useState, useEffect } from 'react';
import Column from './components/Column';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("pro-kanban-v2");
    return saved ? JSON.parse(saved) : [];
  });

  const [inputValue, setInputValue] = useState("");
  const [priority, setPriority] = useState("low");

  useEffect(() => {
    localStorage.setItem("pro-kanban-v2", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!inputValue.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: inputValue, status: "todo", priority }]);
    setInputValue("");
  };

  const updateTask = (id, newText) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const moveTask = (id, next) => setTasks(tasks.map(t => t.id === id ? { ...t, status: next } : t));

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <aside className="hidden lg:flex w-64 bg-white border-r border-gray-200 flex-col p-6 shrink-0">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg shadow-lg flex items-center justify-center text-white font-bold">K</div>
          <span className="text-xl font-bold tracking-tight text-gray-900">KanbanPro</span>
        </div>
        <nav className="space-y-1">
          <button className="w-full text-left p-3 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-sm">📁 My Boards</button>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="min-h-[80px] lg:h-20 bg-white border-b border-gray-100 flex flex-col md:flex-row items-center justify-between px-4 lg:px-8 py-4 gap-4 shrink-0">
          <h1 className="text-lg lg:text-xl font-extrabold text-gray-800">Sprint Dashboard</h1>

          <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-200 w-full md:w-auto">
            <input
              value={inputValue} onChange={(e) => setInputValue(e.target.value)}
              className="bg-transparent outline-none px-3 py-2 flex-1 md:w-48 lg:w-64 text-sm font-medium"
              placeholder="Task name..."
            />
            <select
              value={priority} onChange={(e) => setPriority(e.target.value)}
              className="bg-white border border-gray-100 rounded-xl text-[10px] font-bold uppercase px-2 py-2 outline-none"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <button onClick={addTask} className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap">
              Add
            </button>
          </div>
        </header>

        <section className="flex-1 overflow-x-auto overflow-y-auto p-4 lg:p-8">
          <div className="flex flex-col lg:flex-row gap-8 items-start pb-10">
            <Column title="To-Do" status="todo" tasks={tasks} deleteTask={deleteTask} moveTask={moveTask} updateTask={updateTask} />
            <Column title="In Progress" status="in-progress" tasks={tasks} deleteTask={deleteTask} moveTask={moveTask} updateTask={updateTask} />
            <Column title="Completed" status="done" tasks={tasks} deleteTask={deleteTask} moveTask={moveTask} updateTask={updateTask} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;