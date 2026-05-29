import React from 'react';
import EditableText from './EditableText';
import { useBuilderStore } from '../../store/useBuilderStore';
import { ChevronDown } from 'lucide-react';

export const CustomComponents = ({ section }) => {
  const { id, variant, styles = {}, content = {} } = section;
  const editorMode = useBuilderStore(state => state.editorMode);
  const setSelectedElement = useBuilderStore(state => state.setSelectedElement);
  const updateContent = useBuilderStore(state => state.updateSectionContent);

  const sectionStyle = {
    backgroundColor: styles.bgColor || 'transparent',
    color: styles.textColor || 'inherit',
  };

  // 1. FAQ ACCORDIONS LAYOUT
  if (variant === 'faq') {
    return (
      <section style={sectionStyle} className={`${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}`}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12 flex flex-col gap-2.5">
            <EditableText
              tag="h2"
              className="text-3xl font-extrabold text-white font-outfit tracking-tight"
              sectionId={id}
              field="title"
              value={content.title}
            />
            <EditableText
              tag="p"
              className="text-slate-400 text-sm"
              sectionId={id}
              field="subtitle"
              value={content.subtitle}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            {(content.faqs || []).map((faq, index) => (
              <div 
                key={faq.id || index}
                onClick={(e) => {
                  e.stopPropagation();
                  if (editorMode === 'edit') {
                    setSelectedElement({ sectionId: id, field: 'faqs', index, subField: 'question' });
                  }
                }}
                className="border-b border-slate-800 py-5 text-left"
              >
                <details className="group cursor-pointer" open={editorMode === 'edit'}>
                  <summary className="flex justify-between items-center font-semibold text-lg text-slate-100 list-none focus:outline-none">
                    <EditableText
                      tag="span"
                      className="text-white hover:text-indigo-400 transition font-outfit"
                      sectionId={id}
                      field="faqs"
                      index={index}
                      subField="question"
                      value={faq.question}
                    />
                    <span className="transition duration-200 group-open:rotate-180 text-slate-500 flex-shrink-0">
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </summary>
                  <div className="text-slate-400 text-sm mt-3 leading-relaxed">
                    <EditableText
                      tag="p"
                      sectionId={id}
                      field="faqs"
                      index={index}
                      subField="answer"
                      value={faq.answer}
                    />
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 2. TRUST PARTNER LOGOS SLIDER (OR STATIC GRID)
  if (variant === 'logos') {
    return (
      <section style={sectionStyle} className={`${styles.paddingTop || 'pt-12'} ${styles.paddingBottom || 'pb-12'} border-y border-slate-800/80`}>
        <div className="max-w-7xl mx-auto px-6">
          <EditableText
            tag="p"
            className="text-center text-xs font-semibold tracking-widest text-slate-500 uppercase mb-8 font-mono"
            sectionId={id}
            field="title"
            value={content.title}
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center">
            {(content.logos || []).map((logo, index) => (
              <div 
                key={index}
                className="h-10 flex items-center justify-center p-1.5 opacity-55 hover:opacity-100 transition duration-300 relative group"
              >
                <img 
                  src={logo.url} 
                  className="max-h-full max-w-full object-contain filter grayscale invert" 
                  alt={logo.name} 
                />
                
                {editorMode === 'edit' && (
                  <div className="absolute inset-0 bg-slate-950/90 opacity-0 group-hover:opacity-100 flex flex-col gap-1 items-center justify-center transition-all duration-150 p-2 border border-slate-800 rounded">
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Logo URL</span>
                    <input 
                      type="text" 
                      value={logo.url} 
                      onChange={(e) => {
                        const logos = [...content.logos];
                        logos[index] = { ...logos[index], url: e.target.value };
                        updateContent(id, 'logos', logos);
                      }}
                      className="bg-slate-950 border border-slate-800 rounded px-1 text-[8px] text-indigo-400 w-full focus:outline-none"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return null;
};
export default CustomComponents;
