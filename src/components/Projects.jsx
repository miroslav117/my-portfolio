import React, { useState } from 'react';
import { Container, Row, Col, Modal, Button } from 'react-bootstrap';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const portfolioItems = [
    {
      image: '/assets/img/work-4.jpg',
      title: 'Système de Gestion des Tickets de Péage',
      category: 'Application interne',
      date: '2024 (En cours)',
      description: `
        Application complète permettant la gestion des tickets : ventes, approvisionnements,
        statistiques, rapports journaliers/mensuels, gestion des utilisateurs et supervision
        en temps réel des péages. Interface moderne optimisée pour agents terrain et admins.
      `
    },
    {
      image: '/assets/img/work-5.jpg',
      title: 'Plateforme de Gestion des Prêts en Entreprise',
      category: 'Application web',
      date: '2024',
      description: `
        Solution interne de gestion des prêts : création, échéanciers automatisés, intérêts,
        pénalités journalières, génération PDF, historique complet, notifications et
        supervision des capitaux. Développée avec Laravel + Blade + Livewire.
      `
    },
    {
      image: '/assets/img/work-6.jpg',
      title: 'Outil de Supervision & Reporting',
      category: 'Monitoring',
      date: '2023',
      description: `
        Tableau de bord de monitoring temps réel, génération de rapports, analyse des anomalies
        et alertes automatisées. Utilisé pour superviser divers systèmes internes.
      `
    },
    {
      image: '/assets/img/work-1.jpg',
      title: 'Système RH : employés, tâches, performances',
      category: 'Application interne',
      date: '2023',
      description: `
        Gestion du personnel, suivi des performances mensuelles, tâches, rapports et tableaux
        de bord administratifs. Inclut rôles, permissions et automatisation des alertes.
      `
    },
    {
      image: '/assets/img/work-2.jpg',
      title: 'Automatisation DevOps & Pipelines CI/CD',
      category: 'DevOps',
      date: '2025',
      description: `
        Mise en place de pipelines CI/CD, automatisation Docker/Nginx, optimisation des
        déploiements, monitoring des services et intégration GitOps.
      `
    },
    {
      image: '/assets/img/work-3.jpg',
      title: "Numérisation des tickets d'accès au port de Douala",
      category: 'Application web',
      date: '2022',
      description: `
        Projet de digitalisation des tickets d'accès portuaires avec QR codes, contrôle
        automatisé et reporting centralisé. Utilisé par des agents en terrain.
      `
    }
  ];

  return (
    <>
      <section id="portfolio" className="section-padding">
        <Container>
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h3 className="section-title">Projets</h3>
              <p className="section-subtitle">
                Voici quelques réalisations et projets internes sur lesquels j’ai travaillé.
              </p>
              <div className="title-line"></div>
            </Col>
          </Row>

          <Row>
            {portfolioItems.map((item, index) => (
              <Col md={4} key={index} className="mb-4">
                <div className="portfolio-item">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="portfolio-img"
                  />
                  <Button variant="light" onClick={() => setSelectedProject(item)}>
                    <div className="portfolio-overlay d-flex flex-column justify-content-center align-items-center">
                      <h5 className="text-white">{item.title}</h5>
                      <p className="text-white mb-2">
                        {item.category} / {item.date}
                      </p>
                    </div>
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* -------- Modal -------- */}
      <Modal
        show={selectedProject !== null}
        onHide={() => setSelectedProject(null)}
        centered
      >
        {selectedProject && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selectedProject.title}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="img-fluid rounded mb-3"
              />
              <p>
                <strong>Catégorie :</strong> {selectedProject.category}<br/>
                <strong>Date :</strong> {selectedProject.date}
              </p>
              <p style={{ whiteSpace: 'pre-line' }}>
                {selectedProject.description}
              </p>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="dark" onClick={() => setSelectedProject(null)}>
                Fermer
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </>
  );
};

export default Projects;
