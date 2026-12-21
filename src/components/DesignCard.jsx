import React, { useEffect, useRef } from 'react';
import { Download, Check } from 'lucide-react';
import { renderPoster } from '../engine/templates';

export default function DesignCard({
  design,
  dimension,
  data,
  assets,
  isSelected,
  fontsLoaded,
  onSelect,
  onDownload,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Render crisp thumbnail scaled cleanly from exact HD logical dimensions (100% WYSIWYG!)
    const thumbW = 420;
    const thumbH = Math.round((thumbW * dimension.height) / dimension.width);
    renderPoster(canvas, design.id, thumbW, thumbH, data, assets, dimension.width, dimension.height);
  }, [design.id, dimension, data, assets, fontsLoaded]);

  return (
    <div
      className={`design-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(design.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(design.id);
        }
      }}
    >
      <div className="design-card-preview">
        <canvas ref={canvasRef} className="design-thumb-canvas" />
        <span className="design-number-badge">#{design.number}</span>
        {isSelected && (
          <span className="design-selected-pill">
            <Check size={13} /> Selected
          </span>
        )}
      </div>

      <div className="design-card-meta">
        <div className="design-card-title-row">
          <div>
            <div className="design-card-name">{design.name}</div>
            <div className="design-card-cat">{design.category}</div>
          </div>
          <button
            type="button"
            className="card-jpg-btn"
            title={`Download ${design.name} as JPG`}
            onClick={(e) => {
              e.stopPropagation();
              onDownload(design.id);
            }}
          >
            <Download size={14} />
            <span>JPG</span>
          </button>
        </div>
        <div className="swatch-row">
          {design.swatches.map((hex, idx) => (
            <span key={idx} className="swatch-dot" style={{ backgroundColor: hex }} />
          ))}
        </div>
      </div>
    </div>
  );
}
