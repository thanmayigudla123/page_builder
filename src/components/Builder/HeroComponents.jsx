import React from 'react';
import EditableText from './EditableText';
import { useBuilderStore } from '../../store/useBuilderStore';

const getButtonStyles = (btn) => {
  if (!btn) return '';
  let variantClass = '';
  
  switch(btn.variant) {
    case 'primary':
      variantClass = 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98]';
      break;
    case 'secondary':
      variantClass = 'bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700 active:scale-[0.98]';
      break;
    case 'gradient':
      variantClass = 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-95 shadow-md shadow-indigo-500/20 active:scale-[0.98]';
      break;
    case 'solid-white':
      variantClass = 'bg-white text-slate-900 hover:bg-slate-100 shadow-lg active:scale-[0.98]';
      break;
    default:
      variantClass = 'border border-slate-500 hover:bg-slate-800/30 text-inherit active:scale-[0.98]';
  }

  const sizeClass = btn.size === 'lg' 
    ? 'text-lg px-7 py-3' 
    : btn.size === 'xl' 
      ? 'text-xl px-9 py-4' 
      : 'text-base px-5 py-2.5';

  return `inline-flex items-center justify-center font-semibold transition-all duration-200 ${variantClass} ${sizeClass} ${btn.radius || 'rounded-md'}`;
};

