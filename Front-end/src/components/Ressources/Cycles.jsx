import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionCycles = () => {
  const [cycles, setCycles] = useState([]);
  const [form, setForm] = useState({ libelle: '', duree_annees: 3 });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadCycles();
  }, []);

  const loadCycles = async () => {
    try {
      const res = await api.get('/cycles');
      setCycles(res.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/cycles/${editingId}`, form);
      } else {
        await api.post('/cycles', form);
      }
      setForm({ libelle: '', duree_annees: 3 });
      setEditingId(null);
      loadCycles();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/cycles/${id}`);
        loadCycles();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (c) => {
    setForm(c);
    setEditingId(c.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Cycles</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Libellé"
          value={form.libelle}
          onChange={(e) => setForm({ ...form, libelle: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Durée (années)"
          value={form.duree_annees}
          onChange={(e) => setForm({ ...form, duree_annees: parseInt(e.target.value) })}
          required
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Libellé</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Durée (années)</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cycles.map((c) => (
            <tr key={c.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{c.libelle}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{c.duree_annees}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(c)} style={{ marginRight: '5px' }}>Modifier</button>
                <button onClick={() => handleDelete(c.id)} style={{ color: 'red' }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionCycles;