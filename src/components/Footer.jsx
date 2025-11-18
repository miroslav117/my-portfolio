import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#1e1e1e', color: 'white', padding: '2rem 0' }}>
      <Container>
        <Row>
          <Col lg={12}>
            <div className="text-center">
              <p className="mb-2">
                &copy; {new Date().getFullYear()} <strong>Emmanuel NANGA</strong>. All Rights Reserved
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

<Row className="justify-content-center text-center">
          <Col lg={8}>
            <h5 className="footer-title mb-3">Emmanuel Nanga</h5>

            <div className="footer-socials mb-3">
              <a 
                href="https://github.com/miroslav117"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-github"></i>
              </a>

              <a 
                href="https://www.linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a href="mailto:nanga7emmanuel@gmail.com">
                <i className="bi bi-envelope-fill"></i>
              </a>
            </div>

            <p className="footer-copy mb-0">
              © {new Date().getFullYear()} — Portfolio professionnel. Tous droits réservés.
            </p>
          </Col>
        </Row>