export const HeroComponents = ({ section }) => {
  const { id, variant, styles = {}, content = {} } = section;
  const editorMode = useBuilderStore(state => state.editorMode);
  const setSelectedElement = useBuilderStore(state => state.setSelectedElement);
  const updateContent = useBuilderStore(state => state.updateSectionContent);

  const paddingClasses = `${styles.paddingTop || 'pt-24'} ${styles.paddingBottom || 'pb-24'}`;
  
  const alignClass = styles.align === 'left' 
    ? 'text-left items-start' 
    : styles.align === 'right' 
      ? 'text-right items-end' 
      : 'text-center items-center justify-center';

  const sectionStyle = {
    background: styles.bgGradient || styles.bgColor || 'transparent',
    color: styles.textColor || 'inherit',
    ...(styles.bgImage ? {
      backgroundImage: `url(${styles.bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    } : {})
  };

  const handleBtnClick = (e, btn) => {
    if (editorMode === 'edit') {
      e.preventDefault(); // Stop links from running in edit mode
    }
  };

  // 1. GRADIENT BACKDROP HERO
  if (variant === 'gradient') {
    return (
      <section style={sectionStyle} className={`relative overflow-hidden ${paddingClasses} flex flex-col items-center justify-center`}>
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px] pointer-events-none" />
        <div className={`relative z-10 max-w-4xl mx-auto px-6 flex flex-col ${alignClass} gap-6`}>
          <EditableText
            tag="h1"
            className={`${styles.titleSize || 'text-6xl'} ${styles.titleWeight || 'font-extrabold'} tracking-tight leading-tight font-outfit`}
            sectionId={id}
            field="title"
            value={content.title}
          />
          <EditableText
            tag="p"
            className={`${styles.subtitleSize || 'text-lg'} opacity-90 max-w-2xl leading-relaxed`}
            sectionId={id}
            field="subtitle"
            value={content.subtitle}
          />
          
          <div className="flex flex-wrap gap-4 mt-4 items-center">
            {content.primaryBtn && (
              <a 
                href={content.primaryBtn.url || '#'} 
                onClick={(e) => handleBtnClick(e, content.primaryBtn)}
                onDoubleClick={() => editorMode === 'edit' && setSelectedElement({ sectionId: id, field: 'primaryBtn', subField: 'text' })}
                className={getButtonStyles(content.primaryBtn)}
              >
                <EditableText
                  tag="span"
                  sectionId={id}
                  field="primaryBtn"
                  subField="text"
                  value={content.primaryBtn.text}
                />
              </a>
            )}
            {content.secondaryBtn && (
              <a 
                href={content.secondaryBtn.url || '#'} 
                onClick={(e) => handleBtnClick(e, content.secondaryBtn)}
                onDoubleClick={() => editorMode === 'edit' && setSelectedElement({ sectionId: id, field: 'secondaryBtn', subField: 'text' })}
                className={getButtonStyles(content.secondaryBtn)}
              >
                <EditableText
                  tag="span"
                  sectionId={id}
                  field="secondaryBtn"
                  subField="text"
                  value={content.secondaryBtn.text}
                />
              </a>
            )}
          </div>
        </div>
      </section>
    );
  }

  // 2. SPLIT LAYOUT HERO (LEFT TEXT, RIGHT IMAGE)
  if (variant === 'split') {
    return (
      <section style={sectionStyle} className={`relative overflow-hidden ${paddingClasses}`}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 text-left items-start">
            <EditableText
              tag="h1"
              className={`${styles.titleSize || 'text-5xl'} ${styles.titleWeight || 'font-bold'} tracking-tight leading-none font-outfit`}
              sectionId={id}
              field="title"
              value={content.title}
            />
            <EditableText
              tag="p"
              className={`${styles.subtitleSize || 'text-base'} opacity-80 leading-relaxed`}
              sectionId={id}
              field="subtitle"
              value={content.subtitle}
            />
            <div className="flex flex-wrap gap-4 mt-2">
              {content.primaryBtn && (
                <a 
                  href={content.primaryBtn.url || '#'} 
                  onClick={(e) => handleBtnClick(e, content.primaryBtn)}
                  onDoubleClick={() => editorMode === 'edit' && setSelectedElement({ sectionId: id, field: 'primaryBtn', subField: 'text' })}
                  className={getButtonStyles(content.primaryBtn)}
                >
                  <EditableText
                    tag="span"
                    sectionId={id}
                    field="primaryBtn"
                    subField="text"
                    value={content.primaryBtn.text}
                  />
                </a>
              )}
              {content.secondaryBtn && (
                <a 
                  href={content.secondaryBtn.url || '#'} 
                  onClick={(e) => handleBtnClick(e, content.secondaryBtn)}
                  onDoubleClick={() => editorMode === 'edit' && setSelectedElement({ sectionId: id, field: 'secondaryBtn', subField: 'text' })}
                  className={getButtonStyles(content.secondaryBtn)}
                >
                  <EditableText
                    tag="span"
                    sectionId={id}
                    field="secondaryBtn"
                    subField="text"
                    value={content.secondaryBtn.text}
                  />
                </a>
              )}
            </div>
          </div>
          
          <div className="w-full flex justify-center relative group">
            <img 
              src={content.image} 
              className="shadow-2xl max-w-full h-auto object-cover border border-slate-700/30"
              style={{
                borderRadius: styles.imgRadius || '1rem',
                maxHeight: '450px'
              }}
              alt="Hero Split View"
            />
            {editorMode === 'edit' && (
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-200" style={{ borderRadius: styles.imgRadius || '1rem' }}>
                <label className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded cursor-pointer transition">
                  Change Image
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      // Local upload to Express
                      const formData = new FormData();
                      formData.append('image', file);
                      try {
                        const response = await fetch('http://localhost:5000/api/upload', {
                          method: 'POST',
                          body: formData
                        });
                        if (response.ok) {
                          const data = await response.json();
                          updateContent(id, 'image', data.url);
                        } else {
                          // Fallback to Base64
                          const reader = new FileReader();
                          reader.onloadend = () => updateContent(id, 'image', reader.result);
                          reader.readAsDataURL(file);
                        }
                      } catch (err) {
                        const reader = new FileReader();
                        reader.onloadend = () => updateContent(id, 'image', reader.result);
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // 3. VIDEO HERO LAYOUT
  if (variant === 'video') {
    return (
      <section style={sectionStyle} className={`relative overflow-hidden ${paddingClasses} flex flex-col items-center justify-center`}>
        <div className={`relative z-10 max-w-4xl mx-auto px-6 flex flex-col ${alignClass} gap-6`}>
          <EditableText
            tag="h1"
            className={`${styles.titleSize || 'text-6xl'} ${styles.titleWeight || 'font-extrabold'} tracking-tight leading-tight font-outfit`}
            sectionId={id}
            field="title"
            value={content.title}
          />
          <EditableText
            tag="p"
            className={`${styles.subtitleSize || 'text-lg'} opacity-90 max-w-2xl leading-relaxed`}
            sectionId={id}
            field="subtitle"
            value={content.subtitle}
          />
          
          <div className="w-full max-w-3xl mt-8 rounded-xl overflow-hidden border border-slate-700/50 shadow-2xl aspect-video bg-slate-950 relative group">
            <video 
              src={content.videoUrl} 
              className="w-full h-full object-cover" 
              controls={editorMode === 'preview'} 
              autoPlay 
              muted 
              loop
            />
            {editorMode === 'edit' && (
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-200">
                <div className="flex flex-col gap-2 p-4 bg-slate-900 rounded-lg border border-slate-700 max-w-md w-full">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Video Source URL</span>
                  <input 
                    type="text" 
                    value={content.videoUrl} 
                    onChange={(e) => updateContent(id, 'videoUrl', e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-sm text-indigo-400 focus:outline-none"
                    placeholder="Enter MP4 Video URL"
                  />
                </div>
              </div>
            )}
          </div>
          
          {content.primaryBtn && (
            <a 
              href={content.primaryBtn.url || '#'} 
              onClick={(e) => handleBtnClick(e, content.primaryBtn)}
              onDoubleClick={() => editorMode === 'edit' && setSelectedElement({ sectionId: id, field: 'primaryBtn', subField: 'text' })}
              className={`${getButtonStyles(content.primaryBtn)} mt-6`}
            >
              <EditableText
                tag="span"
                sectionId={id}
                field="primaryBtn"
                subField="text"
                value={content.primaryBtn.text}
              />
            </a>
          )}
        </div>
      </section>
    );
  }

  // 4. TYPOGRAPHIC CENTERED HERO
  return (
    <section style={sectionStyle} className={`relative overflow-hidden ${paddingClasses} flex flex-col items-center justify-center`}>
      <div className={`relative z-10 max-w-4xl mx-auto px-6 flex flex-col ${alignClass} gap-6`}>
        <EditableText
          tag="h1"
          className={`${styles.titleSize || 'text-5xl'} ${styles.titleWeight || 'font-bold'} tracking-tight leading-tight font-outfit`}
          sectionId={id}
          field="title"
          value={content.title}
        />
        <EditableText
          tag="p"
          className={`${styles.subtitleSize || 'text-lg'} opacity-85 max-w-2xl leading-relaxed`}
          sectionId={id}
          field="subtitle"
          value={content.subtitle}
        />
        {content.primaryBtn && (
          <a 
            href={content.primaryBtn.url || '#'} 
            onClick={(e) => handleBtnClick(e, content.primaryBtn)}
            onDoubleClick={() => editorMode === 'edit' && setSelectedElement({ sectionId: id, field: 'primaryBtn', subField: 'text' })}
            className={`${getButtonStyles(content.primaryBtn)} mt-4`}
          >
            <EditableText
              tag="span"
              sectionId={id}
              field="primaryBtn"
              subField="text"
              value={content.primaryBtn.text}
            />
          </a>
        )}
      </div>
    </section>
  );
};
export default HeroComponents;
