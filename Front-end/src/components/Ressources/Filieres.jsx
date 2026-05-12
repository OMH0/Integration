import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionFilieres = () => {
  const [filieres, setFilieres] = useState([]);
  const [form, setForm] = useState({ libelle: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadFilieres();
  }, []);

  const loadFilieres = async () => {
    try {
      const res = await api.get('/filieres');
      setFilieres(res.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/filieres/${editingId}`, form);
      } else {
        await api.post('/filieres', form);
      }
      setForm({ libelle: '', description: '' });
      setEditingId(null);
      loadFilieres();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/filieres/${id}`);
        loadFilieres();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (f) => {
    setForm(f);
    setEditingId(f.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Filières</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Libellé"
          value={form.libelle}
          onChange={(e) => setForm({ ...form, libelle: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Libellé</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Description</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filieres.map((f) => (
            <tr key={f.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{f.libelle}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{f.description}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(f)} style={{ marginRight: '5px' }}>Modifier</button>
                <button onClick={() => handleDelete(f.id)} style={{ color: 'red' }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionFilieres;