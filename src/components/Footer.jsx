import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export const Footer = () => {
  return (
    <footer className="footer-custom py-4 mt-auto">
      <Container>
        <Row className="align-items-center justify-content-between text-center text-md-start">
          <Col md={6} className="mb-2 mb-md-0">
            <span className="text-secondary small">
              © {new Date().getFullYear()} Laptop Store Manager. Created for <strong>FER202 (ReactJS)</strong> Course.
            </span>
          </Col>
          <Col md={6} className="text-md-end">
            <span className="text-secondary small">
              Assignment: <strong>Custom React Web Application</strong> | Student: <strong>Nguyen Duy</strong>
            </span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
