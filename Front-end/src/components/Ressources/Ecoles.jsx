import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionEcoles = () => {
  const [ecoles, setEcoles] = useState([]);
  const [form, setForm] = useState({ libelle: '', adresse: '', telephone: '', email: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadEcoles();
  }, []);

  const loadEcoles = async () => {
    try {
      const res = await api.get('/ecoles');
      setEcoles(res.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/ecoles/${editingId}`, form);
      } else {
        await api.post('/ecoles', form);
      }
      setForm({ libelle: '', adresse: '', telephone: '', email: '' });
      setEditingId(null);
      loadEcoles();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/ecoles/${id}`);
        loadEcoles();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (e) => {
    setForm(e);
    setEditingId(e.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Écoles</h2>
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
          placeholder="Adresse"
          value={form.adresse}
          onChange={(e) => setForm({ ...form, adresse: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Téléphone"
          value={form.telephone}
          onChange={(e) => setForm({ ...form, telephone: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Libellé</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Adresse</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Téléphone</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Email</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {ecoles.map((e) => (
            <tr key={e.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{e.libelle}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{e.adresse}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{e.telephone}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{e.email}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(e)} style={{ marginRight: '5px' }}>Modifier</button>
                <button onClick={() => handleDelete(e.id)} style={{ color: 'red' }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionEcoles;