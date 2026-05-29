import React, { useState } from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';
import { 
  Monitor, Tablet, Smartphone, Eye, Edit3, 
  Undo2, Redo2, Save, CloudLightning, Trash2, 
  Upload, Download, Plus, CheckCircle2 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const TopToolbar = () => {
  const {
    pageTitle, updatePageTitle,
    viewportMode, setViewport,
    editorMode, setEditorMode,
    sections, clearCanvas,
    undo, redo,
    historyIndex, history,
    savePage, publishPage, importPageJson,
    successMessage, error, loading
  } = useBuilderStore();

  const [showJsonDialog, setShowJsonDialog] = useState(false);
  const [jsonText, setJsonText] = useState('');
  const [dialogMode, setDialogMode] = useState('export'); // 'import' | 'export'

  const handleSave = async () => {
    await savePage();
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#6366f1', '#a855f7', '#3b82f6']
    });
  };

  const handlePublish = async () => {
    const url = await publishPage();
    if (url) {
      window.open(url, '_blank');
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#10b981', '#6366f1', '#f59e0b']
      });
    }
  };

  const handleExportClick = () => {
    const data = {
      title: pageTitle,
      theme: 'dark',
      sections
    };
    setJsonText(JSON.stringify(data, null, 2));
    setDialogMode('export');
    setShowJsonDialog(true);
  };

  const handleImportClick = () => {
    setJsonText('');
    setDialogMode('import');
    setShowJsonDialog(true);
  };

  const handleImportSubmit = () => {
    const success = importPageJson(jsonText);
    if (success) {
      setShowJsonDialog(false);
      confetti({
        particleCount: 50,
        colors: ['#6366f1']
      });
    } else {
      alert('Invalid JSON layout configuration. Check format and try again.');
    }
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <header className="h-14 border-b border-slate-900 bg-slate-950 flex items-center justify-between px-6 select-none relative z-40">
      {/* Title block */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/20 tracking-tighter text-sm">
          WP
        </div>
        <div className="flex flex-col text-left">
          <input 
            type="text" 
            value={pageTitle}
            onChange={(e) => updatePageTitle(e.target.value)}
            placeholder="Name your landing page..."
            className="bg-transparent border-none text-sm font-semibold text-slate-100 hover:bg-slate-900/50 focus:bg-slate-900 focus:ring-1 focus:ring-slate-800 rounded px-1.5 py-0.5 focus:outline-none transition w-48 truncate"
          />
          <span className="text-[10px] text-indigo-400 font-mono pl-1.5 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-slow" />
            Vercel Engine Live
          </span>
        </div>
      </div>

      {/* Center Viewport Selector */}
      {editorMode === 'edit' && (
        <div className="flex items-center bg-slate-900 border border-slate-850 p-0.5 rounded-lg shadow-inner">
          <button
            onClick={() => setViewport('desktop')}
            title="Desktop Simulation"
            className={`p-1.5 rounded-md transition ${viewportMode === 'desktop' ? 'bg-slate-800 text-indigo-400 shadow' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('tablet')}
            title="Tablet Simulation"
            className={`p-1.5 rounded-md transition ${viewportMode === 'tablet' ? 'bg-slate-800 text-indigo-400 shadow' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewport('mobile')}
            title="Mobile Simulation"
            className={`p-1.5 rounded-md transition ${viewportMode === 'mobile' ? 'bg-slate-800 text-indigo-400 shadow' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Right Controls Area */}
      <div className="flex items-center gap-4">
        {/* Undo/Redo */}
        {editorMode === 'edit' && (
          <div className="flex items-center border-r border-slate-900 pr-4 gap-1">
            <button
              onClick={undo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              className="p-1.5 rounded-md hover:bg-slate-900 text-slate-500 hover:text-slate-300 disabled:opacity-30 disabled:hover:bg-transparent transition"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={redo}
              disabled={!canRedo}
              title="Redo (Ctrl+Y)"
              className="p-1.5 rounded-md hover:bg-slate-900 text-slate-500 hover:text-slate-300 disabled:opacity-30 disabled:hover:bg-transparent transition"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* View Mode Toggle */}
        <div className="flex items-center bg-slate-900 border border-slate-850 p-0.5 rounded-lg shadow-inner text-xs">
          <button
            onClick={() => setEditorMode('edit')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition ${editorMode === 'edit' ? 'bg-slate-800 text-indigo-400 font-bold shadow' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Builder</span>
          </button>
          <button
            onClick={() => setEditorMode('preview')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition ${editorMode === 'preview' ? 'bg-slate-800 text-indigo-400 font-bold shadow' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
        </div>

        {/* Operations */}
        {editorMode === 'edit' && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleImportClick}
              title="Import Layout JSON"
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-850 rounded-lg transition"
            >
              <Upload className="w-4 h-4" />
            </button>
            <button
              onClick={handleExportClick}
              title="Export Layout JSON"
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-850 rounded-lg transition"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={clearCanvas}
              title="Clear Canvas"
              className="p-2 bg-slate-900 hover:bg-red-950/40 text-slate-400 hover:text-red-400 border border-slate-850 rounded-lg transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            {/* Sync Save */}
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 rounded-lg text-xs font-semibold transition"
            >
              <Save className="w-3.5 h-3.5 text-indigo-400" />
              <span>Save</span>
            </button>

            {/* REST Static Site Publisher */}
            <button
              onClick={handlePublish}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-95"
            >
              <CloudLightning className="w-3.5 h-3.5 text-indigo-200 fill-indigo-200" />
              <span>Publish Site</span>
            </button>
          </div>
        )}
      </div>

      {/* JSON Import/Export Popup Modal Dialog */}
      {showJsonDialog && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-xl shadow-2xl p-6 flex flex-col gap-4 animate-slide-up text-left">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold font-outfit text-white flex items-center gap-2">
                {dialogMode === 'export' ? <Download className="w-5 h-5 text-indigo-400" /> : <Upload className="w-5 h-5 text-indigo-400" />}
                {dialogMode === 'export' ? 'Export Page Layout JSON' : 'Import Page Layout JSON'}
              </h3>
              <button 
                onClick={() => setShowJsonDialog(false)}
                className="text-slate-400 hover:text-white text-sm bg-slate-800 px-2.5 py-1 rounded"
              >
                Close
              </button>
            </div>
            
            <p className="text-xs text-slate-400">
              {dialogMode === 'export' 
                ? 'Copy this JSON model to integrate into your backend server, or load inside our visual editor later.' 
                : 'Paste a page builder layout JSON below to reconstruct the entire page canvas.'}
            </p>

            <textarea
              value={jsonText}
              readOnly={dialogMode === 'export'}
              onChange={(e) => setJsonText(e.target.value)}
              className="w-full h-80 bg-slate-950 border border-slate-850 rounded-lg p-4 font-mono text-xs text-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder='{ "title": "My Page", "sections": [] }'
            />

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button 
                onClick={() => setShowJsonDialog(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg text-sm font-semibold transition"
              >
                Cancel
              </button>
              {dialogMode === 'export' ? (
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(jsonText);
                    alert('JSON copied to clipboard!');
                  }}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition shadow-md shadow-indigo-600/10"
                >
                  Copy to Clipboard
                </button>
              ) : (
                <button 
                  onClick={handleImportSubmit}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition shadow-md shadow-indigo-600/10"
                >
                  Load Layout JSON
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Success saving toasts */}
      {successMessage && (
        <div className="absolute top-16 right-6 z-50 bg-slate-900 border border-indigo-500/30 text-slate-100 px-4 py-2.5 rounded-lg shadow-2xl flex items-center gap-2 animate-slide-up text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}
    </header>
  );
};
export default TopToolbar;
