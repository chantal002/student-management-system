import React, { useState } from 'react';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', quantity: '' });
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setProducts(products.map(p => p.id === editId ? { ...form, id: editId } : p));
      setEditId(null);
    } else {
      setProducts([...products, { ...form, id: Date.now() }]);
    }
    setForm({ name: '', price: '', quantity: '' });
  };

  const handleEdit = (product) => {
    setForm(product);
    setEditId(product.id);
  };

  const deleteProduct = (id) => setProducts(products.filter(p => p.id !== id));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-2">Shop Inventory</h2>
      
      {/* Form Section */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700">Product Name</label>
          <input className="mt-1 w-full border rounded-md p-2" type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        </div>
        <div className="w-32">
          <label className="block text-sm font-medium text-gray-700">Price ($)</label>
          <input className="mt-1 w-full border rounded-md p-2" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
        </div>
        <div className="w-32">
          <label className="block text-sm font-medium text-gray-700">Quantity</label>
          <input className="mt-1 w-full border rounded-md p-2" type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
        </div>
        <button className={`px-6 py-2 rounded-md text-white font-medium ${editId ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
          {editId ? 'Update Item' : 'Add Product'}
        </button>
      </form>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => {
          const isLowStock = parseInt(p.quantity) < 5;
          return (
            <div key={p.id} className={`p-5 rounded-xl border-2 transition-all ${isLowStock ? 'bg-red-50 border-red-200 shadow-red-100' : 'bg-white border-gray-100 shadow-sm'}`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
                <span className={`px-2 py-1 rounded text-xs font-bold ${isLowStock ? 'bg-red-200 text-red-700' : 'bg-green-100 text-green-700'}`}>
                  {isLowStock ? 'LOW STOCK' : 'IN STOCK'}
                </span>
              </div>
              <p className="text-gray-600 mb-1">Price: <span className="font-semibold">${p.price}</span></p>
              <p className={`mb-4 ${isLowStock ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
                Quantity: {p.quantity}
              </p>
              <div className="flex gap-3">
                <button onClick={() => handleEdit(p)} className="flex-1 bg-white border border-gray-300 py-1 rounded hover:bg-gray-50 text-sm">Edit</button>
                <button onClick={() => deleteProduct(p.id)} className="flex-1 bg-red-600 text-white py-1 rounded hover:bg-red-700 text-sm">Delete</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Inventory;