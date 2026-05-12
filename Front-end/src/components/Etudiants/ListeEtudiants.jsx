import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionEtudiants = () => {
  const [etudiants, setEtudiants] = useState([]);
  const [civilites, setCivilites] = useState([]);
  const [pays, setPays] = useState([]);
  const [form, setForm] = useState({ nom: '', prenoms: '', pays_id: '', civilites_id: '', date_naissance: '', email: '', telephone: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [e, c, p] = await Promise.all([
        api.get('/etudiants'),
        api.get('/civilites'),
        api.get('/pays')
      ]);
      setEtudiants(e.data);
      setCivilites(c.data);
      setPays(p.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/etudiants/${editingId}`, form);
      } else {
        await api.post('/etudiants', form);
      }
      setForm({ nom: '', prenoms: '', pays_id: '', civilites_id: '', date_naissance: '', email: '', telephone: '' });
      setEditingId(null);
      loadData();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/etudiants/${id}`);
        loadData();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (etudiant) => {
    setForm(etudiant);
    setEditingId(etudiant.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Étudiants</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nom"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Prénoms"
          value={form.prenoms}
          onChange={(e) => setForm({ ...form, prenoms: e.target.value })}
          required
        />
        <select
          value={form.civilites_id}
          onChange={(e) => setForm({ ...form, civilites_id: e.target.value })}
        >
          <option value="">-- Civilité --</option>
          {civilites.map((c) => (
            <option key={c.id} value={c.id}>{c.libelle}</option>
          ))}
        </select>
        <select
          value={form.pays_id}
          onChange={(e) => setForm({ ...form, pays_id: e.target.value })}
          required
        >
          <option value="">-- Pays --</option>
          {pays.map((p) => (
            <option key={p.id} value={p.id}>{p.libelle}</option>
          ))}
        </select>
        <input
          type="date"
          value={form.date_naissance}
          onChange={(e) => setForm({ ...form, date_naissance: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Téléphone"
          value={form.telephone}
          onChange={(e) => setForm({ ...form, telephone: e.target.value })}
        />
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Nom</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Prénoms</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Civilité</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Pays</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Email</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Téléphone</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {etudiants.map((etudiant) => {
            const civ = civilites.find(c => c.id === etudiant.civilites_id);
            const p = pays.find(p => p.id === etudiant.pays_id);
            return (
              <tr key={etudiant.id}>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{etudiant.nom}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{etudiant.prenoms}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{civ?.abreviation || '-'}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{p?.libelle || '-'}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{etudiant.email}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>{etudiant.telephone}</td>
                <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                  <button onClick={() => handleEdit(etudiant)} style={{ marginRight: '5px', padding: '4px' }}>Modifier</button>
                  <button onClick={() => handleDelete(etudiant.id)} style={{ color: 'red', padding: '4px' }}>Supprimer</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default GestionEtudiants;