import React, { useRef, useEffect, useState } from 'react';
import { GlassSurface } from '../ui/GlassSurface';
import { MAP_PROVIDERS } from '../../config/mapConfig';
import { APP_MODES } from '../../services/geofenceService';

export function CommandStack({
  selectedBuilding,
  onClearBuilding,
  currentMode = APP_MODES.CAMPUS_MODE,
  isInsideCampus = true,
  distanceToCampusKm = 0,
  onSwitchMode,
  isTopView = false,
  onToggleViewMode,
  currentProvider = MAP_PROVIDERS.GOOGLE,
  onSwitchProvider,
  onLocateMe,
  isGpsActive = false,
  isGpsLoading = false,
  bearing = 0,
  onResetNorth,
  onOpenSearch,
  onOpenAdmin,
  onOpenIntro,
  currentUser = null,
  onOpenProfile,
  theme = 'light',
  onToggleTheme,
  isGridAudit = false,
  onToggleGridAudit,
}) {
  const [showStyleMenu, setShowStyleMenu] = useState(false);
  const [showOverflowMenu, setShowOverflowMenu] = useState(false);
  const styleMenuRef = useRef(null);
  const overflowMenuRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (styleMenuRef.current && !styleMenuRef.current.contains(e.target)) {
        setShowStyleMenu(false);
      }
      if (overflowMenuRef.current && !overflowMenuRef.current.contains(e.target)) {
        setShowOverflowMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut '/' to trigger search
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        onOpenSearch?.();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  const mapStyles = [
    { id: MAP_PROVIDERS.GOOGLE, label: 'Google Ultra-HD', badge: 'Satellite' },
    { id: MAP_PROVIDERS.ESRI, label: 'Esri World Imagery', badge: 'HD Satellite' },
    { id: MAP_PROVIDERS.MAPLIBRE, label: 'MapLibre Maps', badge: 'OSM Standard' },
    { id: MAP_PROVIDERS.MAPTILER, label: 'MapTiler Satellite', badge: 'Vector/Raster' },
    { id: MAP_PROVIDERS.TOPO, label: 'Campus 3D Models', badge: 'Interactive 3D' },
  ];

  const currentStyleLabel = mapStyles.find((s) => s.id === currentProvider)?.label || 'Google Ultra-HD';

  return (
    <div
      className="flex flex-col gap-2.5 w-full max-w-[430px] pointer-events-auto select-none font-sans"
      style={{ fontFamily: 'var(--font-ui)' }}
      role="region"
      aria-label="Navigation Command Stack"
    >
      {/* ROW A: Brand + Breadcrumb + Campus-Mode Pill */}
      <GlassSurface
        radius="card"
        className="h-[54px] px-3.5 flex items-center justify-between gap-2.5 shrink-0 transition-all"
      >
        <button
          type="button"
          onClick={onOpenIntro}
          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
          title="Return to MapWave Intro"
        >
          {/* Logo Mark */}
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
          </div>

          {/* Wordmark & Breadcrumb */}
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-[13px] font-extrabold tracking-tight text-[var(--glass-text)] group-hover:text-blue-600 transition-colors">
                MAPWAVE
              </span>
              <span className="text-[10px] font-semibold text-blue-600 tracking-wide uppercase">
                JSSATE
              </span>
            </div>
            <span className="text-[11px] text-[var(--glass-text-muted)] truncate mt-0.5 font-medium">
              {selectedBuilding
                ? selectedBuilding.shortName || selectedBuilding.name.split('(')[0]
                : 'Bengaluru Campus Portal'}
            </span>
          </div>
        </button>

        {/* Right Actions: Campus Mode Pill + Profile Avatar */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              const nextMode =
                currentMode === APP_MODES.CAMPUS_MODE
                  ? APP_MODES.EXPLORE_MODE
                  : APP_MODES.CAMPUS_MODE;
              onSwitchMode?.(nextMode);
            }}
            title={isInsideCampus ? 'Inside authoritative campus geofence' : 'Outside campus perimeter'}
            className="h-[32px] px-3 rounded-full glass-child flex items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer shrink-0 shadow-sm"
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isInsideCampus
                  ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]'
                  : 'bg-amber-500 animate-pulse'
              }`}
            />
            <span className="tracking-tight font-medium text-[var(--glass-text)]">
              {currentMode === APP_MODES.CAMPUS_MODE ? 'Campus Mode' : 'Explore Mode'}
            </span>
          </button>

          {/* Profile Avatar Trigger */}
          {currentUser && (
            <button
              type="button"
              onClick={onOpenProfile}
              title={`${currentUser.name} (${currentUser.dept}) • View Student Passport`}
              className="relative w-8 h-8 rounded-full overflow-hidden border border-[var(--glass-child-border)] shadow-sm shrink-0 cursor-pointer tap-feedback active:scale-95 hover:ring-2 hover:ring-blue-500/30"
            >
              <img
                src={currentUser.photo || '/images/student_photo.jpg'}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-blue-600 border border-white" />
            </button>
          )}
        </div>
      </GlassSurface>

      {/* ROW B: Search Bar (46px) with Keyboard Shortcut "/" */}
      <GlassSurface
        radius="card"
        interactive
        onClick={onOpenSearch}
        className="h-[46px] px-3.5 flex items-center justify-between gap-3 shrink-0 group"
      >
        <div className="flex items-center gap-2.5 min-w-0 text-[var(--glass-text-secondary)] group-hover:text-[var(--glass-text)] transition-colors">
          <svg className="w-4 h-4 text-[var(--glass-text-muted)] group-hover:text-blue-600 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span className="text-[13px] font-normal truncate">
            Search buildings, rooms, labs and facilities...
          </span>
        </div>
        <kbd
          className="h-5 px-1.5 rounded-[6px] text-[11px] font-mono font-medium text-[var(--glass-text-muted)] glass-child flex items-center justify-center shrink-0"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          /
        </kbd>
      </GlassSurface>

      {/* ROW C: Clean Controls Row (2D/3D Toggle + Basemap Style + Overflow Menu) */}
      <GlassSurface
        radius="card"
        className="h-[44px] px-2 flex items-center justify-between gap-2 shrink-0 relative"
      >
        {/* 1. 2D / 3D Segmented Toggle */}
        <div className="flex items-center p-0.5 rounded-full glass-child shrink-0">
          <button
            type="button"
            onClick={() => onToggleViewMode?.('top')}
            className={`h-[28px] px-3 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              isTopView
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-[var(--glass-text-secondary)] hover:text-[var(--glass-text)]'
            }`}
          >
            2D
          </button>
          <button
            type="button"
            onClick={() => onToggleViewMode?.('3d')}
            className={`h-[28px] px-3 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
              !isTopView
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-[var(--glass-text-secondary)] hover:text-[var(--glass-text)]'
            }`}
          >
            3D
          </button>
        </div>

        {/* 2. Basemap Dropdown Trigger */}
        <div className="relative flex-1 flex justify-center" ref={styleMenuRef}>
          <button
            type="button"
            onClick={() => setShowStyleMenu(!showStyleMenu)}
            className="h-[32px] px-3 rounded-full glass-child text-xs font-semibold flex items-center gap-2 shadow-sm cursor-pointer transition-all"
          >
            <span className="w-1.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)] shrink-0" />
            <span className="truncate max-w-[140px] font-semibold text-[var(--glass-text)]">{currentStyleLabel}</span>
            <svg
              className={`w-3.5 h-3.5 text-[var(--glass-text-muted)] transition-transform ${showStyleMenu ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showStyleMenu && (
            <GlassSurface
              radius="card"
              className="absolute top-[40px] left-0 w-60 p-2 shadow-2xl z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150"
            >
              <span className="px-2.5 py-1 text-[10px] font-mono text-[var(--glass-text-muted)] uppercase tracking-wider font-semibold">
                Imagery Providers
              </span>
              {mapStyles.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSwitchProvider?.(item.id);
                    setShowStyleMenu(false);
                  }}
                  className={`w-full px-2.5 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    currentProvider === item.id
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-[var(--glass-text)] hover:bg-[var(--glass-child-hover)]'
                  }`}
                >
                  <span className="font-semibold">{item.label}</span>
                  <span className={`text-[10px] font-mono ${currentProvider === item.id ? 'text-white/80' : 'text-[var(--glass-text-muted)]'}`}>
                    {item.badge}
                  </span>
                </button>
              ))}
            </GlassSurface>
          )}
        </div>

        {/* 3. Overflow / Theme / Intro Menu */}
        <div className="relative shrink-0" ref={overflowMenuRef}>
          <button
            type="button"
            onClick={() => setShowOverflowMenu(!showOverflowMenu)}
            title="More Options"
            aria-label="More Options"
            className="h-[32px] w-[32px] rounded-full glass-child flex items-center justify-center text-[var(--glass-text-secondary)] hover:text-[var(--glass-text)] cursor-pointer transition-all"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="1.5" />
              <circle cx="19" cy="12" r="1.5" />
              <circle cx="5" cy="12" r="1.5" />
            </svg>
          </button>

          {showOverflowMenu && (
            <GlassSurface
              radius="card"
              className="absolute top-[40px] right-0 w-56 p-2 shadow-2xl z-50 flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-150"
            >
              {currentUser && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenProfile?.();
                    setShowOverflowMenu(false);
                  }}
                  className="w-full px-2.5 py-2 rounded-xl text-left text-xs font-semibold text-blue-600 bg-blue-500/10 hover:bg-blue-500/20 flex items-center gap-2.5 cursor-pointer transition-colors"
                >
                  <img
                    src={currentUser.photo || '/images/student_photo.jpg'}
                    alt={currentUser.name}
                    className="w-5 h-5 rounded-full object-cover border border-blue-400"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="truncate">{currentUser.name}</span>
                    <span className="text-[10px] font-mono font-normal opacity-80">USN: {currentUser.usn}</span>
                  </div>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onToggleTheme?.();
                  setShowOverflowMenu(false);
                }}
                className="w-full px-2.5 py-1.5 rounded-xl text-left text-xs font-medium text-[var(--glass-text)] hover:bg-[var(--glass-child-hover)] flex items-center justify-between cursor-pointer"
              >
                <span>Theme: {theme === 'light' ? 'Light' : 'Dark'}</span>
                <span className="text-xs">{theme === 'light' ? '☀️' : '🌙'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleGridAudit?.();
                  setShowOverflowMenu(false);
                }}
                className="w-full px-2.5 py-1.5 rounded-xl text-left text-xs font-medium text-[var(--glass-text)] hover:bg-[var(--glass-child-hover)] flex items-center justify-between cursor-pointer"
              >
                <span>8px Grid Audit</span>
                <span className={`text-[10px] font-mono ${isGridAudit ? 'text-emerald-500' : 'text-[var(--glass-text-muted)]'}`}>
                  {isGridAudit ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenIntro?.();
                  setShowOverflowMenu(false);
                }}
                className="w-full px-2.5 py-1.5 rounded-xl text-left text-xs font-medium text-[var(--glass-text)] hover:bg-[var(--glass-child-hover)] flex items-center gap-2 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 text-[var(--glass-text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>INTRO</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenAdmin?.();
                  setShowOverflowMenu(false);
                }}
                className="w-full px-2.5 py-1.5 rounded-xl text-left text-xs font-medium text-[var(--glass-text)] hover:bg-[var(--glass-child-hover)] flex items-center gap-2 cursor-pointer"
              >
                <span>Admin Console</span>
              </button>
            </GlassSurface>
          )}
        </div>
      </GlassSurface>
    </div>
  );
}

export default CommandStack;
