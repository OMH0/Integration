import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const GestionInscriptions = () => {
  const [inscriptions, setInscriptions] = useState([]);
  const [etudiants, setEtudiants] = useState([]);
  const [parcours, setParcours] = useState([]);
  const [annees, setAnnees] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [form, setForm] = useState({ etudiants_id: '', parcours_id: '', annee_academique_id: '', decisions_id: '', date_inscription: '', montant_paye: 0, statut_paiement: 'impaye' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [i, e, p, a, d] = await Promise.all([
        api.get('/inscriptions'),
        api.get('/etudiants'),
        api.get('/parcours'),
        api.get('/annee-academique'),
        api.get('/decisions')
      ]);
      setInscriptions(i.data);
      setEtudiants(e.data);
      setParcours(p.data);
      setAnnees(a.data);
      setDecisions(d.data);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/inscriptions/${editingId}`, form);
      } else {
        await api.post('/inscriptions', form);
      }
      setForm({ etudiants_id: '', parcours_id: '', annee_academique_id: '', decisions_id: '', date_inscription: '', montant_paye: 0, statut_paiement: 'impaye' });
      setEditingId(null);
      loadData();
    } catch (err) {
      console.error('Erreur:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Confirmez la suppression ?')) {
      try {
        await api.delete(`/inscriptions/${id}`);
        loadData();
      } catch (err) {
        console.error('Erreur:', err);
      }
    }
  };

  const handleEdit = (inscription) => {
    setForm(inscription);
    setEditingId(inscription.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Gestion Inscriptions</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <select
          value={form.etudiants_id}
          onChange={(e) => setForm({ ...form, etudiants_id: e.target.value })}
          required
        >
          <option value="">-- Sélectionner étudiant --</option>
          {etudiants.map((e) => (
            <option key={e.id} value={e.id}>{e.nom} {e.prenoms}</option>
          ))}
        </select>
        <select
          value={form.parcours_id}
          onChange={(e) => setForm({ ...form, parcours_id: e.target.value })}
          required
        >
          <option value="">-- Sélectionner parcours --</option>
          {parcours.map((p) => (
            <option key={p.id} value={p.id}>{p.libelle}</option>
          ))}
        </select>
        <select
          value={form.annee_academique_id}
          onChange={(e) => setForm({ ...form, annee_academique_id: e.target.value })}
          required
        >
          <option value="">-- Sélectionner année académique --</option>
          {annees.map((a) => (
            <option key={a.id} value={a.id}>{a.libelle}</option>
          ))}
        </select>
        <select
          value={form.decisions_id}
          onChange={(e) => setForm({ ...form, decisions_id: e.target.value })}
          required
        >
          <option value="">-- Sélectionner décision --</option>
          {decisions.map((d) => (
            <option key={d.id} value={d.id}>{d.libelle}</option>
          ))}
        </select>
        <input
          type="date"
          value={form.date_inscription}
          onChange={(e) => setForm({ ...form, date_inscription: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Montant payé"
          step="0.01"
          value={form.montant_paye}
          onChange={(e) => setForm({ ...form, montant_paye: parseFloat(e.target.value) })}
        />
        <select
          value={form.statut_paiement}
          onChange={(e) => setForm({ ...form, statut_paiement: e.target.value })}
        >
          <option value="impaye">Impayé</option>
          <option value="payant">Payant</option>
          <option value="annule">Annulé</option>
        </select>
        <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Étudiant</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Parcours</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Année Académique</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Décision</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Montant</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Statut</th>
            <th style={{ padding: '8px', border: '1px solid #ddd' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {inscriptions.map((inscription) => (
            <tr key={inscription.id}>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{inscription.nom} {inscription.prenoms}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{inscription.parcours}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{inscription.annee_academique}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{inscription.decision}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{inscription.montant_paye}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>{inscription.statut_paiement}</td>
              <td style={{ padding: '8px', border: '1px solid #ddd' }}>
                <button onClick={() => handleEdit(inscription)} style={{ marginRight: '5px', padding: '4px' }}>Modifier</button>
                <button onClick={() => handleDelete(inscription.id)} style={{ color: 'red', padding: '4px' }}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GestionInscriptions;