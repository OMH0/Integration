import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionPays = () => {
  const [pays, setPays] = useState([]);
  const [form, setForm] = useState({ libelle: '', code: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadPays();
  }, []);

  const loadPays = async () => {
    try {
      const res = await api.get('/pays');
      setPays(res.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/pays/${editingId}`, form);
      } else {
        await api.post('/pays', form);
      }
      setForm({ libelle: '', code: '' });
      setEditingId(null);
      loadPays();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/pays/${id}`);
        loadPays();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (p) => {
    setForm(p);
    setEditingId(p.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Pays</h2>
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
          placeholder="Code (ex: FRA)"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Libellé</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Code</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pays.map((p) => (
            <tr key={p.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{p.libelle}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{p.code}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(p)} style={{ marginRight: '5px' }}>Modifier</button>
                <button onClick={() => handleDelete(p.id)} style={{ color: 'red' }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionPays;