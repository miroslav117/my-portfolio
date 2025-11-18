import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { ReactTyped } from 'react-typed';

const Hero = () => {
  return (
    <section id="home" className="hero-section" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + '/assets/profile.png'})` }}>
      <Container>
        <Row>
          <Col lg={12}>
            <div className="text-center">
              <h1 className="hero-title">Albert Emmanuel NANGA</h1>
              <p className="hero-subtitle">
                Je suis {' '}
                <ReactTyped
                  strings={['Ingénieur Systèmes', 'Developpeur Web Full Stack', 'DevOps', 'Intégrateur Systèmes']}
                  typeSpeed={80}
                  backSpeed={30}
                  loop
                />
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;