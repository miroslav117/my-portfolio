import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <Container>
        <Row className="justify-content-center text-center mb-4">
          <Col lg={8}>
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">
              Disponible pour des opportunités professionnelles, des projets freelance ou des collaborations.
            </p>
            <div className="title-line"></div>
          </Col>
        </Row>

        <Row className="text-center mt-4">
          <Col md={4} className="mb-4">
            <a 
                href="mailto:nanga7emmanuel@gmail.com"
            >
                <div className="contact-card">
                  <i className="bi bi-envelope-fill contact-icon"></i>
                  <h5>Email</h5>
                  <p className="text-muted">nanga7emmanuel@gmail.com</p>
                </div>
            </a>
          </Col>

          <Col md={4} className="mb-4">
            <a 
                href="tel:00237698661575"
            >
                <div className="contact-card">
                  <i className="bi bi-telephone-fill contact-icon"></i>
                  <h5>Téléphone</h5>
                  <p className="text-muted">+237 698 661 575</p>
                </div>
            </a>
          </Col>

          <Col md={4} className="mb-4">
             <a 
                href="https://www.linkedin.com/in/albert-emmanuelnanga-1962041a9" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-card">
                  <i className="bi bi-linkedin contact-icon"></i>
                  <h5>LinkedIn</h5>
                  <p className="text-muted">Albert-Emmanuel-Nanga</p>
                </div>
            </a>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
