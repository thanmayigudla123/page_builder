import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Ensure standard directories exist
const UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');
const PUBLISHED_DIR = path.join(__dirname, 'public', 'published');
const DATA_DIR = path.join(__dirname, 'data');

[UPLOADS_DIR, PUBLISHED_DIR, DATA_DIR].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Serve uploaded and published static files
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(UPLOADS_DIR));
app.use('/published', express.static(PUBLISHED_DIR));

// Configure Multer for local image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'img-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Default starting template
const DEFAULT_PAGE = {
  id: 'home',
  title: 'Next-Gen Visual Landing Page',
  theme: 'dark',
  sections: [
    {
      id: 'sec-hero-1',
      type: 'hero',
      variant: 'gradient',
      styles: {
        paddingTop: 'pt-24',
        paddingBottom: 'pb-24',
        bgGradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #311042 100%)',
        textColor: '#ffffff',
        align: 'center',
        titleSize: 'text-6xl',
        subtitleSize: 'text-xl'
      },
      content: {
        title: 'Create Beautiful Visual Pages in Real-Time',
        subtitle: 'The ultimate professional WordPress-style drag-and-drop landing page builder built with React, Tailwind CSS, and Node.js.',
        primaryBtn: { text: 'Start Building', url: '#builder', target: '_self', variant: 'gradient', size: 'lg', radius: 'rounded-full' },
        secondaryBtn: { text: 'View Source', url: 'https://github.com', target: '_blank', variant: 'outline', size: 'lg', radius: 'rounded-full' }
      }
    },
    {
      id: 'sec-cards-1',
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
        cardHover: 'hover:-translate-y-2'
      },
      content: {
        sectionTitle: 'Powerful Visual Tools',
        sectionSubtitle: 'Everything you need to craft high-converting layouts, components, and interactive templates.',
        cards: [
          {
            id: 'card-1',
            title: 'Inline Editing',
            description: 'Click any element to modify content directly on canvas. Double click headers, subtitles or buttons to edit.',
            icon: 'Layout',
            btnText: 'Learn More',
            btnUrl: '#'
          },
          {
            id: 'card-2',
            title: 'Advanced Property Panel',
            description: 'Complete Elementor-like dashboard on the right sidebar. Adjust font weight, letter spacing, backgrounds, padding, and alignments.',
            icon: 'Sliders',
            btnText: 'Learn More',
            btnUrl: '#'
          },
          {
            id: 'card-3',
            title: 'Static Publisher Backend',
            description: 'Publish your designs with one click. The Node.js compiler spits out optimized standalone HTML with full responsive support.',
            icon: 'Cpu',
            btnText: 'Learn More',
            btnUrl: '#'
          }
        ]
      }
    },
    {
      id: 'sec-cta-1',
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
        btn: { text: 'Create Your Account Now', url: '#', target: '_self', variant: 'solid-white', size: 'xl', radius: 'rounded-lg' }
      }
    }
  ]
};

const PAGES_FILE = path.join(DATA_DIR, 'pages.json');

// Initialize database with default page if empty
if (!fs.existsSync(PAGES_FILE)) {
  fs.writeFileSync(PAGES_FILE, JSON.stringify([DEFAULT_PAGE], null, 2), 'utf8');
}

// Helper to read pages database
const readPages = () => {
  try {
    const data = fs.readFileSync(PAGES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [DEFAULT_PAGE];
  }
};

// Helper to write pages database
const writePages = (pages) => {
  fs.writeFileSync(PAGES_FILE, JSON.stringify(pages, null, 2), 'utf8');
};

// --- API ROUTES ---

// 1. Get all pages
app.get('/api/pages', (req, res) => {
  const pages = readPages();
  const summary = pages.map(p => ({ id: p.id, title: p.title, theme: p.theme }));
  res.json(summary);
});

// 2. Get specific page design JSON
app.get('/api/pages/:id', (req, res) => {
  const pages = readPages();
  const page = pages.find(p => p.id === req.params.id);
  if (page) {
    res.json(page);
  } else {
    // If requesting default home but it was somehow missing
    if (req.params.id === 'home') {
      res.json(DEFAULT_PAGE);
    } else {
      res.status(404).json({ error: 'Page not found' });
    }
  }
});

// 3. Save specific page design JSON
app.post('/api/pages', (req, res) => {
  const { id, title, theme, sections } = req.body;
  if (!id) {
    return res.status(400).json({ error: 'Page ID is required' });
  }

  const pages = readPages();
  const index = pages.findIndex(p => p.id === id);

  const updatedPage = { id, title: title || 'Untitled Page', theme: theme || 'dark', sections: sections || [] };

  if (index !== -1) {
    pages[index] = updatedPage;
  } else {
    pages.push(updatedPage);
  }

  writePages(pages);
  res.json({ success: true, message: 'Page design saved successfully!', page: updatedPage });
});

// 4. File Upload endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }
  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ success: true, url: fileUrl });
});

