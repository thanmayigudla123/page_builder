import React from 'react';
import EditableText from './EditableText';
import { useBuilderStore } from '../../store/useBuilderStore';

const getBtnStyles = (btn) => {
  if (!btn) return '';
  let variantClass = '';
  if (btn.variant === 'solid-white') {
    variantClass = 'bg-white text-slate-900 hover:bg-slate-100 shadow-xl active:scale-[0.98]';
  } else if (btn.variant === 'primary') {
    variantClass = 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98]';
  } else {
    variantClass = 'bg-slate-950 border border-slate-700 text-slate-100 hover:bg-slate-900 active:scale-[0.98]';
  }
  
  const sizeClass = btn.size === 'lg' 
    ? 'text-lg px-7 py-3' 
    : btn.size === 'xl' 
      ? 'text-xl px-9 py-4.5' 
      : 'text-base px-5 py-2.5';
      
  return `inline-flex items-center justify-center font-bold transition-all duration-200 ${variantClass} ${sizeClass} ${btn.radius || 'rounded-md'}`;
};

export const CTAComponents = ({ section }) => {
  const { id, styles = {}, content = {} } = section;
  const editorMode = useBuilderStore(state => state.editorMode);
  const setSelectedElement = useBuilderStore(state => state.setSelectedElement);

  const sectionStyle = {
    background: styles.bgGradient || styles.bgColor || 'transparent',
    color: styles.textColor || '#ffffff'
  };

  const textAlignment = styles.align || 'center';
  const alignClass = textAlignment === 'left' 
    ? 'text-left items-start md:justify-between' 
    : textAlignment === 'right' 
      ? 'text-right items-end md:justify-between font-outfit' 
      : 'text-center items-center md:justify-center';

  const handleBtnClick = (e) => {
    if (editorMode === 'edit') {
      e.preventDefault();
      setSelectedElement({ sectionId: id, field: 'btn', subField: 'text' });
    }
  };

  return (
    <section style={sectionStyle} className={`${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className={`flex flex-col md:flex-row gap-8 items-center ${alignClass} p-8 md:p-12 rounded-2xl border border-slate-800/40 backdrop-blur-md`}>
          <div className={`flex flex-col gap-3 max-w-2xl ${textAlignment === 'left' ? 'text-left' : (textAlignment === 'right' ? 'text-right' : 'text-center')}`}>
            <EditableText
              tag="h2"
              className="text-3xl md:text-4xl font-extrabold font-outfit text-white tracking-tight"
              sectionId={id}
              field="title"
              value={content.title}
            />
            <EditableText
              tag="p"
              className="text-slate-100 opacity-90 text-sm md:text-base leading-relaxed"
              sectionId={id}
              field="subtitle"
              value={content.subtitle}
            />
          </div>
          
          <div className="flex-shrink-0 mt-4 md:mt-0">
            {content.btn && (
              <a 
                href={content.btn.url || '#'} 
                onClick={handleBtnClick}
                className={getBtnStyles(content.btn)}
              >
                <EditableText
                  tag="span"
                  sectionId={id}
                  field="btn"
                  subField="text"
                  value={content.btn.text}
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
export default CTAComponents;
