import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionCivilites = () => {
  const [civilites, setCivilites] = useState([]);
  const [form, setForm] = useState({ libelle: '', abreviation: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadCivilites();
  }, []);

  const loadCivilites = async () => {
    try {
      const res = await api.get('/civilites');
      setCivilites(res.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/civilites/${editingId}`, form);
      } else {
        await api.post('/civilites', form);
      }
      setForm({ libelle: '', abreviation: '' });
      setEditingId(null);
      loadCivilites();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/civilites/${id}`);
        loadCivilites();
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
      <h2>Gestion Civilités</h2>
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
          placeholder="Abréviation (ex: M.)"
          value={form.abreviation}
          onChange={(e) => setForm({ ...form, abreviation: e.target.value })}
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Libellé</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Abréviation</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {civilites.map((c) => (
            <tr key={c.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{c.libelle}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{c.abreviation}</td>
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

export default GestionCivilites;