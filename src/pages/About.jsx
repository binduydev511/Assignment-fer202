import React, { useState } from 'react';

export const About = () => {
  // LO6: useState for interactive accordion
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (index) => {
    setOpenItem(openItem === index ? null : index);
  };

  const loItems = [
    {
      title: 'LO1: Project Setup & Git Version Control',
      content: 'Built on Vite + React. Git initialized with 5+ meaningful commits documenting development progression.',
    },
    {
      title: 'LO2: Reusable Component in Class & Functional Forms',
      content: 'InfoDisplayClass.jsx (extends React.Component) and InfoDisplayFunctional.jsx (functional with destructuring) both render on the Home Page.',
    },
    {
      title: 'LO3: Modern ES6 & JSX Syntax',
      content: 'Arrow functions for all components and handlers. Template literals for dynamic strings. Destructuring for props, state, and payloads.',
    },
    {
      title: 'LO4: Styling with Bootstrap & Custom CSS',
      content: 'Bootstrap imported for baseline. Custom index.css provides product card grid, table styling, form layouts, and detail page design.',
    },
    {
      title: 'LO5: React Router with 3+ Routes',
      content: 'Home (/), Product Manager (/feature), About (/about), Product Detail (/feature/:id), Edit (/feature/:id/edit).',
    },
    {
      title: 'LO6: useState & useEffect Hooks',
      content: 'Form state management with useState. API data fetching with useEffect. Event handlers for add, delete, edit, and navigation.',
    },
    {
      title: 'LO7: API Fetch & Lazy Loading',
      content: 'Axios for REST API calls (GET, POST, PUT, DELETE) to json-server. ProductManager is lazy-loaded with React.lazy + Suspense.',
    },
    {
      title: 'LO8: Redux Toolkit Global State',
      content: 'Redux store with productSlice managing items, loading, error, and comparisonList. Async thunks for API operations.',
    },
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '5px' }}>Technical Specifications</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '25px' }}>
        FER202 Assignment - Learning Outcomes (LO1 - LO8) Mapping
      </p>

      {/* Project Info */}
      <div style={{ background: '#fff', border: '1px solid #ddd', borderRadius: '4px', padding: '15px', marginBottom: '20px' }}>
        <h4>Project: Laptop Store Manager</h4>
        <p style={{ color: '#555', fontSize: '0.9rem', marginBottom: 0 }}>
          A dynamic inventory dashboard using mock REST API (json-server) on port 3001. Redux Toolkit manages global state. Custom CSS provides consistent styling.
        </p>
      </div>

      {/* LO Accordion (LO6 - useState for interactivity) */}
      <h3 style={{ marginBottom: '15px' }}>Learning Outcomes</h3>
      {loItems.map((item, index) => (
        <div key={index} style={{ background: '#fff', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '8px', overflow: 'hidden' }}>
          <div
            onClick={() => toggleItem(index)}
            style={{
              padding: '12px 15px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              background: openItem === index ? '#f0f0f0' : '#fff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {item.title}
            <span>{openItem === index ? '▲' : '▼'}</span>
          </div>
          {openItem === index && (
            <div style={{ padding: '12px 15px', borderTop: '1px solid #eee', color: '#555', fontSize: '0.9rem' }}>
              {item.content}
            </div>
          )}
        </div>
      ))}

      {/* Student Info */}
      <div style={{ display: 'flex', gap: '15px', marginTop: '25px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '250px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px', padding: '15px' }}>
          <h5>Student Contribution</h5>
          <p style={{ margin: '4px 0', fontSize: '0.9rem' }}><strong>Student Name:</strong> Nguyen Duy</p>
          <p style={{ margin: '4px 0', fontSize: '0.9rem' }}><strong>Class:</strong> FER202 - ReactJS</p>
          <p style={{ margin: '4px 0', fontSize: '0.9rem' }}><strong>Project:</strong> Custom React Web Application</p>
          <p style={{ margin: '4px 0', fontSize: '0.9rem' }}><strong>Individual:</strong> 100%</p>
        </div>
        <div style={{ flex: 1, minWidth: '250px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px', padding: '15px' }}>
          <h5>Transparency & Resources</h5>
          <p style={{ color: '#555', fontSize: '0.9rem', marginBottom: 0 }}>
            All laptop data sourced from assignment document (asm.docx). No external assets loaded. Fully offline-capable.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
