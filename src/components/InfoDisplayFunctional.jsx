import React from 'react';

// LO2: Reusable component in FUNCTIONAL form
const InfoDisplayFunctional = ({ title, value, subtext, icon }) => {
  return (
    <div style={{
      flex: 1,
      minWidth: '200px',
      background: '#fff',
      border: '1px solid #ddd',
      borderRadius: '4px',
      padding: '15px',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>{icon}</div>
      <div style={{ fontSize: '0.85rem', color: '#666', textTransform: 'uppercase', fontWeight: 600 }}>
        {title}
      </div>
      <div style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '5px 0' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.8rem', color: '#999' }}>
        {subtext}
      </div>
      <div style={{ fontSize: '0.65rem', color: '#aaa', marginTop: '8px', fontStyle: 'italic' }}>
        (Functional Component)
      </div>
    </div>
  );
};

export default InfoDisplayFunctional;
