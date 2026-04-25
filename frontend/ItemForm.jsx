import { useState } from 'react';
import { createItem } from '../api';
export default function ItemForm({ onItemAdded }) {
 const [name, setName] = useState('');
 const [description, setDescription] = useState('');
 // TODO: Add price state here
 const handleSubmit = async (e) => {
 e.preventDefault();
 await createItem({ name, description }); // TODO: add price to this object
 setName('');
 setDescription('');
 onItemAdded();
 };
return (
 <form onSubmit={handleSubmit} style={{ marginBottom: '2re
m' }}>
 <h2>Add New Item</h2>
 <div>
 <input
 placeholder="Item name"
 value={name}
 onChange={e => setName(e.target.value)}
 required
 />
 </div>
 <div>
 <input
 placeholder="Description"
 value={description}
 onChange={e => setDescription(e.target.value)}
 required
 />
 </div>
 {/* TODO: Add price input here */}
 <button type="submit">Add Item</button>
 </form>
 );
}
