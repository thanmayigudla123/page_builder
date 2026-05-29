import React from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import HeroComponents from './HeroComponents';
import CardComponents from './CardComponents';
import CTAComponents from './CTAComponents';
import CustomComponents from './CustomComponents';
import { ArrowUp, ArrowDown, Copy, Trash2 } from 'lucide-react';

export const SectionWrapper = ({ section, index, isFirst, isLast }) => {
  const { id, type } = section;
  const editorMode = useBuilderStore(state => state.editorMode);
  const selectedSectionId = useBuilderStore(state => state.selectedSectionId);
  const setSelectedSection = useBuilderStore(state => state.setSelectedSection);
  
  const moveSection = useBuilderStore(state => state.moveSection);
  const duplicateSection = useBuilderStore(state => state.duplicateSection);
  const deleteSection = useBuilderStore(state => state.deleteSection);

  const isSelected = selectedSectionId === id;

  const handleSectionSelect = (e) => {
    if (editorMode === 'edit') {
      e.stopPropagation();
      setSelectedSection(id);
    }
  };

  const renderComponent = () => {
    switch (type) {
      case 'hero':
        return <HeroComponents section={section} />;
      case 'cards':
        return <CardComponents section={section} />;
      case 'cta':
        return <CTAComponents section={section} />;
      case 'custom':
        return <CustomComponents section={section} />;
      default:
        return (
          <div className="p-12 text-center text-slate-500 bg-slate-900 border border-dashed border-slate-800">
            Unknown structural block type: {type}
          </div>
        );
    }
  };

  if (editorMode === 'preview') {
    return renderComponent();
  }

  return (
    <div 
      onClick={handleSectionSelect}
      className={`relative group transition-all duration-200 ${isSelected ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-950 z-20 shadow-2xl' : 'hover:ring-1 hover:ring-slate-700/80'}`}
    >
      {/* Floating Toolbar Overlays */}
      <div className="absolute -top-3 right-6 z-30 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-all duration-150 flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-md px-1.5 py-1 shadow-2xl">
        <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider px-1 mr-2 select-none">
          {type}:{section.variant || 'block'}
        </span>
        
        <button 
          onClick={(e) => { e.stopPropagation(); moveSection(id, 'up'); }}
          disabled={isFirst}
          title="Move Up"
          className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
        
        <button 
          onClick={(e) => { e.stopPropagation(); moveSection(id, 'down'); }}
          disabled={isLast}
          title="Move Down"
          className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
        
        <button 
          onClick={(e) => { e.stopPropagation(); duplicateSection(id); }}
          title="Duplicate Section"
          className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition"
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
        
        <button 
          onClick={(e) => { e.stopPropagation(); deleteSection(id); }}
          title="Delete Section"
          className="p-1 hover:bg-red-950/80 rounded text-slate-400 hover:text-red-400 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Renders the actual block */}
      <div className="pointer-events-auto">
        {renderComponent()}
      </div>
    </div>
  );
};
export default SectionWrapper;