// 5. Generate and publish static HTML file
app.post('/api/pages/:id/publish', (req, res) => {
  const { id } = req.params;
  const pages = readPages();
  const page = pages.find(p => p.id === id);

  if (!page) {
    return res.status(404).json({ error: 'Page design not found. Save first before publishing.' });
  }

  try {
    const htmlContent = compileStaticHtml(page);
    const filePath = path.join(PUBLISHED_DIR, `${id}.html`);
    fs.writeFileSync(filePath, htmlContent, 'utf8');

    const publishedUrl = `${req.protocol}://${req.get('host')}/published/${id}.html`;
    res.json({ success: true, url: publishedUrl, filePath });
  } catch (err) {
    console.error('HTML compilation error:', err);
    res.status(500).json({ error: 'Failed to compile page to static HTML', details: err.message });
  }
});

// --- HTML COMPILER ENGINE ---
function compileStaticHtml(page) {
  const { title, theme, sections } = page;
  const isDark = theme === 'dark';

  let sectionsHtml = '';

  sections.forEach(section => {
    if (section.type === 'hero') {
      sectionsHtml += renderHeroHtml(section);
    } else if (section.type === 'cards') {
      sectionsHtml += renderCardsHtml(section);
    } else if (section.type === 'cta') {
      sectionsHtml += renderCtaHtml(section);
    } else if (section.type === 'custom') {
      sectionsHtml += renderCustomHtml(section);
    }
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            outfit: ['Outfit', 'sans-serif'],
          }
        }
      }
    }
  </script>
  <style>
    body {
      font-family: 'Inter', sans-serif;
      margin: 0;
      padding: 0;
      background-color: ${isDark ? '#0f172a' : '#ffffff'};
      color: ${isDark ? '#f8fafc' : '#0f172a'};
      scroll-behavior: smooth;
    }
  </style>
</head>
<body class="${isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900'}">
  <main class="min-h-screen">
    ${sectionsHtml}
  </main>
