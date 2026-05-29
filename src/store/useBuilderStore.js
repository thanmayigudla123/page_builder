import { create } from 'zustand';

// Pre-defined component templates
const TEMPLATE_BLOCKS = {
  hero: {
    gradient: {
      type: 'hero',
      variant: 'gradient',
      styles: {
        paddingTop: 'pt-24',
        paddingBottom: 'pb-24',
        bgGradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #311042 100%)',
        textColor: '#ffffff',
        align: 'center',
        titleSize: 'text-6xl',
        titleWeight: 'font-extrabold',
        subtitleSize: 'text-lg',
      },
      content: {
        title: 'Supercharge Your Visual Layouts',
        subtitle: 'The premium visual builder with custom controls, responsive live viewport scales, and static publisher API integrations.',
        primaryBtn: { text: 'Start Building', url: '#', target: '_self', variant: 'gradient', size: 'lg', radius: 'rounded-full' },
        secondaryBtn: { text: 'Learn More', url: '#', target: '_blank', variant: 'outline', size: 'lg', radius: 'rounded-full' }
      }
    },
    split: {
      type: 'hero',
      variant: 'split',
      styles: {
        paddingTop: 'pt-20',
        paddingBottom: 'pb-20',
        bgColor: '#0f172a',
        textColor: '#ffffff',
        titleSize: 'text-5xl',
        titleWeight: 'font-bold',
        subtitleSize: 'text-base',
        imgRadius: '1rem'
      },
      content: {
        title: 'Modern Dashboards for High-Growth Teams',
        subtitle: 'Build SaaS mockups, visual sections, galleries, and custom contact channels with zero coding overhead.',
        primaryBtn: { text: 'Get Started', url: '#', target: '_self', variant: 'primary', size: 'md', radius: 'rounded-lg' },
        secondaryBtn: { text: 'Book Demo', url: '#', target: '_self', variant: 'secondary', size: 'md', radius: 'rounded-lg' },
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
      }
    },
    video: {
      type: 'hero',
      variant: 'video',
      styles: {
        paddingTop: 'pt-32',
        paddingBottom: 'pb-32',
        bgColor: '#020617',
        textColor: '#ffffff',
        align: 'center',
        titleSize: 'text-6xl',
        titleWeight: 'font-extrabold',
        subtitleSize: 'text-lg'
      },
      content: {
        title: 'Experience Webflow-Grade Visual Layouts',
        subtitle: 'Sleek, fluid, and robust styling engine supporting gradients, interactive video embeds, and base64 local files.',
        primaryBtn: { text: 'Watch Video', url: '#', target: '_self', variant: 'gradient', size: 'lg', radius: 'rounded-md' },
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' // Sample MP4 video
      }
    },
    centered: {
      type: 'hero',
      variant: 'centered',
      styles: {
        paddingTop: 'pt-28',
        paddingBottom: 'pb-28',
        bgColor: '#ffffff',
        textColor: '#0f172a',
        align: 'center',
        titleSize: 'text-5xl',
        titleWeight: 'font-bold',
        subtitleSize: 'text-lg'
      },
      content: {
        title: 'Simple. Modular. Incredibly Fast.',
        subtitle: 'A clean typographic layout focusing on conversion, speed, and standard readability metrics.',
        primaryBtn: { text: 'Start for Free', url: '#', target: '_self', variant: 'primary', size: 'lg', radius: 'rounded-md' }
      }
    }
  },
  cards: {
    feature: {
      type: 'cards',
      variant: 'feature',
      styles: {
        paddingTop: 'pt-16',
        paddingBottom: 'pb-16',
        bgColor: '#0f172a',
        textColor: '#e2e8f0',
        columns: '3',
        cardBg: '#1e293b',
        cardBorder: '#334155',
        cardShadow: 'shadow-xl',
        cardHover: 'hover:-translate-y-2 hover:shadow-indigo-500/10'
      },
      content: {
        sectionTitle: 'Built for High Performance',
        sectionSubtitle: 'Everything you need to launch beautiful conversion funnels with clean code structures.',
        cards: [
          {
            id: 'card-feat-1',
            title: 'Sleek UI Panel',
            description: 'Vercel-inspired dashboard that looks incredible and helps you focus on high-fidelity visual building.',
            icon: 'Layout',
            btnText: 'Learn More',
            btnUrl: '#'
          },
          {
            id: 'card-feat-2',
            title: 'Inline Editing',
            description: 'Change content directly inside the center canvas without jumping around in forms or dialogs.',
            icon: 'Edit2',
            btnText: 'Learn More',
            btnUrl: '#'
          },
          {
            id: 'card-feat-3',
            title: 'Custom CSS Control',
            description: 'Control backgrounds, borders, layouts, buttons, typography, and responsive visibility classes.',
            icon: 'Sliders',
            btnText: 'Learn More',
            btnUrl: '#'
          }
        ]
      }
    },
    pricing: {
      type: 'cards',
      variant: 'pricing',
      styles: {
        paddingTop: 'pt-16',
        paddingBottom: 'pb-16',
        bgColor: '#020617',
        textColor: '#ffffff',
        columns: '3',
        cardBg: '#0f172a',
        cardBorder: '#1e293b',
        cardShadow: 'shadow-2xl',
        cardHover: 'hover:border-indigo-500/50'
      },
      content: {
        sectionTitle: 'Simple, Flexible Pricing Plans',
        sectionSubtitle: 'Choose the plan that suits your growth velocity.',
        cards: [
          {
            id: 'price-1',
            title: 'Starter Plan',
            description: 'Perfect for exploring templates, testing visual layouts, and exporting JSON.',
            icon: 'Zap',
            price: '$0',
            features: ['Unlimited Projects', 'Standard Presets', 'Base64 Embeds', 'Community Support'],
            btnText: 'Start Free',
            btnUrl: '#'
          },
          {
            id: 'price-2',
            title: 'Growth Plan',
            description: 'Ideal for small agencies, startups, and visual designers compiling static files.',
            icon: 'Rocket',
            price: '$29',
            features: ['Everything in Free', 'Express Backend Save', 'Static File Compilation', '10MB Image Uploads'],
            btnText: 'Get Started',
            btnUrl: '#'
          },
          {
            id: 'price-3',
            title: 'Enterprise Plan',
            description: 'Enterprise grade static hosting, custom Tailwind variables, and dedicated support.',
            icon: 'Shield',
            price: '$99',
            features: ['Everything in Growth', 'Custom Domains', 'Static Site Hosting', 'Priority Slack Support'],
            btnText: 'Contact Sales',
            btnUrl: '#'
          }
        ]
      }
    },
    testimonial: {
      type: 'cards',
      variant: 'testimonial',
      styles: {
        paddingTop: 'pt-16',
        paddingBottom: 'pb-16',
        bgColor: '#0f172a',
        textColor: '#e2e8f0',
        columns: '3',
        cardBg: '#1e293b',
        cardBorder: '#334155',
        cardShadow: 'shadow-md',
        cardHover: 'hover:scale-[1.02]'
      },
      content: {
        sectionTitle: 'Loved by Creators Globally',
        sectionSubtitle: 'Here is what industry professionals have to say about our page editor.',
        cards: [
          {
            id: 'test-1',
            title: 'Sarah Jenkins',
            description: 'This is the most fluid builder experience I have encountered. The backend compiler generates exceptionally clean HTML!',
            icon: 'Quote',
            role: 'Product Designer',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
          },
          {
            id: 'test-2',
            title: 'Alex Rivera',
            description: 'Being able to paste the raw design JSON directly into our Node/React stack cuts development timelines by 75%. Highly recommended.',
            icon: 'Quote',
            role: 'Fullstack Lead',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
          },
          {
            id: 'test-3',
            title: 'Kenji Sato',
            description: 'Incredible dashboard experience! The responsive scaling feature is highly accurate, allowing us to align elements in minutes.',
            icon: 'Quote',
            role: 'SaaS Founder',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
          }
        ]
      }
    }
  },
  cta: {
    centered: {
      type: 'cta',
      variant: 'centered',
      styles: {
        paddingTop: 'pt-12',
        paddingBottom: 'pb-12',
        bgGradient: 'linear-gradient(90deg, #6366f1 0%, #a855f7 100%)',
        textColor: '#ffffff',
        align: 'center'
      },
      content: {
        title: 'Ready to build something amazing?',
        subtitle: 'Explore templates, drag elements in, export clean JSON, or host it with our static API publisher.',
        btn: { text: 'Get Started Instantly', url: '#', target: '_self', variant: 'solid-white', size: 'xl', radius: 'rounded-lg' }
      }
    }
  },
  custom: {
    faq: {
      type: 'custom',
      variant: 'faq',
      styles: {
        paddingTop: 'pt-16',
        paddingBottom: 'pb-16',
        bgColor: '#0f172a',
        textColor: '#ffffff'
      },
      content: {
        title: 'Frequently Asked Questions',
        subtitle: 'Got questions? We have answers.',
        faqs: [
          {
            id: 'faq-1',
            question: 'How does visual editing work?',
            answer: 'Simple click any text, paragraph, or label directly on screen to invoke direct editing. Real-time updates propagate instantly to the JSON store.'
          },
          {
            id: 'faq-2',
            question: 'Can I export clean HTML?',
            answer: 'Absolutely! Clicking "Publish" makes a REST request to our Node.js compiler, generating an optimized static HTML landing page containing Tailwind and Google Fonts.'
          },
          {
            id: 'faq-3',
            question: 'Does it save designs automatically?',
            answer: 'Yes! The builder performs autosaves to local storage, and connects to our Express file storage database so your workspace persists across loads.'
          }
        ]
      }
    },
    logos: {
      type: 'custom',
      variant: 'logos',
      styles: {
        paddingTop: 'pt-12',
        paddingBottom: 'pb-12',
        bgColor: '#0f172a',
        textColor: '#94a3b8'
      },
      content: {
        title: 'TRUSTED BY LEADERS WORLDWIDE',
        logos: [
          { name: 'Vercel', url: 'https://cdn.worldvectorlogo.com/logos/vercel.svg' },
          { name: 'Linear', url: 'https://cdn.worldvectorlogo.com/logos/linear-1.svg' },
          { name: 'Notion', url: 'https://cdn.worldvectorlogo.com/logos/notion-2.svg' },
          { name: 'Framer', url: 'https://cdn.worldvectorlogo.com/logos/framer-1.svg' },
          { name: 'Vite', url: 'https://cdn.worldvectorlogo.com/logos/vitejs.svg' }
        ]
      }
    }
  }
};

const API_BASE_URL = 'http://localhost:5000/api';

export const useBuilderStore = create((set, get) => ({
  pageId: 'home',
  pageTitle: 'Next-Gen Visual Landing Page',
  pageTheme: 'dark',
  sections: [],
  selectedSectionId: null,
  selectedElement: null, // { sectionId, field, index, subField }
  viewportMode: 'desktop', // 'desktop', 'tablet', 'mobile'
  editorMode: 'edit', // 'edit', 'preview'
  loading: false,
  error: null,
  successMessage: null,

  // History stack
  history: [],
  historyIndex: -1,

  // Initialize workspace from LocalStorage or Backend API
  initWorkspace: async () => {
    set({ loading: true });
    try {
      const response = await fetch(`${API_BASE_URL}/pages/home`);
      if (response.ok) {
        const data = await response.json();
        set({
          pageId: data.id || 'home',
          pageTitle: data.title || 'Untitled Page',
          pageTheme: data.theme || 'dark',
          sections: data.sections || [],
          loading: false
        });
        // Push first state to history
        get().saveHistoryState(data.sections || []);
      } else {
        // Fallback to localStorage if server isn't running
        const local = localStorage.getItem('pb_page_data');
        if (local) {
          const parsed = JSON.parse(local);
          set({
            pageId: parsed.id || 'home',
            pageTitle: parsed.title || 'Untitled Page',
            pageTheme: parsed.theme || 'dark',
            sections: parsed.sections || [],
            loading: false
          });
          get().saveHistoryState(parsed.sections);
        } else {
          set({ loading: false });
        }
      }
    } catch (err) {
      console.warn('Backend server connection failed. Running in Local Storage offline mode.');
      const local = localStorage.getItem('pb_page_data');
      if (local) {
        const parsed = JSON.parse(local);
        set({
          pageId: parsed.id || 'home',
          pageTitle: parsed.title || 'Untitled Page',
          pageTheme: parsed.theme || 'dark',
          sections: parsed.sections || []
        });
        get().saveHistoryState(parsed.sections);
      }
      set({ loading: false });
    }
  },

  // Save layout state to Express Backend
  savePage: async () => {
    const { pageId, pageTitle, pageTheme, sections } = get();
    const payload = { id: pageId, title: pageTitle, theme: pageTheme, sections };
    
    // Autosave to LocalStorage
    localStorage.setItem('pb_page_data', JSON.stringify(payload));
    set({ loading: true, successMessage: null, error: null });

    try {
      const response = await fetch(`${API_BASE_URL}/pages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        set({ loading: false, successMessage: 'Page state saved to Express Backend!' });
        setTimeout(() => set({ successMessage: null }), 3000);
      } else {
        set({ loading: false, error: 'Failed to save to backend server' });
      }
    } catch (err) {
      set({ loading: false, successMessage: 'Saved locally (Offline Mode)' });
      setTimeout(() => set({ successMessage: null }), 3000);
    }
  },

  // Publish dynamic static HTML landing page
  publishPage: async () => {
    const { pageId } = get();
    // Save first to sync states
    await get().savePage();
    
    set({ loading: true, successMessage: null, error: null });
    try {
      const response = await fetch(`${API_BASE_URL}/pages/${pageId}/publish`, {
        method: 'POST'
      });
      if (response.ok) {
        const resData = await response.json();
        set({ loading: false, successMessage: 'Published Successfully! Direct link opened.' });
        setTimeout(() => set({ successMessage: null }), 4000);
        return resData.url; // Returns direct URL to open
      } else {
        set({ loading: false, error: 'Publishing compilation failed' });
      }
    } catch (err) {
      set({ loading: false, error: 'Static Site publisher offline. Express server required.' });
    }
    return null;
  },

  // Import JSON configuration
  importPageJson: (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.sections && Array.isArray(parsed.sections)) {
        set({
          pageTitle: parsed.title || 'Imported Design',
          pageTheme: parsed.theme || 'dark',
          sections: parsed.sections
        });
        get().saveHistoryState(parsed.sections);
        get().savePage();
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  },

  // Update Page Title
  updatePageTitle: (title) => {
    set({ pageTitle: title });
  },

  // Section Manipulation
  addSection: (type, variant, index) => {
    const template = TEMPLATE_BLOCKS[type]?.[variant];
    if (!template) return;

    // Create deep copy
    const newSection = JSON.parse(JSON.stringify(template));
    newSection.id = `sec-${type}-${Date.now()}`;

    const currentSections = [...get().sections];
    if (typeof index === 'number') {
      currentSections.splice(index, 0, newSection);
    } else {
      currentSections.push(newSection);
    }

    set({ sections: currentSections, selectedSectionId: newSection.id });
    get().saveHistoryState(currentSections);
    get().savePage(); // Autosave
  },

  deleteSection: (sectionId) => {
    const filtered = get().sections.filter(s => s.id !== sectionId);
    set({ 
      sections: filtered, 
      selectedSectionId: get().selectedSectionId === sectionId ? null : get().selectedSectionId,
      selectedElement: null
    });
    get().saveHistoryState(filtered);
    get().savePage();
  },

  duplicateSection: (sectionId) => {
    const index = get().sections.findIndex(s => s.id === sectionId);
    if (index === -1) return;

    const source = get().sections[index];
    const clone = JSON.parse(JSON.stringify(source));
    clone.id = `sec-${source.type}-${Date.now()}`;

    const currentSections = [...get().sections];
    currentSections.splice(index + 1, 0, clone);

    set({ sections: currentSections, selectedSectionId: clone.id });
    get().saveHistoryState(currentSections);
    get().savePage();
  },

  moveSection: (sectionId, direction) => {
    const sections = [...get().sections];
    const index = sections.findIndex(s => s.id === sectionId);
    if (index === -1) return;

    if (direction === 'up' && index > 0) {
      const temp = sections[index];
      sections[index] = sections[index - 1];
      sections[index - 1] = temp;
    } else if (direction === 'down' && index < sections.length - 1) {
      const temp = sections[index];
      sections[index] = sections[index + 1];
      sections[index + 1] = temp;
    }

    set({ sections });
    get().saveHistoryState(sections);
    get().savePage();
  },

  clearCanvas: () => {
    set({ sections: [], selectedSectionId: null, selectedElement: null });
    get().saveHistoryState([]);
    get().savePage();
  },

  // Edit element properties
  updateSectionStyle: (sectionId, styleKey, value) => {
    const sections = get().sections.map(s => {
      if (s.id === sectionId) {
        return {
          ...s,
          styles: {
            ...s.styles,
            [styleKey]: value
          }
        };
      }
      return s;
    });
    set({ sections });
    get().saveHistoryState(sections);
  },

  updateSectionContent: (sectionId, fieldPath, value, index = null, subField = null) => {
    const sections = get().sections.map(s => {
      if (s.id === sectionId) {
        const content = { ...s.content };
        
        // Handle array contents like cards
        if (index !== null) {
          const list = [...(content[fieldPath] || [])];
          if (list[index]) {
            if (subField) {
              list[index] = { ...list[index], [subField]: value };
            } else {
              list[index] = value;
            }
          }
          content[fieldPath] = list;
        } else {
          // Handle button objects or direct fields
          if (subField) {
            content[fieldPath] = { ...content[fieldPath], [subField]: value };
          } else {
            content[fieldPath] = value;
          }
        }

        return { ...s, content };
      }
      return s;
    });

    set({ sections });
    // Don't auto-push history on key-up keyboard edit events, but call saveHistoryState periodically or on blur.
    // For general inline text changes, we will push history.
    get().saveHistoryState(sections);
  },

  // Interactive configurations
  setViewport: (mode) => set({ viewportMode: mode }),
  setEditorMode: (mode) => set({ editorMode: mode, selectedSectionId: null, selectedElement: null }),
  setSelectedSection: (id) => set({ selectedSectionId: id, selectedElement: null }),
  setSelectedElement: (element) => set({ selectedElement: element }), // { sectionId, field, index, subField }

  // History operations (Undo/Redo)
  saveHistoryState: (sections) => {
    const { history, historyIndex } = get();
    // Truncate future states if we performed actions after an undo
    const truncated = history.slice(0, historyIndex + 1);
    
    // Add current sections state
    const newHistory = [...truncated, JSON.parse(JSON.stringify(sections))];
    
    // Limit history stack size to 30 states
    if (newHistory.length > 30) {
      newHistory.shift();
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const targetIndex = historyIndex - 1;
      const targetState = JSON.parse(JSON.stringify(history[targetIndex]));
      set({
        sections: targetState,
        historyIndex: targetIndex,
        selectedSectionId: null,
        selectedElement: null
      });
      get().savePage();
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const targetIndex = historyIndex + 1;
      const targetState = JSON.parse(JSON.stringify(history[targetIndex]));
      set({
        sections: targetState,
        historyIndex: targetIndex,
        selectedSectionId: null,
        selectedElement: null
      });
      get().savePage();
    }
  }
}));
