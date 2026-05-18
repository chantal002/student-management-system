import React, { useState } from 'react';

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input) return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Daily Tasks</h2>
      <div className="flex gap-2 mb-4">
        <input className="flex-grow border p-2 rounded" value={input} onChange={e => setInput(e.target.value)} placeholder="New task..." />
        <button onClick={addTask} className="bg-blue-500 text-white px-4 rounded">Add</button>
      </div>
      <ul className="space-y-2">
        {tasks.map(t => (
          <li key={t.id} className={`flex justify-between p-3 rounded border ${t.completed ? 'bg-gray-100' : 'bg-white'}`}>
            <span onClick={() => toggleTask(t.id)} className={`cursor-pointer ${t.completed ? 'line-through text-gray-400' : ''}`}>
              {t.text}
            </span>
            <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))} className="text-red-500 text-sm">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;