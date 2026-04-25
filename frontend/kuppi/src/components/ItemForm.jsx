import { useState } from 'react';
import { createItem } from '../api';

export default function ItemForm({ onItemAdded }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createItem({ name, description, price: Number(price), category });
    setName('');
    setDescription('');
    setPrice('');
    setCategory('');
    onItemAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2>Add New Item</h2>
      <div style={{ marginBottom: '0.5rem' }}>
        <input
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
        />
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
        />
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          min="0"
          step="0.01"
          style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
        />
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
        />
      </div>
      <button type="submit">Add Item</button>
    </form>
  );
}

