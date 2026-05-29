import React from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import SectionWrapper from '../Builder/SectionWrapper';
import { PlusCircle, Grid, Sliders, Smartphone } from 'lucide-react';

export const Canvas = () => {
  const { sections, viewportMode, editorMode } = useBuilderStore();
  const addSection = useBuilderStore(state => state.addSection);

  // Layout widths based on responsive toggle selection
  let viewportWidthClass = 'w-full min-h-full';
  if (editorMode === 'edit') {
    if (viewportMode === 'tablet') {
      viewportWidthClass = 'w-[768px] h-[90vh] border-[12px] border-slate-900 rounded-[2.5rem] shadow-2xl relative bg-slate-950 overflow-y-auto';
    } else if (viewportMode === 'mobile') {
      viewportWidthClass = 'w-[375px] h-[78vh] border-[12px] border-slate-900 rounded-[2.5rem] shadow-2xl relative bg-slate-950 overflow-y-auto';
    }
  }

  return (
    <main className="flex-1 bg-slate-950/20 overflow-y-auto flex items-center justify-center p-6 relative">
      <div className={`viewport-transition relative ${viewportWidthClass}`}>
        
        {/* Device Bezel Detail Overlays for Tablet / Mobile (edit mode) */}
        {editorMode === 'edit' && viewportMode !== 'desktop' && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-4.5 bg-slate-900 rounded-full z-40 flex items-center justify-center pointer-events-none">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-950 mr-1.5" />
            <span className="w-12 h-1 bg-slate-950 rounded-full" />
          </div>
        )}

        <div className="min-h-full w-full bg-slate-950 flex flex-col text-slate-100 relative">
          {sections.map((section, index) => (
            <SectionWrapper 
              key={section.id} 
              section={section} 
              index={index} 
              isFirst={index === 0} 
              isLast={index === sections.length - 1} 
            />
          ))}

          {/* Empty state canvas placeholder */}
          {sections.length === 0 && (
            <div className="flex-1 min-h-[70vh] flex flex-col items-center justify-center p-8 bg-slate-950 select-none">
              <div className="max-w-md w-full p-8 border border-dashed border-slate-800 rounded-2xl glass-panel text-center flex flex-col items-center gap-6 animate-pulse-slow">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <PlusCircle className="w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold font-outfit text-slate-100">Visual Page Canvas is Empty</h3>
                  <p className="text-xs text-slate-500 leading-relaxed px-4">
                    Create your landing page by clicking block templates on the left panel (Heros, CTAs, Cards, FAQ Accordions) or load a pre-built startup template.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 w-full mt-2">
                  <button 
                    onClick={() => addSection('hero', 'gradient')}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-[10px] font-bold text-white shadow-lg shadow-indigo-600/15 transition active:scale-[0.98]"
                  >
                    Add Split Hero
                  </button>
                  <button 
                    onClick={() => addSection('cards', 'feature')}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-850 text-[10px] font-bold text-slate-300 border border-slate-800 transition active:scale-[0.98]"
                  >
                    Add Feature Cards
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
export default Canvas;
