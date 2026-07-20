import React, { Component } from 'react';

// LO2: Reusable component in CLASS form
class InfoDisplayClass extends Component {
  render() {
    const { title, value, subtext, icon } = this.props;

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
          (Class Component)
        </div>
      </div>
    );
  }
}

export default InfoDisplayClass;
