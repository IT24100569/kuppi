import { useState } from 'react';
import { deleteItem, updateItem } from '../api';

export default function ItemList({ items, onRefresh }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ name: '', description: '', price: '', category: '' });

  const handleDelete = async (id) => {
    await deleteItem(id);
    onRefresh();
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setEditData({ name: item.name, description: item.description, price: item.price, category: item.category });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({ name: '', description: '', price: '', category: '' });
  };

  const handleUpdate = async (id) => {
    await updateItem(id, {
      name: editData.name,
      description: editData.description,
      price: Number(editData.price),
      category: editData.category,
    });
    setEditingId(null);
    onRefresh();
  };

  return (
    <div>
      <h2>Items</h2>
      {items.map((item) => (
        <div
          key={item._id}
          style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem', borderRadius: '8px' }}
        >
          {editingId === item._id ? (
            <div>
              <div style={{ marginBottom: '0.5rem' }}>
                <input
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  style={{ padding: '0.5rem', width: '100%', maxWidth: '300px' }}
                />
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <input
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  style={{ padding: '0.5rem', width: '100%', maxWidth: '300px' }}
                />
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <input
                  type="number"
                  value={editData.price}
                  onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                  min="0"
                  step="0.01"
                  style={{ padding: '0.5rem', width: '100%', maxWidth: '300px' }}
                />
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <input
                  type="text"
                  value={editData.category}
                  onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                  style={{ padding: '0.5rem', width: '100%', maxWidth: '300px' }}
                />
              </div>
              <button onClick={() => handleUpdate(item._id)} style={{ marginRight: '0.5rem' }}>
                Save
              </button>
              <button onClick={cancelEdit}>Cancel</button>
            </div>
          ) : (
              <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p>
                <strong>Price:</strong> ${item.price}
              </p>
              <p>
                <strong>Category:</strong> {item.category}
              </p>
              <button onClick={() => startEdit(item)} style={{ marginRight: '0.5rem' }}>
                Edit
              </button>
              <button onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

