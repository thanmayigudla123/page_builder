import React from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { 
  Sliders, Type, Paintbrush, Move, LayoutGrid, 
  Settings, Image, Link, ChevronRight 
} from 'lucide-react';

const SPACING_OPTIONS = [
  { value: 'pt-8', label: '8 (Small)' },
  { value: 'pt-12', label: '12 (Medium)' },
  { value: 'pt-16', label: '16 (Large)' },
  { value: 'pt-20', label: '20 (Extra Large)' },
  { value: 'pt-24', label: '24 (Double XL)' },
  { value: 'pt-28', label: '28 (Triple XL)' },
  { value: 'pt-32', label: '32 (Max Space)' }
];

const RADIUS_OPTIONS = [
  { value: 'rounded-none', label: 'None (Boxy)' },
  { value: 'rounded-md', label: 'Medium (SaaS Default)' },
  { value: 'rounded-lg', label: 'Large (Modern Standard)' },
  { value: 'rounded-xl', label: 'Extra Large (Sleek)' },
  { value: 'rounded-[2rem]', label: 'Bubble (Organic Shape)' },
  { value: 'rounded-full', label: 'Pill Shape' }
];

const SHADOW_OPTIONS = [
  { value: 'shadow-none', label: 'None' },
  { value: 'shadow-sm', label: 'Small' },
  { value: 'shadow-md', label: 'Medium' },
  { value: 'shadow-lg', label: 'Large' },
  { value: 'shadow-xl', label: 'Extra Large' },
  { value: 'shadow-2xl', label: 'Glow Deep' }
];

