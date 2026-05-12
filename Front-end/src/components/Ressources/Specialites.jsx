import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionSpecialites = () => {
  const [specialites, setSpecialites] = useState([]);
  const [filieres, setFilieres] = useState([]);
  const [form, setForm] = useState({ libelle: '', filieres_id: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [s, f] = await Promise.all([
        api.get('/specialites'),
        api.get('/filieres')
      ]);
      setSpecialites(s.data);
      setFilieres(f.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/specialites/${editingId}`, form);
      } else {
        await api.post('/specialites', form);
      }
      setForm({ libelle: '', filieres_id: '', description: '' });
      setEditingId(null);
      loadData();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/specialites/${id}`);
        loadData();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (s) => {
    setForm(s);
    setEditingId(s.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Spécialités</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Libellé"
          value={form.libelle}
          onChange={(e) => setForm({ ...form, libelle: e.target.value })}
          required
        />
        <select
          value={form.filieres_id}
          onChange={(e) => setForm({ ...form, filieres_id: e.target.value })}
          required
        >
          <option value="">-- Sélectionner une filière --</option>
          {filieres.map((f) => (
            <option key={f.id} value={f.id}>{f.libelle}</option>
          ))}
        </select>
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
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Filière</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Description</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {specialites.map((s) => {
            const fil = filieres.find(f => f.id === s.filieres_id);
            return (
              <tr key={s.id}>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{s.libelle}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{fil?.libelle || '-'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{s.description}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  <button onClick={() => handleEdit(s)} style={{ marginRight: '5px' }}>Modifier</button>
                  <button onClick={() => handleDelete(s.id)} style={{ color: 'red' }}>Supprimer</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default GestionSpecialites;
