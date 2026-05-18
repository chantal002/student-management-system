import React, { useState } from 'react';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', quantity: 1 });

  const addToCart = (e) => {
    e.preventDefault();
    setCartItems([...cartItems, { ...form, id: Date.now(), price: parseFloat(form.price), quantity: parseInt(form.quantity) }]);
    setForm({ name: '', price: '', quantity: 1 });
  };

  const updateQty = (id, delta) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id) => setCartItems(cartItems.filter(item => item.id !== id));

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h2 className="text-3xl font-extrabold text-gray-900">Checkout Manager</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="md:col-span-1">
          <form onSubmit={addToCart} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-4">
            <h3 className="font-bold mb-4 text-gray-700">Add Item to Cart</h3>
            <div className="space-y-4">
              <input className="w-full border p-2 rounded" placeholder="Item Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              <input className="w-full border p-2 rounded" type="number" placeholder="Price" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
              <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold hover:bg-indigo-700 transition">Add to Order</button>
            </div>
          </form>
        </div>

        {/* List Section */}
        <div className="md:col-span-2 space-y-4">
          {cartItems.length === 0 && <p className="text-gray-500 italic">Your cart is currently empty.</p>}
          
          {cartItems.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-lg">{item.name}</h4>
                <p className="text-indigo-600 font-medium">${item.price.toFixed(2)} / unit</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden">
                  <button onClick={() => updateQty(item.id, -1)} className="px-3 py-1 hover:bg-gray-200">-</button>
                  <span className="px-3 font-bold w-10 text-center">{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="px-3 py-1 hover:bg-gray-200">+</button>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-700 font-medium">Remove</button>
              </div>
            </div>
          ))}

          {/* Dynamic Summary Card */}
          {cartItems.length > 0 && (
            <div className="mt-8 bg-slate-900 text-white p-6 rounded-2xl shadow-xl">
              <div className="flex justify-between items-center mb-2 text-slate-400">
                <span>Items Count:</span>
                <span>{cartItems.length} items</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-white">Grand Total:</span>
                <span className="text-3xl font-black text-indigo-400">${subtotal.toFixed(2)}</span>
              </div>
              <button className="w-full mt-6 bg-indigo-500 py-3 rounded-xl font-bold hover:bg-indigo-400 transition">Proceed to Payment</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;