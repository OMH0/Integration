import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionAnneeAcademique = () => {
  const [annees, setAnnees] = useState([]);
  const [form, setForm] = useState({ libelle: '', date_debut: '', date_fin: '', est_active: 0 });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadAnnees();
  }, []);

  const loadAnnees = async () => {
    try {
      const res = await api.get('/annee-academique');
      setAnnees(res.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/annee-academique/${editingId}`, form);
      } else {
        await api.post('/annee-academique', form);
      }
      setForm({ libelle: '', date_debut: '', date_fin: '', est_active: 0 });
      setEditingId(null);
      loadAnnees();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/annee-academique/${id}`);
        loadAnnees();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (annee) => {
    setForm(annee);
    setEditingId(annee.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Années Académiques</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Libellé"
          value={form.libelle}
          onChange={(e) => setForm({ ...form, libelle: e.target.value })}
          required
        />
        <input
          type="date"
          value={form.date_debut}
          onChange={(e) => setForm({ ...form, date_debut: e.target.value })}
          required
        />
        <input
          type="date"
          value={form.date_fin}
          onChange={(e) => setForm({ ...form, date_fin: e.target.value })}
          required
        />
        <label>
          <input
            type="checkbox"
            checked={form.est_active === 1}
            onChange={(e) => setForm({ ...form, est_active: e.target.checked ? 1 : 0 })}
          />
          Active
        </label>
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Libellé</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Début</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Fin</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Active</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {annees.map((annee) => (
            <tr key={annee.id}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{annee.libelle}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{annee.date_debut}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{annee.date_fin}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{annee.est_active ? 'Oui' : 'Non'}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(annee)} style={{ marginRight: '5px' }}>Modifier</button>
                <button onClick={() => handleDelete(annee.id)} style={{ color: 'red' }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionAnneeAcademique;