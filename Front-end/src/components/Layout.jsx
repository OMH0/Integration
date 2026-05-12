import React, { useState } from 'react';
import { Container, Row, Col, Nav, Button } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import Ecoles from './Ressources/Ecoles';
import Filieres from './Ressources/Filieres';
import Cycles from './Ressources/Cycles';
import Specialites from './Ressources/Specialites';
import Civilites from './Ressources/Civilites';
import Pays from './Ressources/Pays';
import Decisions from './Ressources/Decisions';
import AnneesAcademiques from './Ressources/AnneesAcademiques';
import Parcours from './Ressources/Parcours';
import AjouterEtudiant from './Etudiants/AjouterEtudiant';
import ListeEtudiants from './Etudiants/ListeEtudiants';
import Resultats from './Etudiants/Resultats';
import Trombinoscope from './Etudiants/Trombinoscope';
import Certificat from './Etudiants/Certificat';
import GestionInscription from './Etudiants/GestionInscription';

const Layout = () => {
  const { logout, user } = useAuth();
  const [activeView, setActiveView] = useState('filieres');

  const views = {
    ecoles: <Ecoles />,
    filieres: <Filieres />,
    cycles: <Cycles />,
    specialites: <Specialites />,
    civilites: <Civilites />,
    pays: <Pays />,
    decisions: <Decisions />,
    annees: <AnneesAcademiques />,
    parcours: <Parcours />,
    ajouter: <AjouterEtudiant />,
    liste: <ListeEtudiants />,
    resultats: <Resultats />,
    trombinoscope: <Trombinoscope />,
    certificat: <Certificat />,
    gestionInscription: <GestionInscription />
  };

  return (
    <Container fluid className="p-0">
      <Row className="g-0">
        {/* Sidebar */}
        <Col md={3} lg={2} className="bg-dark text-white vh-100 p-3">
          <h4 className="mb-4">Gestion 2iE</h4>
          <p className="small">Bonjour, {user?.nom}</p>
          <hr />
          <h6>RESSOURCES</h6>
          <Nav className="flex-column">
            <Nav.Link className="text-white" onClick={() => setActiveView('ecoles')} active={activeView === 'ecoles'}>🏫 Écoles</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('filieres')} active={activeView === 'filieres'}>📚 Filières</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('cycles')} active={activeView === 'cycles'}>🔄 Cycles</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('specialites')} active={activeView === 'specialites'}>🎯 Spécialités</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('civilites')} active={activeView === 'civilites'}>👥 Civilités</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('pays')} active={activeView === 'pays'}>🌍 Pays</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('decisions')} active={activeView === 'decisions'}>⚖️ Décisions</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('annees')} active={activeView === 'annees'}>📅 Années académiques</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('parcours')} active={activeView === 'parcours'}>🛤️ Parcours</Nav.Link>
          </Nav>
          <hr />
          <h6>GESTION ÉTUDIANTS</h6>
          <Nav className="flex-column">
            <Nav.Link className="text-white" onClick={() => setActiveView('ajouter')} active={activeView === 'ajouter'}>➕ Ajouter étudiant</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('resultats')} active={activeView === 'resultats'}>📊 Résultats</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('trombinoscope')} active={activeView === 'trombinoscope'}>🖼️ Trombinoscope</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('liste')} active={activeView === 'liste'}>📋 Liste étudiants</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('certificat')} active={activeView === 'certificat'}>📜 Certificat</Nav.Link>
            <Nav.Link className="text-white" onClick={() => setActiveView('gestionInscription')} active={activeView === 'gestionInscription'}>✍️ Gestion inscription</Nav.Link>
          </Nav>
          <hr />
          <Button variant="outline-light" size="sm" onClick={logout} className="mt-3 w-100">Déconnexion</Button>
        </Col>

        {/* Content */}
        <Col md={9} lg={10} className="p-4">
          {views[activeView]}
        </Col>
      </Row>
    </Container>
  );
};

export default Layout;