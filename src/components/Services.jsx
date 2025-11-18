import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Services = () => {
  const services = [
    {
      icon: 'bi-code-slash',
      title: 'Développement Web',
      description:
        "Conception d'applications web modernes, performantes et sécurisées : API, outils internes, plateformes d'entreprise, solutions digitales"
    },
    {
      icon: 'bi-server',
      title: 'Déploiement & DevOps',
      description:
        "Mise en place de pipelines CI/CD, conteneurisation Docker, optimisation des environnements Linux et automatisation DevOps."
    },
    {
      icon: 'bi-gear-wide-connected',
      title: 'Automatisation des Processus',
      description:
        "Création de scripts, outils et micro-services pour accélérer, fiabiliser et automatiser les opérations d'entreprise."
    },
    {
      icon: 'bi-diagram-3',
      title: 'Architecture & Intégration',
      description:
        "Conception d'architectures logicielles robustes, intégration d'API, conception de bases de données et optimisation."
    },
    {
      icon: 'bi-clipboard-data',
      title: 'Tableaux de Bord & Supervision',
      description:
        "Mise en place d’outils de suivi, monitoring et reporting pour les directions techniques et administratives."
    },
    {
      icon: 'bi-phone',
      title: 'Interfaces Modernes & Responsive',
      description:
        "Création d'interfaces intuitives, mobiles et professionnelles avec React et Bootstrap."
    }
  ];

  return (
    <section id="services" className="section-padding bg-light">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h3 className="section-title">Services</h3>
            <p className="section-subtitle">
              Solutions numériques et professionnelles adaptées aux besoins de votre entreprise.
            </p>
            <div className="title-line"></div>
          </Col>
        </Row>

        <Row>
          {services.map((service, index) => (
            <Col md={4} key={index} className="mb-4">
              <div className="service-card">
                <div className="service-icon">
                  <i className={`bi ${service.icon}`}></i>
                </div>
                <h4>{service.title}</h4>
                <p className="text-muted">{service.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};


export default Services;