import React, { useEffect } from 'react';
import { useBuilderStore } from './store/useBuilderStore';
import TopToolbar from './components/Dashboard/TopToolbar';
import LeftSidebar from './components/Dashboard/LeftSidebar';
import RightSidebar from './components/Dashboard/RightSidebar';
import Canvas from './components/Dashboard/Canvas';

function App() {
  const { 
    initWorkspace, 
    editorMode, 
    undo, 
    redo, 
    savePage,
    setSelectedSection,
    setSelectedElement
  } = useBuilderStore();

  // Load workspace state from Express Backend or LocalStorage on mount
  useEffect(() => {
    initWorkspace();
  }, [initWorkspace]);

  // Bind premium developer keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // 1. Undo: Ctrl + Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        undo();
      }
      
      // 2. Redo: Ctrl + Y
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        redo();
      }
      
      // 3. Save: Ctrl + S
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        savePage();
      }

      // 4. Escape: Deselect selected item
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedSection(null);
        setSelectedElement(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, savePage, setSelectedSection, setSelectedElement]);

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 overflow-hidden text-slate-100 select-none">
      {/* 1. Header Toolbar */}
      <TopToolbar />

      {/* 2. Main Work Panel */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Elements ToolBox (only in edit mode) */}
        {editorMode === 'edit' && <LeftSidebar />}

        {/* Center Live Simulation Viewport */}
        <Canvas />

        {/* Right Styles Inspector Controls (only in edit mode) */}
        {editorMode === 'edit' && <RightSidebar />}
      </div>
    </div>
  );
}

export default App;
