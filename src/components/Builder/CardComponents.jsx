import React from 'react';
import EditableText from './EditableText';
import { useBuilderStore } from '../../store/useBuilderStore';
import * as Icons from 'lucide-react';

const DynamicIcon = ({ name, className = 'w-6 h-6' }) => {
  const IconComponent = Icons[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
};

export const CardComponents = ({ section }) => {
  const { id, variant, styles = {}, content = {} } = section;
  const editorMode = useBuilderStore(state => state.editorMode);
  const setSelectedElement = useBuilderStore(state => state.setSelectedElement);
  const updateContent = useBuilderStore(state => state.updateSectionContent);

  const sectionStyle = {
    backgroundColor: styles.bgColor || 'transparent',
    color: styles.textColor || 'inherit',
  };

  const cols = styles.columns || '3';
  const gridClass = cols === '4' 
    ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4' 
    : cols === '2' 
      ? 'grid-cols-1 md:grid-cols-2' 
      : cols === '1' 
        ? 'grid-cols-1 max-w-2xl mx-auto' 
        : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3';

  const cardStyle = {
    backgroundColor: styles.cardBg || 'rgba(30, 41, 59, 0.4)',
    borderColor: styles.cardBorder || 'rgba(51, 65, 85, 0.5)',
  };

  const handleCardImageUpload = async (e, cardIndex) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData
      });
      if (response.ok) {
        const data = await response.json();
        updateContent(id, 'cards', data.url, cardIndex, 'image');
      } else {
        const reader = new FileReader();
        reader.onloadend = () => updateContent(id, 'cards', reader.result, cardIndex, 'image');
        reader.readAsDataURL(file);
      }
    } catch (err) {
      const reader = new FileReader();
      reader.onloadend = () => updateContent(id, 'cards', reader.result, cardIndex, 'image');
      reader.readAsDataURL(file);
    }
  };

  // 1. FEATURE CARDS GRID
  if (variant === 'feature') {
    return (
      <section style={sectionStyle} className={`${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-3">
            <EditableText
              tag="h2"
              className="text-3xl md:text-4xl font-extrabold font-outfit text-white tracking-tight"
              sectionId={id}
              field="sectionTitle"
              value={content.sectionTitle}
            />
            <EditableText
              tag="p"
              className="text-slate-400 text-base"
              sectionId={id}
              field="sectionSubtitle"
              value={content.sectionSubtitle}
            />
          </div>

          <div className={`grid ${gridClass} gap-8`}>
            {(content.cards || []).map((card, index) => (
              <div 
                key={card.id || index}
                style={cardStyle}
                onClick={(e) => {
                  e.stopPropagation();
                  if (editorMode === 'edit') {
                    setSelectedElement({ sectionId: id, field: 'cards', index, subField: 'title' });
                  }
                }}
                className={`flex flex-col p-6 rounded-xl border transition-all duration-300 ${styles.cardShadow || 'shadow-lg'} ${styles.cardHover || 'hover:-translate-y-1 hover:shadow-indigo-500/5'}`}
              >
                {/* Dynamic Icon */}
                <div className="w-10 h-10 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-5 group relative">
                  <DynamicIcon name={card.icon || 'Layout'} className="w-5 h-5" />
                  {editorMode === 'edit' && (
                    <div className="absolute left-12 top-0 hidden group-hover:block z-20 bg-slate-900 border border-slate-700 p-2 rounded shadow-2xl">
                      <select 
                        value={card.icon || 'Layout'} 
                        onChange={(e) => updateContent(id, 'cards', e.target.value, index, 'icon')}
                        className="bg-slate-950 text-xs text-slate-100 rounded px-1.5 py-1 focus:outline-none"
                      >
                        <option value="Layout">Layout</option>
                        <option value="Sliders">Sliders</option>
                        <option value="Cpu">Cpu</option>
                        <option value="Zap">Zap</option>
                        <option value="Activity">Activity</option>
                        <option value="BarChart2">Chart</option>
                        <option value="Lock">Lock</option>
                        <option value="Sparkles">Sparkles</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 flex-grow">
                  <EditableText
                    tag="h4"
                    className="text-lg font-bold font-outfit text-white"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="title"
                    value={card.title}
                  />
                  <EditableText
                    tag="p"
                    className="text-slate-400 text-sm leading-relaxed"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="description"
                    value={card.description}
                  />
                </div>

                {card.btnText && (
                  <div className="mt-6 pt-4 border-t border-slate-800/40">
                    <a 
                      href={card.btnUrl || '#'} 
                      onClick={(e) => editorMode === 'edit' && e.preventDefault()}
                      className="text-indigo-400 hover:text-indigo-300 inline-flex items-center text-xs font-semibold gap-1 transition"
                    >
                      <EditableText
                        tag="span"
                        sectionId={id}
                        field="cards"
                        index={index}
                        subField="btnText"
                        value={card.btnText}
                      />
                      <span>→</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 2. PRICING CARDS LAYOUT
  if (variant === 'pricing') {
    return (
      <section style={sectionStyle} className={`${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <EditableText
              tag="h2"
              className="text-3xl md:text-4xl font-extrabold font-outfit text-white tracking-tight"
              sectionId={id}
              field="sectionTitle"
              value={content.sectionTitle}
            />
            <EditableText
              tag="p"
              className="text-slate-400 text-base"
              sectionId={id}
              field="sectionSubtitle"
              value={content.sectionSubtitle}
            />
          </div>

          <div className={`grid ${gridClass} gap-8 items-stretch`}>
            {(content.cards || []).map((card, index) => (
              <div 
                key={card.id || index}
                style={cardStyle}
                className={`flex flex-col p-8 rounded-xl border relative transition-all duration-300 ${styles.cardShadow || 'shadow-2xl'} ${styles.cardHover || 'hover:-translate-y-1'}`}
              >
                {index === 1 && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-indigo-400 shadow-md">
                    Most Popular
                  </span>
                )}

                <div className="flex flex-col gap-2 mb-6">
                  <EditableText
                    tag="h4"
                    className="text-xl font-bold font-outfit text-white"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="title"
                    value={card.title}
                  />
                  <EditableText
                    tag="p"
                    className="text-slate-400 text-xs leading-relaxed"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="description"
                    value={card.description}
                  />
                </div>

                <div className="flex items-baseline gap-1.5 mb-6 border-b border-slate-800/60 pb-6">
                  <EditableText
                    tag="span"
                    className="text-4xl font-extrabold font-outfit text-white"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="price"
                    value={card.price}
                  />
                  <span className="text-xs text-slate-500 font-semibold">/ month</span>
                </div>

                <ul className="flex flex-col gap-3 mb-8 flex-grow">
                  {(card.features || []).map((feat, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2.5 text-slate-300 text-sm">
                      <Icons.Check className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={card.btnUrl || '#'} 
                  onClick={(e) => editorMode === 'edit' && e.preventDefault()}
                  className={`w-full text-center py-3 font-semibold rounded-lg text-sm transition active:scale-[0.98] ${index === 1 ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/25' : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'}`}
                >
                  <EditableText
                    tag="span"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="btnText"
                    value={card.btnText}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 3. TESTIMONIAL GRIDS LAYOUT
  return (
    <section style={sectionStyle} className={`${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
          <EditableText
            tag="h2"
            className="text-3xl md:text-4xl font-extrabold font-outfit text-white tracking-tight"
            sectionId={id}
            field="sectionTitle"
            value={content.sectionTitle}
          />
          <EditableText
            tag="p"
            className="text-slate-400 text-base"
            sectionId={id}
            field="sectionSubtitle"
            value={content.sectionSubtitle}
          />
        </div>

        <div className={`grid ${gridClass} gap-8`}>
          {(content.cards || []).map((card, index) => (
            <div 
              key={card.id || index}
              style={cardStyle}
              className={`flex flex-col p-6 rounded-xl border relative transition-all duration-300 ${styles.cardShadow || 'shadow-lg'} ${styles.cardHover || 'hover:-translate-y-1'}`}
            >
              <Icons.Quote className="w-8 h-8 text-indigo-500/20 absolute right-6 top-6" />
              
              <div className="flex-grow mb-6">
                <EditableText
                  tag="p"
                  className="text-slate-300 text-sm leading-relaxed italic"
                  sectionId={id}
                  field="cards"
                  index={index}
                  subField="description"
                  value={card.description}
                />
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800/40">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0 group">
                  <img src={card.image} className="w-full h-full object-cover" alt={card.title} />
                  {editorMode === 'edit' && (
                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                      <label className="text-[8px] bg-indigo-500 font-bold p-1 rounded cursor-pointer text-white">
                        Up
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleCardImageUpload(e, index)}
                        />
                      </label>
                    </div>
                  )}
                </div>

                <div className="flex flex-col text-left">
                  <EditableText
                    tag="h5"
                    className="text-sm font-semibold text-white font-outfit"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="title"
                    value={card.title}
                  />
                  <EditableText
                    tag="span"
                    className="text-[11px] text-slate-500 font-medium"
                    sectionId={id}
                    field="cards"
                    index={index}
                    subField="role"
                    value={card.role}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default CardComponents;
