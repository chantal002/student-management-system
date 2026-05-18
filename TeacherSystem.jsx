import React, { useState } from 'react';

const TeacherSystem = () => {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', subject: '', phone: '' });

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase()) || 
    t.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Teachers Directory</h2>
        <input 
          className="border p-2 rounded w-64" 
          placeholder="Search by name or subject..." 
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <form className="grid grid-cols-4 gap-2 mb-6" onSubmit={(e) => {
        e.preventDefault();
        setTeachers([...teachers, { ...form, id: Date.now() }]);
        setForm({ name: '', subject: '', phone: '' });
      }}>
        <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input className="border p-2 rounded" placeholder="Subject" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required />
        <input className="border p-2 rounded" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
        <button className="bg-teal-600 text-white rounded">Add Teacher</button>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-teal-50">
            <tr>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Subject</th>
              <th className="p-3 border">Phone</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTeachers.map(t => (
              <tr key={t.id} className="border-b">
                <td className="p-3">{t.name}</td>
                <td className="p-3">{t.subject}</td>
                <td className="p-3">{t.phone}</td>
                <td className="p-3"><button onClick={() => setTeachers(teachers.filter(x => x.id !== t.id))} className="text-red-500">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherSystem;