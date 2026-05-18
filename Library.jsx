import React, { useState } from 'react';

const Library = () => {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState({ title: '', author: '', year: '' });

  const filteredBooks = books.filter(b => 
    b.author.toLowerCase().includes(filter.toLowerCase()) || 
    b.year.includes(filter)
  );

  return (
    <div className="p-6 bg-orange-50 min-h-screen rounded-xl">
      <h2 className="text-3xl font-serif font-bold mb-6">Library Catalog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-4 text-lg">Add New Book</h3>
          <div className="space-y-4">
            <input className="w-full border p-2 rounded" placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
            <input className="w-full border p-2 rounded" placeholder="Author" value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
            <input className="w-full border p-2 rounded" placeholder="Year" value={form.year} onChange={e => setForm({...form, year: e.target.value})} />
            <button onClick={() => { setBooks([...books, {...form, id: Date.now()}]); setForm({title:'', author:'', year:''}); }} className="w-full bg-orange-600 text-white py-2 rounded">Register Book</button>
          </div>
        </div>
        <div>
          <input className="w-full border p-2 mb-4 rounded shadow-sm" placeholder="Filter by Author or Year..." onChange={e => setFilter(e.target.value)} />
          <div className="space-y-2">
            {filteredBooks.map(b => (
              <div key={b.id} className="bg-white p-4 rounded shadow flex justify-between">
                <div>
                  <h4 className="font-bold">{b.title}</h4>
                  <p className="text-sm text-gray-600">{b.author} • {b.year}</p>
                </div>
                <button onClick={() => setBooks(books.filter(x => x.id !== b.id))} className="text-red-400">Remove</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Library;