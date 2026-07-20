import React from 'react';
import { Container, Row, Col, Card, Accordion } from 'react-bootstrap';

export const About = () => {
  return (
    <div className="about-page py-5 animate-fade-in">
      <Container>
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold text-white mb-2">Technical Specifications</h2>
          <p className="lead text-secondary">FER202 Assignment Learning Outcomes (LO1 - LO8) Mapping</p>
        </div>

        {/* Info Card */}
        <Card className="border-0 shadow-sm rounded-4 mb-5 card-dark-glass">
          <Card.Body className="p-4">
            <h4 className="fw-bold mb-3 text-white">Project Concept: Laptop Store Manager</h4>
            <p className="text-light-gray">
              This application serves as a dynamic inventory dashboard for a laptop shop. It utilizes a mock REST API server (`json-server`) running on port 3001, allowing standard CRUD operations. Redux Toolkit manages global data and async transactions. The interface utilizes a premium dark theme created with custom CSS overlays and responsive Bootstrap layouts.
            </p>
          </Card.Body>
        </Card>

        {/* LOs Details Accordion */}
        <h3 className="section-title mb-4">Demonstration of Learning Outcomes</h3>
        <Accordion defaultActiveKey="0" className="custom-accordion mb-5">
          <Accordion.Item eventKey="0">
            <Accordion.Header>LO1: Project Setup & Git Version Control</Accordion.Header>
            <Accordion.Body>
              <p>
                The project is built on <strong>Vite + React</strong>, serving as a modern, high-performance alternative to Create React App. Git was initialized in the repository directory, with a systematic series of at least 5 meaningful commits documenting the progression of building components, slices, CSS styling, and README files.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="1">
            <Accordion.Header>LO2: Reusable Component in Class & Functional Forms</Accordion.Header>
            <Accordion.Body>
              <p>
                To demonstrate parity in React paradigms, the statistic dashboard card component is written in two forms:
              </p>
              <ul>
                <li><code>InfoDisplayClass.jsx</code>: Extends <code>React.Component</code>, demonstrating lifecycle methods, prop types, and render declarations.</li>
                <li><code>InfoDisplayFunctional.jsx</code>: Utilizes a functional component structure with direct prop destructuring.</li>
              </ul>
              <p>Both are mounted on the Home Page and successfully render dynamic store data.</p>
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="2">
            <Accordion.Header>LO3: Modern ES6 & JSX Syntax</Accordion.Header>
            <Accordion.Body>
              <p>
                We leverage modern JavaScript practices throughout the project:
              </p>
              <ul>
                <li><strong>Arrow Functions:</strong> Used for all functional components, selectors, and utility mappings.</li>
                <li><strong>Template Literals:</strong> Used to inject dynamic properties (e.g. <code>{"`Price: ${price} đ`"}</code> and active class designations).</li>
                <li><strong>Destructuring:</strong> Extensively applied to props, state fields, and action payloads.</li>
              </ul>
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="3">
            <Accordion.Header>LO4: Styling Framework & Custom Overrides</Accordion.Header>
            <Accordion.Body>
              <p>
                The app uses <code>React-Bootstrap</code> components (Navbar, Grid, Container, Cards, Forms, Modals) for baseline responsive layouts. A custom stylesheet <code>index.css</code> has been written to provide a sleek dark theme with a glassmorphism aesthetic, custom grid styling, premium button overrides, hover transformations, and fade-in entry animations.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="4">
            <Accordion.Header>LO5: Router Configurations</Accordion.Header>
            <Accordion.Body>
              <p>
                We use <code>react-router-dom</code> to orchestrate navigation via three primary paths:
              </p>
              <ul>
                <li><strong>Home (<code>/</code>):</strong> Store analytics dashboard and core navigation.</li>
                <li><strong>Main Feature (<code>/feature</code>):</strong> Catalog database list, Add product forms, and Delete buttons.</li>
                <li><strong>About (<code>/about</code>):</strong> Curricular review, team structure, and source citations.</li>
              </ul>
              <p>Additionally, sub-routing covers product detail pages (<code>/feature/:id</code>) and update forms (<code>/feature/:id/edit</code>).</p>
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="5">
            <Accordion.Header>LO6: State Hooks & Event Interception</Accordion.Header>
            <Accordion.Body>
              <p>
                Local states are managed using <code>useState</code> for tracking form input validations (such as product name, description, price, and currentPrice in forms) and handling local navigation states. <code>useEffect</code> hooks trigger asynchronous thunks to load backend records and fetch detail parameters.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="6">
            <Accordion.Header>LO7: API Integration & Lazy Loading</Accordion.Header>
            <Accordion.Body>
              <p>
                Data fetching is handled using <strong>Axios</strong> queries targeting the <code>json-server</code> database. The components feature dedicated loading spinner animations and error alerts. To fulfill resource optimization requirements, the <strong>Main Feature page (Product Manager) is lazy loaded</strong> in <code>App.jsx</code> using <code>React.lazy</code> wrapped within a custom <code>Suspense</code> fallback container.
              </p>
            </Accordion.Body>
          </Accordion.Item>
          
          <Accordion.Item eventKey="7">
            <Accordion.Header>LO8: Redux Store Management & State Indicators</Accordion.Header>
            <Accordion.Body>
              <p>
                Global state management is orchestrated by <strong>Redux Toolkit (RTK)</strong>. The catalog list, selection actions, loading status, and error states are tracked in a unified store. To demonstrate global consumption, a comparison list state allows users to select laptops on their detail pages. The header navbar binds directly to this Redux state and dynamically updates total products and comparison counts.
              </p>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

        {/* Student & Transparency info */}
        <Row className="g-4">
          <Col md={6}>
            <Card className="border-0 shadow-sm rounded-4 h-100 card-dark-glass">
              <Card.Body className="p-4">
                <h5 className="fw-bold text-white mb-3">Student Contribution</h5>
                <p className="text-light-gray mb-1"><strong>Student Name:</strong> Nguyen Duy</p>
                <p className="text-light-gray mb-1"><strong>Class:</strong> FER202 - ReactJS</p>
                <p className="text-light-gray mb-1"><strong>Project Code:</strong> Custom React Web Application</p>
                <p className="text-light-gray mb-1"><strong>Individual Workload:</strong> 100% (Individual project submission)</p>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={6}>
            <Card className="border-0 shadow-sm rounded-4 h-100 card-dark-glass">
              <Card.Body className="p-4">
                <h5 className="fw-bold text-white mb-3">Transparency & Resources</h5>
                <p className="text-light-gray">
                  All laptop specifications, imagery, and prices were sourced directly from the assignment documentation sheet (<code>asm.docx</code>). External packages are standard tools listed in standard React assignments. The codebase is clean, written from scratch, and does not contain boilerplate mock data.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
