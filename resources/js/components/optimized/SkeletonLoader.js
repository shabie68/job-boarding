import React from 'react';

const SkeletonLoader = ({ type = 'text', lines = 1, className = '' }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'text':
        return (
          <div className={`skeleton-text ${className}`}>
            {Array.from({ length: lines }).map((_, i) => (
              <div key={i} className="skeleton-line mb-2"></div>
            ))}
          </div>
        );
      case 'card':
        return (
          <div className={`card skeleton-card ${className}`}>
            <div className="skeleton-header mb-3"></div>
            <div className="skeleton-content">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton-line mb-2"></div>
              ))}
            </div>
            <div className="skeleton-footer mt-3"></div>
          </div>
        );
      case 'image':
        return (
          <div className={`skeleton-image ${className}`}>
            <div className="skeleton-image-content"></div>
          </div>
        );
      default:
        return (
          <div className={`skeleton-line ${className}`}></div>
        );
    }
  };

  return renderSkeleton();
};

export default SkeletonLoader;