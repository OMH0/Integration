import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionDecisions = () => {
  const [decisions, setDecisions] = useState([]);
  const [form, setForm] = useState({ libelle: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadDecisions();
  }, []);

  const loadDecisions = async () => {
    try {
      const res = await api.get('/decisions');
      setDecisions(res.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/decisions/${editingId}`, form);
      } else {
        await api.post('/decisions', form);
      }
      setForm({ libelle: '', description: '' });
      setEditingId(null);
      loadDecisions();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/decisions/${id}`);
        loadDecisions();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (d) => {
    setForm(d);
    setEditingId(d.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Décisions</h2>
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
          {decisions.map((d) => (
            <tr key={d.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{d.libelle}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{d.description}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(d)} style={{ marginRight: '5px' }}>Modifier</button>
                <button onClick={() => handleDelete(d.id)} style={{ color: 'red' }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionDecisions;