import React, { useState } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { 
  Search, Grid, Plus, Layout, Sliders, Zap, 
  HelpCircle, Image, Star, BookOpen, Layers
} from 'lucide-react';

const CATEGORIES = [
  {
    id: 'hero',
    title: 'Heros & Banners',
    icon: Layout,
    items: [
      { variant: 'gradient', name: 'Gradient Backdrop Hero', desc: 'Typographic center-glow layout' },
      { variant: 'split', name: 'Split View Hero', desc: 'Text alongside editable image' },
      { variant: 'video', name: 'Video Hero', desc: 'Centered header with video player' },
      { variant: 'centered', name: 'Centered Typographic', desc: 'Minimal clean content flow' }
    ]
  },
  {
    id: 'cards',
    title: 'Card Lists & Grids',
    icon: Grid,
    items: [
      { variant: 'feature', name: 'Feature Grids (3-Col)', desc: 'List highlights with icons' },
      { variant: 'pricing', name: 'Pricing Grid (3-Col)', desc: 'Plan cards with list checks' },
      { variant: 'testimonial', name: 'Testimonials (3-Col)', desc: 'Avatar bubbles and text quotes' }
    ]
  },
  {
    id: 'cta',
    title: 'Call to Actions',
    icon: Zap,
    items: [
      { variant: 'centered', name: 'Centered Action Banner', desc: 'Splitting box banner with buttons' }
    ]
  },
  {
    id: 'custom',
    title: 'Custom Modules',
    icon: Star,
    items: [
      { variant: 'faq', name: 'FAQ Accordion', desc: 'Toggleable details questions' },
      { variant: 'logos', name: 'Partner Logo Slider', desc: 'Greyscale sliding brand icons' }
    ]
  }
];

const TEMPLATES = [
  {
    name: 'SaaS Startup Landing',
    desc: 'Gradient Hero + Logos + Features Grid + CTA box',
    sections: [
      {
        id: 'tpl-hero-1',
        type: 'hero',
        variant: 'gradient',
        styles: { paddingTop: 'pt-24', paddingBottom: 'pb-24', bgGradient: 'linear-gradient(135deg, #090d16 0%, #1e1b4b 50%, #3b0764 100%)', textColor: '#ffffff', align: 'center', titleSize: 'text-6xl', subtitleSize: 'text-xl' },
        content: {
          title: 'Design the Future of Collaborative Code',
          subtitle: 'An automated, fast and high-performance landing page editor hosting beautiful standalone sites on Vercel.',
          primaryBtn: { text: 'Start Building', url: '#', target: '_self', variant: 'gradient', size: 'lg', radius: 'rounded-full' },
          secondaryBtn: { text: 'Watch Video', url: '#', target: '_self', variant: 'outline', size: 'lg', radius: 'rounded-full' }
        }
      },
      {
        id: 'tpl-logos-1',
        type: 'custom',
        variant: 'logos',
        styles: { paddingTop: 'pt-10', paddingBottom: 'pb-10', bgColor: '#090d16', textColor: '#64748b' },
        content: {
          title: 'TRUSTED BY GLOBAL TEAMS',
          logos: [
            { name: 'Vercel', url: 'https://cdn.worldvectorlogo.com/logos/vercel.svg' },
            { name: 'Linear', url: 'https://cdn.worldvectorlogo.com/logos/linear-1.svg' },
            { name: 'Notion', url: 'https://cdn.worldvectorlogo.com/logos/notion-2.svg' },
            { name: 'Framer', url: 'https://cdn.worldvectorlogo.com/logos/framer-1.svg' },
            { name: 'Vite', url: 'https://cdn.worldvectorlogo.com/logos/vitejs.svg' }
          ]
        }
      },
      {
        id: 'tpl-features-1',
        type: 'cards',
        variant: 'feature',
        styles: { paddingTop: 'pt-20', paddingBottom: 'pb-20', bgColor: '#090d16', textColor: '#f8fafc', columns: '3', cardBg: '#111827', cardBorder: '#1f2937', cardShadow: 'shadow-2xl', cardHover: 'hover:-translate-y-2' },
        content: {
          sectionTitle: 'Automated Publishing Pipeline',
          sectionSubtitle: 'Zero-configuration static compiler serving static landing pages instantly.',
          cards: [
            { id: 'tf-1', title: 'React Core', description: 'Modular template structure that fits naturally into any web project.', icon: 'Layout', btnText: 'Explore Core', btnUrl: '#' },
            { id: 'tf-2', title: 'Tailwind Engine', description: 'Utility-first layout rules guaranteeing consistent padding, grids, and border styles.', icon: 'Sliders', btnText: 'Explore Engine', btnUrl: '#' },
            { id: 'tf-3', title: 'Standalone Server', description: 'Standalone Node Express backend utilizing direct local filesystem saves.', icon: 'Cpu', btnText: 'Explore Server', btnUrl: '#' }
          ]
        }
      },
      {
        id: 'tpl-cta-1',
        type: 'cta',
        variant: 'centered',
        styles: { paddingTop: 'pt-16', paddingBottom: 'pb-16', bgGradient: 'linear-gradient(90deg, #6366f1 0%, #a855f7 100%)', textColor: '#ffffff', align: 'center' },
        content: {
          title: 'Join the next generation of SaaS today',
          subtitle: 'Create layouts, save JSON files locally, or host HTML landing pages with one click.',
          btn: { text: 'Create Starter Account', url: '#', target: '_self', variant: 'solid-white', size: 'lg', radius: 'rounded-lg' }
        }
      }
    ]
  },
  {
    name: 'SaaS Agency Showcase',
    desc: 'Split Hero + Features List + FAQ Accordions + CTA Box',
    sections: [
      {
        id: 'ag-hero-1',
        type: 'hero',
        variant: 'split',
        styles: { paddingTop: 'pt-20', paddingBottom: 'pb-20', bgColor: '#0f172a', textColor: '#ffffff', titleSize: 'text-5xl', subtitleSize: 'text-base', imgRadius: '1.5rem' },
        content: {
          title: 'We Engineer Creative Visual Identities',
          subtitle: 'A full-stack visual design studio specializing in UI mockups, high-converting product pages, and dynamic styling components.',
          primaryBtn: { text: 'Book Discovery Session', url: '#', target: '_self', variant: 'primary', size: 'md', radius: 'rounded-md' },
          image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
        }
      },
      {
        id: 'ag-cards-1',
        type: 'cards',
        variant: 'feature',
        styles: { paddingTop: 'pt-16', paddingBottom: 'pb-16', bgColor: '#0f172a', textColor: '#e2e8f0', columns: '3', cardBg: '#1e293b', cardBorder: '#334155', cardShadow: 'shadow-md', cardHover: 'hover:scale-[1.02]' },
        content: {
          sectionTitle: 'Our Visual Design Verticals',
          sectionSubtitle: 'High fidelity UI panels, full inline content manipulation, and standalone static file uploads.',
          cards: [
            { id: 'ac-1', title: 'Visual Wireframes', description: 'Create dynamic mockups in real-time. Fast drag and drop sorting.', icon: 'Layout', btnText: 'Learn More', btnUrl: '#' },
            { id: 'ac-2', title: 'Styling Presets', description: 'Adjust padding spacing, fonts weights, text colors, and responsive layouts.', icon: 'Sliders', btnText: 'Learn More', btnUrl: '#' },
            { id: 'ac-3', title: 'Custom Grids', description: 'Supports standard responsive columns adjustments matching desktop, tablet, and mobile views.', icon: 'Grid', btnText: 'Learn More', btnUrl: '#' }
          ]
        }
      },
      {
        id: 'ag-faq-1',
        type: 'custom',
        variant: 'faq',
        styles: { paddingTop: 'pt-16', paddingBottom: 'pb-16', bgColor: '#0f172a', textColor: '#ffffff' },
        content: {
          title: 'Design Inquiries & Questions',
          subtitle: 'Read our common support topics regarding state exports, assets uploading, and deployment.',
          faqs: [
            { id: 'af-1', question: 'How do I download my layouts?', answer: 'Click the Download icon in the top toolbar to fetch a standardized portable JSON design schema.' },
            { id: 'af-2', question: 'Where are my images hosted?', answer: 'Images are saved in the Express local filesystem `/public/uploads/` directory, backing up designs with direct asset urls.' }
          ]
        }
      }
    ]
  }
];

export const LeftSidebar = () => {
  const [activeTab, setActiveTab] = useState('blocks'); // 'blocks' | 'layers' | 'templates'
  const [searchQuery, setSearchQuery] = useState('');
  
  const addSection = useBuilderStore(state => state.addSection);
  const sections = useBuilderStore(state => state.sections);
  const selectedSectionId = useBuilderStore(state => state.selectedSectionId);
  const setSelectedSection = useBuilderStore(state => state.setSelectedSection);
  
  const importPageJson = useBuilderStore(state => state.importPageJson);

  const filteredCategories = CATEGORIES.map(cat => {
    const items = cat.items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...cat, items };
  }).filter(cat => cat.items.length > 0);

  const handleTemplateLoad = (tpl) => {
    if (window.confirm(`Are you sure you want to load "${tpl.name}"? This will overwrite your current layout.`)) {
      importPageJson(JSON.stringify({ title: tpl.name, sections: tpl.sections }));
    }
  };

  return (
    <aside className="w-80 border-r border-slate-900 bg-slate-950 flex flex-col h-full select-none text-left z-30">
      {/* Sidebar panel tabs */}
      <div className="flex border-b border-slate-900 bg-slate-950/60 p-1 gap-1">
        <button
          onClick={() => setActiveTab('blocks')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition ${activeTab === 'blocks' ? 'bg-slate-900 text-indigo-400 border border-slate-800' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Grid className="w-3.5 h-3.5" />
          <span>Blocks</span>
        </button>
        <button
          onClick={() => setActiveTab('layers')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition ${activeTab === 'layers' ? 'bg-slate-900 text-indigo-400 border border-slate-800' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Layers</span>
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-semibold transition ${activeTab === 'templates' ? 'bg-slate-900 text-indigo-400 border border-slate-800' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Templates</span>
        </button>
      </div>

      {/* Tabs display */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* 1. BLOCKS ACCORDIONS */}
        {activeTab === 'blocks' && (
          <>
            {/* Component search bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-600 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search visual blocks..."
                className="w-full bg-slate-900 border border-slate-850 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition"
              />
            </div>

            <div className="flex flex-col gap-5 mt-2">
              {filteredCategories.map(cat => (
                <div key={cat.id} className="flex flex-col gap-2">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5 pl-1">
                    <cat.icon className="w-3.5 h-3.5 text-indigo-500/80" />
                    <span>{cat.title}</span>
                  </span>
                  
                  <div className="grid grid-cols-1 gap-2">
                    {cat.items.map(item => (
                      <div
                        key={item.variant}
                        onClick={() => addSection(cat.id, item.variant)}
                        className="flex flex-col p-3 rounded-xl bg-slate-900/60 border border-slate-900 hover:border-slate-800 hover:bg-slate-900 hover:shadow-lg hover:shadow-indigo-600/5 transition cursor-pointer text-left relative group active:scale-[0.98]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-200 group-hover:text-indigo-400 transition">{item.name}</span>
                          <Plus className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 group-hover:rotate-90 transition-all duration-200" />
                        </div>
                        <span className="text-[10px] text-slate-500 mt-1 leading-normal">{item.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              {filteredCategories.length === 0 && (
                <div className="text-center text-xs text-slate-600 py-8">
                  No visual blocks match your search query.
                </div>
              )}
            </div>
          </>
        )}

        {/* 2. LAYERS / PAGE NAVIGATOR */}
        {activeTab === 'layers' && (
          <div className="flex flex-col gap-2">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2 pl-1">
              Section Hierarchy
            </span>
            
            <div className="flex flex-col gap-2">
              {sections.map((sec, idx) => {
                const isSel = selectedSectionId === sec.id;
                return (
                  <div
                    key={sec.id}
                    onClick={() => setSelectedSection(sec.id)}
                    className={`flex items-center justify-between p-3 rounded-lg border text-xs font-semibold cursor-pointer transition ${isSel ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400' : 'bg-slate-900 border-slate-850 hover:bg-slate-850 text-slate-300'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded bg-slate-950 flex items-center justify-center text-[10px] text-slate-500 font-mono">
                        {idx + 1}
                      </span>
                      <span className="capitalize">{sec.type} ({sec.variant})</span>
                    </div>
                    <span className="text-[9px] font-mono text-slate-600">{sec.id.slice(4, 10)}</span>
                  </div>
                );
              })}

              {sections.length === 0 && (
                <div className="text-center text-xs text-slate-600 py-12 border border-dashed border-slate-800 rounded-lg p-6">
                  Canvas is empty. Drag or click blocks inside the "Blocks" panel to start building.
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. PRE-BUILT DEMO TEMPLATES */}
        {activeTab === 'templates' && (
          <div className="flex flex-col gap-3">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1 pl-1">
              Preset Website Mockups
            </span>

            <div className="flex flex-col gap-3">
              {TEMPLATES.map(tpl => (
                <div
                  key={tpl.name}
                  onClick={() => handleTemplateLoad(tpl)}
                  className="flex flex-col p-4 rounded-xl bg-slate-900/60 border border-slate-900 hover:border-slate-800 hover:bg-slate-900 hover:shadow-lg transition cursor-pointer text-left relative group active:scale-[0.98]"
                >
                  <span className="text-xs font-bold text-slate-200 group-hover:text-indigo-400 transition">{tpl.name}</span>
                  <span className="text-[10px] text-slate-500 mt-1.5 leading-relaxed">{tpl.desc}</span>
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="text-[8px] bg-slate-950 text-slate-500 px-1.5 py-0.5 rounded font-mono font-bold uppercase">
                      {tpl.sections.length} blocks
                    </span>
                    <span className="text-[8px] text-indigo-400 font-bold hover:underline ml-auto group-hover:translate-x-0.5 transition">
                      Load template →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
export default LeftSidebar;