</body>
</html>`;
}

// RENDERERS FOR STATIC BLOCKS
function renderHeroHtml(sec) {
  const { styles, content } = sec;
  const bgStyle = styles.bgGradient ? `background: ${styles.bgGradient};` : (styles.bgColor ? `background-color: ${styles.bgColor};` : '');
  const bgImg = styles.bgImage ? `background-image: url('${styles.bgImage}'); background-size: cover; background-position: center;` : '';
  const textColor = styles.textColor ? `color: ${styles.textColor};` : '';
  
  const textAlignment = styles.align || 'center';
  const alignClass = textAlignment === 'left' ? 'text-left items-start' : (textAlignment === 'right' ? 'text-right items-end' : 'text-center items-center');
  
  const titleSize = styles.titleSize || 'text-5xl';
  const titleWeight = styles.titleWeight || 'font-bold';
  const titleColor = styles.titleColor ? `color: ${styles.titleColor}` : '';
  const subSize = styles.subtitleSize || 'text-lg';
  const subColor = styles.subColor ? `color: ${styles.subColor}` : '';

  const paddingVal = `${styles.paddingTop || 'pt-24'} ${styles.paddingBottom || 'pb-24'}`;

  // Button styles builder
  const getBtnStyles = (btn) => {
    if (!btn) return '';
    let btnStyle = '';
    if (btn.variant === 'primary') {
      btnStyle = 'bg-indigo-600 text-white hover:bg-indigo-700';
    } else if (btn.variant === 'secondary') {
      btnStyle = 'bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700';
    } else if (btn.variant === 'gradient') {
      btnStyle = 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-95';
    } else if (btn.variant === 'solid-white') {
      btnStyle = 'bg-white text-slate-900 hover:bg-slate-100';
    } else {
      btnStyle = 'border border-slate-500 hover:bg-slate-800/30';
    }
    return `${btnStyle} inline-flex items-center justify-center font-semibold px-6 py-3 transition duration-300 ${btn.radius || 'rounded-md'} ${btn.size === 'lg' ? 'text-lg' : (btn.size === 'xl' ? 'text-xl px-8 py-4' : 'text-base')}`;
  };

  const primaryBtnHtml = content.primaryBtn && content.primaryBtn.text ? `
    <a href="${content.primaryBtn.url || '#'}" target="${content.primaryBtn.target || '_self'}" class="${getBtnStyles(content.primaryBtn)}">
      ${content.primaryBtn.text}
    </a>` : '';

  const secondaryBtnHtml = content.secondaryBtn && content.secondaryBtn.text ? `
    <a href="${content.secondaryBtn.url || '#'}" target="${content.secondaryBtn.target || '_self'}" class="${getBtnStyles(content.secondaryBtn)}">
      ${content.secondaryBtn.text}
    </a>` : '';

  if (sec.variant === 'split') {
    return `
    <section style="${bgStyle} ${bgImg} ${textColor}" class="relative overflow-hidden ${paddingVal}">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="flex flex-col gap-6 text-left items-start">
          <h1 style="${titleColor}" class="${titleSize} ${titleWeight} tracking-tight leading-none font-outfit">
            ${content.title || 'Add Title Here'}
          </h1>
          <p style="${subColor}" class="${subSize} text-slate-300 max-w-lg">
            ${content.subtitle || 'Add subtitle content here.'}
          </p>
          <div class="flex flex-wrap gap-4 mt-2">
            ${primaryBtnHtml}
            ${secondaryBtnHtml}
          </div>
        </div>
        <div class="w-full flex justify-center">
          <img src="${content.image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80'}" 
               class="rounded-2xl shadow-2xl max-w-full h-auto object-cover border border-slate-700/50" 
               style="max-height: 480px; border-radius: ${styles.imgRadius || '1rem'};" alt="Hero Image">
        </div>
      </div>
    </section>`;
  }

  return `
  <section style="${bgStyle} ${bgImg} ${textColor}" class="relative overflow-hidden ${paddingVal}">
    <div class="max-w-4xl mx-auto px-6 flex flex-col ${alignClass} gap-6">
      <h1 style="${titleColor}" class="${titleSize} ${titleWeight} tracking-tight leading-tight font-outfit">
        ${content.title || 'Add Title Here'}
      </h1>
      <p style="${subColor}" class="${subSize} text-slate-300 max-w-2xl">
        ${content.subtitle || 'Add subtitle content here.'}
      </p>
      <div class="flex flex-wrap justify-center gap-4 mt-4">
        ${primaryBtnHtml}
        ${secondaryBtnHtml}
      </div>
    </div>
  </section>`;
}

function renderCardsHtml(sec) {
  const { styles, content } = sec;
  const bgStyle = styles.bgColor ? `background-color: ${styles.bgColor};` : '';
  const textColor = styles.textColor ? `color: ${styles.textColor};` : '';
  const cols = styles.columns || '3';
  const gridColsClass = cols === '4' ? 'md:grid-cols-4' : (cols === '2' ? 'md:grid-cols-2' : (cols === '1' ? 'grid-cols-1' : 'md:grid-cols-3'));
  const cardBg = styles.cardBg || 'rgba(30, 41, 59, 0.5)';
  const cardBorder = styles.cardBorder || 'rgba(51, 65, 85, 0.5)';
  const cardShadow = styles.cardShadow || 'shadow-md';
  const cardHover = styles.cardHover || 'hover:-translate-y-1';

  let cardsHtml = '';

  if (content.cards && content.cards.length > 0) {
    content.cards.forEach(card => {
      const cardImageHtml = card.image ? `
        <div class="relative w-full h-48 overflow-hidden rounded-t-xl">
          <img src="${card.image}" class="w-full h-full object-cover" alt="${card.title}">
        </div>` : '';

      const cardBtnHtml = card.btnText ? `
        <div class="mt-auto pt-4">
          <a href="${card.btnUrl || '#'}" class="text-indigo-400 hover:text-indigo-300 inline-flex items-center text-sm font-semibold gap-1 transition">
            ${card.btnText} →
          </a>
        </div>` : '';

      cardsHtml += `
      <div style="background-color: ${cardBg}; border-color: ${cardBorder};" 
           class="flex flex-col p-6 rounded-xl border transition-all duration-300 ${cardShadow} ${cardHover} text-left">
        ${cardImageHtml}
        <div class="flex flex-col gap-2 mt-4 flex-grow">
          <h4 class="text-xl font-bold font-outfit text-white">${card.title || 'Card Title'}</h4>
          <p class="text-slate-400 text-sm leading-relaxed">${card.description || 'Card description here.'}</p>
        </div>
        ${cardBtnHtml}
      </div>`;
    });
  }

  return `
  <section style="${bgStyle} ${textColor}" class="${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-3">
        <h2 class="text-3xl font-extrabold font-outfit text-white">${content.sectionTitle || 'Feature Blocks'}</h2>
        <p class="text-slate-400">${content.sectionSubtitle || 'Discover features and templates'}</p>
      </div>
      <div class="grid grid-cols-1 ${gridColsClass} gap-8">
        ${cardsHtml}
      </div>
    </div>
  </section>`;
}

function renderCtaHtml(sec) {
  const { styles, content } = sec;
  const bgStyle = styles.bgGradient ? `background: ${styles.bgGradient};` : (styles.bgColor ? `background-color: ${styles.bgColor};` : '');
  const textColor = styles.textColor ? `color: ${styles.textColor};` : '';
  const align = styles.align || 'center';
  const alignClass = align === 'left' ? 'text-left items-start justify-between' : (align === 'right' ? 'text-right items-end justify-between' : 'text-center items-center justify-center');
  const btn = content.btn;

  const btnHtml = btn && btn.text ? `
    <a href="${btn.url || '#'}" target="${btn.target || '_self'}" 
       class="inline-flex items-center justify-center font-bold px-8 py-4 transition duration-300 ${btn.radius || 'rounded-md'} ${btn.variant === 'solid-white' ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-slate-900 text-white hover:bg-slate-800'} shadow-lg text-lg">
      ${btn.text}
    </a>` : '';

  return `
  <section style="${bgStyle} ${textColor}" class="${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}">
    <div class="max-w-6xl mx-auto px-6">
      <div class="flex flex-col md:flex-row gap-8 items-center ${alignClass} p-8 md:p-12 rounded-2xl border border-slate-700/30 backdrop-blur-md">
        <div class="flex flex-col gap-3 max-w-2xl ${align === 'left' ? 'text-left' : (align === 'right' ? 'text-right' : 'text-center')}">
          <h2 class="text-3xl md:text-4xl font-extrabold font-outfit text-white">${content.title || 'CTA Title'}</h2>
          <p class="text-slate-100 opacity-90 text-base md:text-lg">${content.subtitle || 'CTA description content'}</p>
        </div>
        <div class="flex-shrink-0 mt-4 md:mt-0">
          ${btnHtml}
        </div>
      </div>
    </div>
  </section>`;
}

function renderCustomHtml(sec) {
  const { styles, content } = sec;
  const bgStyle = styles.bgColor ? `background-color: ${styles.bgColor};` : '';
  const textColor = styles.textColor ? `color: ${styles.textColor};` : '';

  if (sec.variant === 'faq') {
    let itemsHtml = '';
    if (content.faqs && content.faqs.length > 0) {
      content.faqs.forEach((faq, index) => {
        itemsHtml += `
        <div class="border-b border-slate-700 py-4">
          <details class="group cursor-pointer">
            <summary class="flex justify-between items-center font-semibold text-lg text-white list-none">
              <span>${faq.question || 'Question text'}</span>
              <span class="transition group-open:rotate-180">
                <svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <p class="text-slate-400 mt-3 leading-relaxed text-sm">${faq.answer || 'Answer content here.'}</p>
          </details>
        </div>`;
      });
    }
    return `
    <section style="${bgStyle} ${textColor}" class="${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}">
      <div class="max-w-4xl mx-auto px-6">
        <div class="text-center mb-10 flex flex-col gap-2">
          <h2 class="text-3xl font-bold text-white font-outfit">${content.title || 'Frequently Asked Questions'}</h2>
          <p class="text-slate-400">${content.subtitle || 'Got questions? We have answers.'}</p>
        </div>
        <div class="flex flex-col gap-2">
          ${itemsHtml}
        </div>
      </div>
    </section>`;
  }

  if (sec.variant === 'logos') {
    let logosHtml = '';
    if (content.logos && content.logos.length > 0) {
      content.logos.forEach(logo => {
        logosHtml += `
        <div class="h-12 flex items-center justify-center p-2 opacity-50 hover:opacity-100 transition duration-300">
          <img src="${logo.url}" class="max-h-full max-w-full object-contain filter grayscale invert" alt="${logo.name}">
        </div>`;
      });
    }
    return `
    <section style="${bgStyle} ${textColor}" class="${styles.paddingTop || 'pt-12'} ${styles.paddingBottom || 'pb-12'} border-y border-slate-800">
      <div class="max-w-7xl mx-auto px-6">
        <p class="text-center text-sm font-semibold tracking-wider text-slate-500 uppercase mb-8">${content.title || 'TRUSTED BY LEADERS WORLDWIDE'}</p>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
          ${logosHtml}
        </div>
      </div>
    </section>`;
  }

  // Fallback: Rich text section
  return `
  <section style="${bgStyle} ${textColor}" class="${styles.paddingTop || 'pt-16'} ${styles.paddingBottom || 'pb-16'}">
    <div class="max-w-3xl mx-auto px-6 text-center flex flex-col gap-6">
      <h2 class="text-4xl font-extrabold font-outfit text-white">${content.title || 'Rich Text Header'}</h2>
      <div class="text-slate-300 text-lg leading-relaxed">${content.body || 'Add HTML or markdown text content here.'}</div>
    </div>
  </section>`;
}

app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`  Express backend running on http://localhost:${PORT}`);
  console.log(`  Published sites served from http://localhost:${PORT}/published/`);
  console.log(`===================================================`);
});
