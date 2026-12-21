import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Palette,
  RotateCcw,
  Sliders,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { DESIGNS, DIMENSIONS, RANK_PRESETS, THEMES } from './data/presets';
import { renderPoster } from './engine/templates';
import DesignCard from './components/DesignCard';

function sanitizeFilePart(str) {
  return (str || 'poster')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
}

export default function App() {
  const [name, setName] = useState('MR. MANAV');
  const [rank, setRank] = useState('XPR3T MANAGER RANK');
  const [subtitle, setSubtitle] = useState('OFFICIAL RANK ACHIEVEMENT');
  const [congrats, setCongrats] = useState('CONGRATULATIONS');
  const [customFooter, setCustomFooter] = useState('');
  const [logoMode, setLogoMode] = useState('wordmark'); // 'wordmark' | 'emblem' | 'both'

  const [selectedDimensionId, setSelectedDimensionId] = useState(DIMENSIONS[0].id);
  const [selectedDesignId, setSelectedDesignId] = useState(DESIGNS[0].id);
  const [selectedThemeId, setSelectedThemeId] = useState(THEMES[0].id);

  const [userPhoto, setUserPhoto] = useState(null);
  const [userPhotoPreviewUrl, setUserPhotoPreviewUrl] = useState(null);
  const [photoOpts, setPhotoOpts] = useState({
    zoom: 1.05,
    offsetX: 0,
    offsetY: -8,
    enhance: true,
  });

  const [circleLogoImg, setCircleLogoImg] = useState(null);
  const [wordmarkLogoImg, setWordmarkLogoImg] = useState(null);
  const [wordmarkLogoLightImg, setWordmarkLogoLightImg] = useState(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [toast, setToast] = useState(null);

  const mainCanvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const dimension = useMemo(
    () => DIMENSIONS.find((d) => d.id === selectedDimensionId) || DIMENSIONS[0],
    [selectedDimensionId]
  );

  const selectedDesign = useMemo(
    () => DESIGNS.find((d) => d.id === selectedDesignId) || DESIGNS[0],
    [selectedDesignId]
  );

  const posterData = useMemo(
    () => ({
      name,
      rank,
      subtitle,
      congrats,
      footer: customFooter,
      logoMode,
      themeId: selectedThemeId,
      photoOpts,
    }),
    [name, rank, subtitle, congrats, customFooter, logoMode, selectedThemeId, photoOpts]
  );

  const assets = useMemo(
    () => ({
      circleLogo: circleLogoImg,
      wordmarkLogo: wordmarkLogoImg,
      wordmarkLogoLight: wordmarkLogoLightImg,
      userPhoto,
    }),
    [circleLogoImg, wordmarkLogoImg, wordmarkLogoLightImg, userPhoto]
  );

  // Load official transparent brand logos & wait for Google Fonts
  useEffect(() => {
    const cImg = new Image();
    cImg.crossOrigin = 'anonymous';
    cImg.onload = () => setCircleLogoImg(cImg);
    cImg.src = '/assets/xpr3t-circle.png';

    const wImg = new Image();
    wImg.crossOrigin = 'anonymous';
    wImg.onload = () => setWordmarkLogoImg(wImg);
    wImg.src = '/assets/xpr3t-wordmark-hd.png?v=7';

    const wlImg = new Image();
    wlImg.crossOrigin = 'anonymous';
    wlImg.onload = () => setWordmarkLogoLightImg(wlImg);
    wlImg.src = '/assets/xpr3t-wordmark-hd-light.png?v=7';

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setFontsLoaded(true));
    } else {
      setFontsLoaded(true);
    }
  }, []);

  // Render main preview canvas whenever inputs change
  useEffect(() => {
    const canvas = mainCanvasRef.current;
    if (!canvas) return;
    renderPoster(canvas, selectedDesign.id, dimension.width, dimension.height, posterData, assets);
  }, [selectedDesign.id, dimension, posterData, assets, fontsLoaded]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handlePhotoFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please upload a valid image file (JPG, PNG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      const img = new Image();
      img.onload = () => {
        setUserPhoto(img);
        setUserPhotoPreviewUrl(dataUrl);
        showToast('Photo uploaded! All 10 designs updated.');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handlePhotoFile(file);
  };

  const clearPhoto = () => {
    setUserPhoto(null);
    setUserPhotoPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const downloadJpg = (designId = selectedDesign.id) => {
    const designObj = DESIGNS.find((d) => d.id === designId) || selectedDesign;
    const offscreen = document.createElement('canvas');
    renderPoster(offscreen, designObj.id, dimension.width, dimension.height, posterData, assets);

    // Strictly JPG export at high quality (0.95)
    const jpgUrl = offscreen.toDataURL('image/jpeg', 0.95);
    const link = document.createElement('a');
    const safeName = sanitizeFilePart(name || 'Achiever');
    link.download = `Xpr3t_${safeName}_Design${designObj.number}_${dimension.width}x${dimension.height}.jpg`;
    link.href = jpgUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Downloaded Design #${designObj.number} (${dimension.width}×${dimension.height} JPG)`);
  };

  const downloadAllDesigns = async () => {
    if (downloadingAll) return;
    setDownloadingAll(true);
    showToast('Generating all 10 HD JPG posters...');
    try {
      for (let i = 0; i < DESIGNS.length; i++) {
        downloadJpg(DESIGNS[i].id);
        await new Promise((r) => setTimeout(r, 240));
      }
      showToast('All 10 JPG posters downloaded!');
    } finally {
      setDownloadingAll(false);
    }
  };

  const stepDesign = (dir) => {
    const idx = DESIGNS.findIndex((d) => d.id === selectedDesign.id);
    const nextIdx = (idx + dir + DESIGNS.length) % DESIGNS.length;
    setSelectedDesignId(DESIGNS[nextIdx].id);
  };

  return (
    <div className="app-shell">
      {/* Top Studio Header */}
      <header className="studio-header">
        <div className="brand-left">
          <div className="brand-avatar-wrap">
            <img src="/assets/xpr3t-circle.png" alt="Xpr3t Logo" className="brand-avatar" />
          </div>
          <div>
            <div className="brand-title">
              <span className="brand-gradient">Xpr3t</span> Poster Studio
            </div>
            <div className="brand-subtitle">Trust, Access &amp; Economic Stake • Crypto Achievement Generator</div>
          </div>
        </div>

        <div className="header-actions">
          <div className="dim-pill">
            <Maximize2 size={14} />
            <span>
              {dimension.width} × {dimension.height} px • JPG Only
            </span>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={downloadAllDesigns}
            disabled={downloadingAll}
          >
            <Layers size={16} />
            <span>{downloadingAll ? 'Exporting 10...' : 'Download All 10 JPG'}</span>
          </button>
          <button type="button" className="btn-primary" onClick={() => downloadJpg(selectedDesign.id)}>
            <Download size={16} />
            <span>Download JPG</span>
          </button>
        </div>
      </header>

      {/* Main Studio Body */}
      <div className="studio-layout">
        {/* Left Control Sidebar */}
        <aside className="control-panel">
          {/* 1. Achiever Details */}
          <section className="panel-card">
            <div className="panel-card-header">
              <Sparkles size={16} className="accent-cyan" />
              <h2>1. Achiever Details</h2>
            </div>

            <div className="field-group">
              <label htmlFor="achiever-name">Achiever Name</label>
              <input
                id="achiever-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. MR. MANAV"
                maxLength={42}
              />
            </div>

            <div className="field-group">
              <label htmlFor="achiever-rank">Rank / Achievement Title</label>
              <input
                id="achiever-rank"
                type="text"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                placeholder="e.g. XPR3T MANAGER RANK"
                maxLength={48}
              />
              <div className="preset-chips">
                {RANK_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`chip ${rank.toUpperCase() === preset ? 'active' : ''}`}
                    onClick={() => setRank(preset)}
                  >
                    {preset.replace('XPR3T ', '')}
                  </button>
                ))}
              </div>
            </div>

            {/* Photo Upload */}
            <div className="field-group">
              <label>Achiever Portrait Photo</label>
              <div
                className={`upload-zone ${isDragging ? 'dragging' : ''} ${userPhotoPreviewUrl ? 'has-photo' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handlePhotoFile(e.target.files?.[0])}
                />
                {userPhotoPreviewUrl ? (
                  <div className="uploaded-preview-row">
                    <img src={userPhotoPreviewUrl} alt="Uploaded portrait" className="uploaded-thumb" />
                    <div className="uploaded-info">
                      <div className="uploaded-title">Portrait Ready</div>
                      <div className="uploaded-hint">Click to replace photo</div>
                    </div>
                    <button
                      type="button"
                      className="icon-danger-btn"
                      title="Remove photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearPhoto();
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ) : (
                  <div className="upload-empty">
                    <Upload size={22} className="accent-cyan" />
                    <div className="upload-main-text">Click or drag &amp; drop photo</div>
                    <div className="upload-sub-text">Portrait photo (JPG, PNG, WEBP)</div>
                  </div>
                )}
              </div>
            </div>

            {/* Photo Framing Controls */}
            {userPhoto && (
              <div className="photo-sliders">
                <div className="sliders-header">
                  <span>
                    <Sliders size={13} /> Photo Framing
                  </span>
                  <button
                    type="button"
                    className="reset-link"
                    onClick={() => setPhotoOpts({ zoom: 1.05, offsetX: 0, offsetY: -8, enhance: true })}
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>

                <label className="slider-row">
                  <span>Zoom ({Math.round(photoOpts.zoom * 100)}%)</span>
                  <input
                    type="range"
                    min="0.75"
                    max="2.2"
                    step="0.05"
                    value={photoOpts.zoom}
                    onChange={(e) => setPhotoOpts((p) => ({ ...p, zoom: parseFloat(e.target.value) }))}
                  />
                </label>

                <label className="slider-row">
                  <span>Move Left / Right</span>
                  <input
                    type="range"
                    min="-100"
                    max="100"
                    step="2"
                    value={photoOpts.offsetX}
                    onChange={(e) => setPhotoOpts((p) => ({ ...p, offsetX: parseInt(e.target.value, 10) }))}
                  />
                </label>

                <label className="slider-row">
                  <span>Move Up / Down</span>
                  <input
                    type="range"
                    min="-100"
                    max="100"
                    step="2"
                    value={photoOpts.offsetY}
                    onChange={(e) => setPhotoOpts((p) => ({ ...p, offsetY: parseInt(e.target.value, 10) }))}
                  />
                </label>

                <label className="toggle-row">
                  <input
                    type="checkbox"
                    checked={photoOpts.enhance}
                    onChange={(e) => setPhotoOpts((p) => ({ ...p, enhance: e.target.checked }))}
                  />
                  <span>Studio Color &amp; Contrast Boost</span>
                </label>
              </div>
            )}
          </section>

          {/* 2. Color Theme Selector (5 Themes) */}
          <section className="panel-card">
            <div className="panel-card-header">
              <Palette size={16} className="accent-cyan" />
              <h2>2. Poster Color Theme (5 Themes)</h2>
            </div>

            <div className="theme-list">
              {THEMES.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  className={`theme-option ${selectedThemeId === th.id ? 'active' : ''}`}
                  onClick={() => setSelectedThemeId(th.id)}
                >
                  <div className="theme-swatches">
                    {th.swatches.map((hex, i) => (
                      <span key={i} className="theme-swatch" style={{ backgroundColor: hex }} />
                    ))}
                  </div>
                  <div className="theme-info">
                    <div className="theme-name">{th.name}</div>
                  </div>
                  <span className={`theme-badge ${th.isLight ? 'bright' : ''}`}>{th.tag}</span>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Poster Dimension */}
          <section className="panel-card">
            <div className="panel-card-header">
              <Maximize2 size={16} className="accent-purple" />
              <h2>3. Portrait Dimension</h2>
            </div>

            <div className="dimension-grid">
              {DIMENSIONS.map((dim) => (
                <button
                  key={dim.id}
                  type="button"
                  className={`dim-card ${selectedDimensionId === dim.id ? 'active' : ''}`}
                  onClick={() => setSelectedDimensionId(dim.id)}
                >
                  <div className="dim-card-top">
                    <span className="dim-ratio">{dim.ratio}</span>
                    <span className="dim-tag">{dim.tag}</span>
                  </div>
                  <div className="dim-label">{dim.label}</div>
                  <div className="dim-px">
                    {dim.width} × {dim.height} px
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 4. Brand & Text Customization */}
          <section className="panel-card">
            <div className="panel-card-header">
              <ImageIcon size={16} className="accent-cyan" />
              <h2>4. Logo &amp; Text Options</h2>
            </div>

            <div className="field-group">
              <label>Xpr3t Logo Style</label>
              <div className="segmented-control">
                {[
                  { id: 'wordmark', label: '3D Wordmark' },
                  { id: 'emblem', label: 'Circle Logo' },
                  { id: 'both', label: 'Both' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={logoMode === opt.id ? 'active' : ''}
                    onClick={() => setLogoMode(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="subtitle-input">Top Recognition Line</label>
              <input
                id="subtitle-input"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="OFFICIAL RANK ACHIEVEMENT"
              />
            </div>

            <div className="field-group">
              <label htmlFor="congrats-input">Headline</label>
              <input
                id="congrats-input"
                type="text"
                value={congrats}
                onChange={(e) => setCongrats(e.target.value)}
                placeholder="CONGRATULATIONS"
              />
            </div>

            <div className="field-group">
              <label htmlFor="footer-input">Custom Footer (optional)</label>
              <input
                id="footer-input"
                type="text"
                value={customFooter}
                onChange={(e) => setCustomFooter(e.target.value)}
                placeholder={`Congratulations to ${name || 'Mr. Manav'} for achieving ${rank || 'XPR3T Manager rank'}.`}
              />
            </div>
          </section>
        </aside>

        {/* Right Stage: Live HD Preview + 10 Designs Gallery */}
        <main className="stage-area">
          {/* Active Poster HD Preview */}
          <section className="preview-stage-card">
            <div className="preview-stage-topbar">
              <div>
                <div className="active-design-kicker">
                  DESIGN #{selectedDesign.number} OF 10 • {selectedDesign.category.toUpperCase()}
                </div>
                <h1 className="active-design-title">{selectedDesign.name}</h1>
                <p className="active-design-desc">{selectedDesign.description}</p>
              </div>

              <div className="preview-nav-controls">
                <button type="button" className="icon-nav-btn" onClick={() => stepDesign(-1)} title="Previous design">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" className="icon-nav-btn" onClick={() => stepDesign(1)} title="Next design">
                  <ChevronRight size={18} />
                </button>
                <button type="button" className="btn-primary" onClick={() => downloadJpg(selectedDesign.id)}>
                  <Download size={16} />
                  <span>Download JPG ({dimension.ratio})</span>
                </button>
              </div>
            </div>

            <div className="canvas-viewport">
              <canvas ref={mainCanvasRef} className="main-preview-canvas" />
            </div>
          </section>

          {/* 10 Professional Designs Selector Grid */}
          <section className="gallery-section">
            <div className="gallery-header">
              <div>
                <h2>Choose from 10 Professional Crypto Designs</h2>
                <p>Click any design to preview in full HD, or click JPG to download immediately.</p>
              </div>
              <span className="gallery-count-pill">10 Live Templates</span>
            </div>

            <div className="designs-grid">
              {DESIGNS.map((design) => (
                <DesignCard
                  key={design.id}
                  design={design}
                  dimension={dimension}
                  data={posterData}
                  assets={assets}
                  isSelected={design.id === selectedDesign.id}
                  fontsLoaded={fontsLoaded}
                  onSelect={setSelectedDesignId}
                  onDownload={downloadJpg}
                />
              ))}
            </div>
          </section>
        </main>
      </div>

      {toast && <div className="studio-toast">{toast}</div>}
    </div>
  );
}
