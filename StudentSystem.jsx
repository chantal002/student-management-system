import React, { useState } from 'react';

const StudentSystem = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', class: '' });
  const [editId, setEditId] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    if (editId) {
      setStudents(students.map(s => s.id === editId ? { ...form, id: editId } : s));
      setEditId(null);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }
    setForm({ name: '', age: '', class: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Student Management</h2>
      <form onSubmit={handleAdd} className="flex gap-2 mb-6">
        <input className="border p-2 rounded w-60" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input className="border p-2 rounded w-60" type="number" placeholder="Age" value={form.age} onChange={e => setForm({...form, age: e.target.value})} required />
        <input className="border p-2 rounded w-30" placeholder="Class" value={form.class} onChange={e => setForm({...form, class: e.target.value})} required />
        <button className="bg-indigo-600 text-blue px-4 py-2 rounded">{editId ? 'Update' : 'Add'}</button>
      </form>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border w-60">Name</th>
            <th className="p-2 border w-60">Age</th>
            <th className="p-2 border w-60">Class</th>
            <th className="p-2 border w-60">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} className="hover:bg-gray-50">
              <td className="p-2 border">{s.name}</td>
              <td className="p-2 border">{s.age}</td>
              <td className="p-2 border">{s.class}</td>
              <td className="p-2 border space-x-2">
                <button onClick={() => { setForm(s); setEditId(s.id); }} className="text-blue-600">Edit</button>
                <button onClick={() => setStudents(students.filter(st => st.id !== s.id))} className="text-red-600">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentSystem;