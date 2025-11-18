
import React from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

const About = () => {
  const skills = [
    { name: 'DOCKER', value: 85 },
    { name: 'GIT', value: 68 },
    { name: 'LARAVEL', value: 90 },
    { name: 'LINUX', value: 94 },
    { name: 'MYSQL', value: 79 },
    { name: 'PYTHON', value: 65 },
    { name: 'REACTJS', value: 68 }
  ];

  return (
    <section id="about" className="section-padding">
      <Container>
        <Row>
          <Col lg={12}>
            <div className="about-card">
              <Row>
                <Col md={5}>
                  <Row>
                    <Col sm={6} md={4}>
                      <div className="about-img mb-4">
                        <img 
                          src="/assets/profile.jpg" 
                          alt="Profile" 
                          className="img-fluid rounded"
                        />
                      </div>
                    </Col>
                    <Col sm={6} md={8}>
                      <div className="about-info">
                        <p><strong>Nom:</strong> Albert Emmanuel NANGA</p>
                        <p><strong>Profil:</strong> DevOps & Developpeur Web</p>
                        <p><strong>Email:</strong> nanga7emmanuel@gmail.com</p>
                        <p><strong>Téléphone:</strong> (237) 698 661 575</p>
                      </div>
                    </Col>
                  </Row>
                  
                  <div className="skill-mf mt-4">
                    <h5 className="mb-3">Skill</h5>
                    {skills.map((skill, index) => (
                      <div key={index} className="skill-bar mb-3">
                        <div className="d-flex justify-content-between mb-1">
                          <span>{skill.name}</span>
                          <span>{skill.value}%</span>
                        </div>
                        <ProgressBar now={skill.value} style={{ height: '10px' }} />
                      </div>
                    ))}
                  </div>
                </Col>
                
                <Col md={7}>
                  <div className="about-me pt-4 pt-md-0">
                    <h5 className="title-left mb-4">A Propos</h5>
                    <p className="lead">
                      Je suis ingénieur en informatique, passionné par la création de solutions numériques fiables et performantes. 
                      Mon expertise couvre l'automatisation des processus, le développement d’applications web ainsi que la mise en place d’outils DevOps.
                    </p>
                    <p className="lead">
                      Au fil de mes projets, j’ai conçu et maintenu plusieurs applications professionnelles et personnelles : <br />
                        – Système de gestion de tickets et de péage <br />
                        – Plateforme web pour la gestion d'accès au port <br />
                        – Plateformes internes pour entreprises <br />
                        – Solutions de gestion RH <br />
                        – Outils de pilotage, de suivi et de supervision <br />
                        – application complète de gestion de prêts
                    </p>
                    <p className="lead">
                      Je privilégie un code clair, robuste et évolutif, avec un souci constant de qualité et de performance. 
                      Mon objectif est de développer des solutions efficaces qui apportent une réelle valeur aux utilisateurs et aux entreprises.
                    </p>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;