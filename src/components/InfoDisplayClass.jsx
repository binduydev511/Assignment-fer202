import React, { Component } from 'react';
import PropTypes from 'prop-types';

export class InfoDisplayClass extends Component {
  render() {
    // Destructuring props (LO3)
    const { title, value, subtext, icon, colorClass } = this.props;

    return (
      <div className={`stat-card stat-card-class ${colorClass || 'primary-gradient'}`}>
        <div className="stat-card-overlay"></div>
        <div className="stat-card-content">
          <div className="stat-card-header d-flex justify-content-between align-items-center">
            <span className="stat-card-title">{title}</span>
            <span className="stat-card-icon">{icon}</span>
          </div>
          <div className="stat-card-body mt-3">
            <h2 className="stat-card-value">{value}</h2>
            {subtext && <p className="stat-card-subtext mb-0 mt-2">{subtext}</p>}
          </div>
          <div className="stat-card-badge">Class Component</div>
        </div>
      </div>
    );
  }
}

InfoDisplayClass.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  subtext: PropTypes.string,
  icon: PropTypes.string,
  colorClass: PropTypes.string,
};

export default InfoDisplayClass;