export const RightSidebar = () => {
  const {
    sections, selectedSectionId, selectedElement,
    updateSectionStyle, updateSectionContent
  } = useBuilderStore();

  const selectedSection = sections.find(s => s.id === selectedSectionId);

  // Helper: check if we are currently editing a sub-element like a button or card
  const isEditingButton = selectedElement && 
    (selectedElement.field === 'primaryBtn' || selectedElement.field === 'secondaryBtn' || selectedElement.field === 'btn');

  const renderSectionStylesInspector = () => {
    if (!selectedSection) return null;
    const { id, type, variant, styles = {} } = selectedSection;

    return (
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-900">
          <Settings className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold text-slate-100 uppercase tracking-widest">
            {type}:{variant} Styles
          </span>
        </div>

        {/* 1. LAYOUT & TEXT ALIGNMENT */}
        <div className="flex flex-col gap-2.5 bg-slate-900/30 border border-slate-900 rounded-lg p-3">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-400/80" />
            <span>Layout & Spacing</span>
          </span>

          <div className="grid grid-cols-2 gap-2 mt-1">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Padding Top</label>
              <select
                value={styles.paddingTop || 'pt-16'}
                onChange={(e) => updateSectionStyle(id, 'paddingTop', e.target.value)}
                className="bg-slate-950 text-xs text-slate-350 border border-slate-850 rounded px-2.5 py-1.5 focus:outline-none"
              >
                {SPACING_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            
            <div className="flex flex-col gap-1 text-left">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Padding Bottom</label>
              <select
                value={styles.paddingBottom || 'pb-16'}
                onChange={(e) => updateSectionStyle(id, 'paddingBottom', e.target.value)}
                className="bg-slate-950 text-xs text-slate-350 border border-slate-850 rounded px-2.5 py-1.5 focus:outline-none"
              >
                {SPACING_OPTIONS.map(opt => <option key={opt.value} value={opt.value.replace('pt-', 'pb-')}>{opt.label}</option>)}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-left mt-1.5">
            <label className="text-[9px] font-bold text-slate-500 uppercase">Horizontal Text Alignment</label>
            <div className="grid grid-cols-3 bg-slate-950 border border-slate-850 p-0.5 rounded text-xs font-semibold text-center mt-1">
              {['left', 'center', 'right'].map(align => (
                <button
                  key={align}
                  onClick={() => updateSectionStyle(id, 'align', align)}
                  className={`py-1.5 rounded capitalize ${styles.align === align || (!styles.align && align === 'center') ? 'bg-slate-800 text-indigo-400 font-bold' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {align}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. BACKGROUND PAINTInspector */}
        <div className="flex flex-col gap-2.5 bg-slate-900/30 border border-slate-900 rounded-lg p-3">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Paintbrush className="w-3.5 h-3.5 text-indigo-400/80" />
            <span>Colors & Backgrounds</span>
          </span>

          <div className="flex flex-col gap-2.5 text-left mt-1">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Text Fill Color</label>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={styles.textColor || '#ffffff'} 
                  onChange={(e) => updateSectionStyle(id, 'textColor', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-800 bg-transparent cursor-pointer"
                />
                <input 
                  type="text" 
                  value={styles.textColor || '#ffffff'} 
                  onChange={(e) => updateSectionStyle(id, 'textColor', e.target.value)}
                  className="bg-slate-950 text-xs text-slate-300 border border-slate-850 rounded px-2 py-1.5 w-full font-mono focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Solid Background Fill</label>
              <div className="flex items-center gap-2">
                <input 
                  type="color" 
                  value={styles.bgColor || '#0f172a'} 
                  onChange={(e) => {
                    updateSectionStyle(id, 'bgColor', e.target.value);
                    updateSectionStyle(id, 'bgGradient', ''); // Override gradient
                  }}
                  className="w-8 h-8 rounded border border-slate-800 bg-transparent cursor-pointer"
                />
                <input 
                  type="text" 
                  value={styles.bgColor || '#0f172a'} 
                  onChange={(e) => {
                    updateSectionStyle(id, 'bgColor', e.target.value);
                    updateSectionStyle(id, 'bgGradient', '');
                  }}
                  className="bg-slate-950 text-xs text-slate-300 border border-slate-850 rounded px-2 py-1.5 w-full font-mono focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 mt-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Linear Gradient CSS Rule</label>
              <input
                type="text"
                value={styles.bgGradient || ''}
                onChange={(e) => {
                  updateSectionStyle(id, 'bgGradient', e.target.value);
                  updateSectionStyle(id, 'bgColor', '');
                }}
                className="bg-slate-950 text-xs text-indigo-400 font-mono border border-slate-850 rounded px-2.5 py-1.5 w-full focus:outline-none"
                placeholder="linear-gradient(90deg, #6366f1, #a855f7)"
              />
            </div>
            
            <div className="flex flex-col gap-1 mt-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Background Image URL</label>
              <input
                type="text"
                value={styles.bgImage || ''}
                onChange={(e) => updateSectionStyle(id, 'bgImage', e.target.value)}
                className="bg-slate-950 text-xs text-slate-300 border border-slate-850 rounded px-2.5 py-1.5 w-full focus:outline-none"
                placeholder="Enter image asset URL"
              />
            </div>
          </div>
        </div>

        {/* 3. GRID LAYOUT ADJUSTMENTS (FOR CARDS) */}
        {type === 'cards' && (
          <div className="flex flex-col gap-2.5 bg-slate-900/30 border border-slate-900 rounded-lg p-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5 text-indigo-400/80" />
              <span>Card Layout Columns</span>
            </span>

            <div className="flex flex-col gap-1 text-left mt-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Display Columns</label>
              <div className="grid grid-cols-4 bg-slate-950 border border-slate-850 p-0.5 rounded text-xs font-semibold text-center mt-1">
                {['1', '2', '3', '4'].map(col => (
                  <button
                    key={col}
                    onClick={() => updateSectionStyle(id, 'columns', col)}
                    className={`py-1.5 rounded ${styles.columns === col || (!styles.columns && col === '3') ? 'bg-slate-800 text-indigo-400 font-bold' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-slate-900 text-left">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Card Background Color</label>
              <input 
                type="text" 
                value={styles.cardBg || ''} 
                onChange={(e) => updateSectionStyle(id, 'cardBg', e.target.value)}
                className="bg-slate-950 text-xs text-slate-300 border border-slate-850 rounded px-2 py-1.5 focus:outline-none font-mono"
                placeholder="#1e293b"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-left mt-1">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Card Shadow</label>
                <select
                  value={styles.cardShadow || 'shadow-lg'}
                  onChange={(e) => updateSectionStyle(id, 'cardShadow', e.target.value)}
                  className="bg-slate-950 text-xs text-slate-350 border border-slate-850 rounded px-2 py-1 focus:outline-none"
                >
                  {SHADOW_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
              
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Card Hover</label>
                <select
                  value={styles.cardHover || 'hover:-translate-y-1'}
                  onChange={(e) => updateSectionStyle(id, 'cardHover', e.target.value)}
                  className="bg-slate-950 text-xs text-slate-355 border border-slate-850 rounded px-2 py-1 focus:outline-none"
                >
                  <option value="hover:-translate-y-1">Move Up</option>
                  <option value="hover:scale-[1.02]">Scale Up</option>
                  <option value="shadow-indigo-500/10">Indigo Glow</option>
                  <option value="hover:border-indigo-500/50">Indigo Border</option>
                  <option value="none">None</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderButtonInspector = () => {
    if (!selectedElement) return null;
    const { sectionId, field, index = null, subField = null } = selectedElement;
    const section = sections.find(s => s.id === sectionId);
    if (!section) return null;

    // Resolve target button object from card index or hero
    let buttonObj = null;
    if (index !== null) {
      // Button inside a card item
      buttonObj = section.content[field]?.[index];
    } else {
      // Direct button inside a Hero or CTA block
      buttonObj = section.content[field];
    }

    if (!buttonObj) return null;

    return (
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-900">
          <Link className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-bold text-slate-100 uppercase tracking-widest">
            CTA Button Styles
          </span>
        </div>

        {/* 1. BUTTON TEXT & LINKS */}
        <div className="flex flex-col gap-2.5 bg-slate-900/30 border border-slate-900 rounded-lg p-3">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Link className="w-3.5 h-3.5 text-indigo-400/80" />
            <span>URL Router & Links</span>
          </span>

          <div className="flex flex-col gap-2 text-left mt-1">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Button Anchor Text</label>
              <input
                type="text"
                value={buttonObj.text || ''}
                onChange={(e) => updateSectionContent(sectionId, field, e.target.value, index, 'text')}
                className="bg-slate-950 text-xs text-slate-100 border border-slate-850 rounded px-2.5 py-1.5 w-full focus:outline-none"
              />
            </div>
            
            <div className="flex flex-col gap-1 mt-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Redirection link (URL)</label>
              <input
                type="text"
                value={buttonObj.url || ''}
                onChange={(e) => updateSectionContent(sectionId, field, e.target.value, index, 'url')}
                className="bg-slate-950 text-xs text-indigo-400 font-mono border border-slate-850 rounded px-2.5 py-1.5 w-full focus:outline-none"
                placeholder="https://example.com"
              />
            </div>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-900">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Open in new tab</span>
              <button
                onClick={() => {
                  const targetVal = buttonObj.target === '_blank' ? '_self' : '_blank';
                  updateSectionContent(sectionId, field, targetVal, index, 'target');
                }}
                className={`text-xs px-2.5 py-1 rounded font-semibold transition ${buttonObj.target === '_blank' ? 'bg-indigo-600 text-white' : 'bg-slate-950 text-slate-500 border border-slate-850'}`}
              >
                {buttonObj.target === '_blank' ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>

        {/* 2. BUTTON DESIGN */}
        <div className="flex flex-col gap-2.5 bg-slate-900/30 border border-slate-900 rounded-lg p-3">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-400/80" />
            <span>Shapes & Shadows</span>
          </span>

          <div className="grid grid-cols-2 gap-2 text-left mt-1">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Button Variant</label>
              <select
                value={buttonObj.variant || 'primary'}
                onChange={(e) => updateSectionContent(sectionId, field, e.target.value, index, 'variant')}
                className="bg-slate-950 text-xs text-slate-350 border border-slate-850 rounded px-2 py-1.5 focus:outline-none"
              >
                <option value="primary">Solid Blue</option>
                <option value="secondary">Sleek Slate</option>
                <option value="gradient">Indigo Glow</option>
                <option value="solid-white">Solid White</option>
                <option value="outline">Thin Outline</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase">Button Size</label>
              <select
                value={buttonObj.size || 'md'}
                onChange={(e) => updateSectionContent(sectionId, field, e.target.value, index, 'size')}
                className="bg-slate-950 text-xs text-slate-350 border border-slate-850 rounded px-2 py-1.5 focus:outline-none"
              >
                <option value="sm">Small</option>
                <option value="md">Medium</option>
                <option value="lg">Large</option>
                <option value="xl">Extra Large</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-left mt-1.5">
            <label className="text-[9px] font-bold text-slate-500 uppercase">Button Border Radius</label>
            <select
              value={buttonObj.radius || 'rounded-md'}
              onChange={(e) => updateSectionContent(sectionId, field, e.target.value, index, 'radius')}
              className="bg-slate-950 text-xs text-slate-350 border border-slate-850 rounded px-2.5 py-1.5 focus:outline-none"
            >
              {RADIUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </div>
        </div>
      </div>
    );
  };

  return (
    <aside className="w-80 border-l border-slate-900 bg-slate-950 flex flex-col h-full select-none text-left p-4 overflow-y-auto z-30">
      
      {/* Renders Section Inspector */}
      {selectedSectionId && !isEditingButton && renderSectionStylesInspector()}

      {/* Renders Button Inspector */}
      {isEditingButton && renderButtonInspector()}

      {/* Empty State Properties Panel guide */}
      {!selectedSectionId && !isEditingButton && (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-950">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-500 mb-4">
            <Sliders className="w-5 h-5" />
          </div>
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-outfit">Properties Inspector</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed mt-2 max-w-[200px]">
            Click any section block wrapper or double-click button text directly on the canvas to configure margins, background colors, card grids, shadow rules, and redirects URL anchors.
          </p>
        </div>
      )}
    </aside>
  );
};
export default RightSidebar;
