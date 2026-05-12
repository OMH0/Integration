import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionParcours = () => {
  const [parcours, setParcours] = useState([]);
  const [specialites, setSpecialites] = useState([]);
  const [niveaux, setNiveaux] = useState([]);
  const [form, setForm] = useState({ libelle: '', specialites_id: '', niveaux_id: '', credits_requis: 30 });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [p, s, n] = await Promise.all([
        api.get('/parcours'),
        api.get('/specialites'),
        api.get('/niveaux')
      ]);
      setParcours(p.data);
      setSpecialites(s.data);
      setNiveaux(n.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/parcours/${editingId}`, form);
      } else {
        await api.post('/parcours', form);
      }
      setForm({ libelle: '', specialites_id: '', niveaux_id: '', credits_requis: 30 });
      setEditingId(null);
      loadData();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/parcours/${id}`);
        loadData();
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
      <h2>Gestion Parcours</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Libellé"
          value={form.libelle}
          onChange={(e) => setForm({ ...form, libelle: e.target.value })}
          required
        />
        <select
          value={form.specialites_id}
          onChange={(e) => setForm({ ...form, specialites_id: e.target.value })}
          required
        >
          <option value="">-- Sélectionner une spécialité --</option>
          {specialites.map((s) => (
            <option key={s.id} value={s.id}>{s.libelle}</option>
          ))}
        </select>
        <select
          value={form.niveaux_id}
          onChange={(e) => setForm({ ...form, niveaux_id: e.target.value })}
          required
        >
          <option value="">-- Sélectionner un niveau --</option>
          {niveaux.map((n) => (
            <option key={n.id} value={n.id}>{n.libelle}</option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Crédits requis"
          value={form.credits_requis}
          onChange={(e) => setForm({ ...form, credits_requis: parseInt(e.target.value) })}
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Libellé</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Spécialité</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Niveau</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Crédits</th>
            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {parcours.map((p) => {
            const spec = specialites.find(s => s.id === p.specialites_id);
            const niv = niveaux.find(n => n.id === p.niveaux_id);
            return (
              <tr key={p.id}>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{p.libelle}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{spec?.libelle || '-'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{niv?.libelle || '-'}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{p.credits_requis}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  <button onClick={() => handleEdit(p)} style={{ marginRight: '5px' }}>Modifier</button>
                  <button onClick={() => handleDelete(p.id)} style={{ color: 'red' }}>Supprimer</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default GestionParcours;