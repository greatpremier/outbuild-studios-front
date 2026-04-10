import React, { useEffect, useRef, useState } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Save, RefreshCw, Monitor, Tablet, Smartphone, 
  Layout, Settings, Layers, Palette, Type, Image as ImageIcon,
  Square, MousePointer2, ChevronRight, ChevronDown, 
  Plus, Search, Upload, FolderOpen, Shapes, Sparkles,
  Undo2, Redo2, Trash2, Copy, Grid3X3, MoreHorizontal
} from 'lucide-react';
import { toast } from 'sonner';

export function GrapesJSEditor() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [editor, setEditor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeRailTab, setActiveRailTab] = useState('design');
  const [showSidebar, setShowSidebar] = useState(true);
  const [selectedComponent, setSelectedComponent] = useState<any>(null);

  useEffect(() => {
    if (editorRef.current && !editor) {
      const gjsEditor = grapesjs.init({
        container: editorRef.current,
        height: '100%',
        width: 'auto',
        storageManager: false,
        panels: { defaults: [] },
        canvas: {
          styles: [
            'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&family=Space+Grotesk:wght@500;700&display=swap'
          ],
        },
        blockManager: {
          appendTo: '#blocks-container',
          blocks: [
            // Templates / Layouts
            {
              id: 'template-1',
              label: 'Promo Banner',
              category: 'Design',
              content: `<div style="padding: 40px; background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%); color: white; border-radius: 24px; text-align: center; font-family: 'Space Grotesk', sans-serif;">
                <h1 style="font-size: 3rem; margin-bottom: 10px;">SUMMER SALE</h1>
                <p style="font-size: 1.2rem; opacity: 0.9;">Up to 50% off on all items</p>
                <div style="margin-top: 20px; display: inline-block; padding: 12px 32px; background: white; color: black; border-radius: 100px; font-weight: bold;">SHOP NOW</div>
              </div>`,
            },
            // Elements / Shapes
            {
              id: 'rect',
              label: 'Square',
              category: 'Elements',
              content: '<div style="width: 100px; height: 100px; background-color: #000;"></div>',
            },
            {
              id: 'circle',
              label: 'Circle',
              category: 'Elements',
              content: '<div style="width: 100px; height: 100px; background-color: #000; border-radius: 100%;"></div>',
            },
            // Text
            {
              id: 'text-h1',
              label: 'Heading 1',
              category: 'Text',
              content: '<h1 style="font-family: Inter, sans-serif; font-size: 3rem; font-weight: 800;">Add a heading</h1>',
            },
            {
              id: 'text-p',
              label: 'Body Text',
              category: 'Text',
              content: '<p style="font-family: Inter, sans-serif; font-size: 1rem; color: #444;">Add a little bit of body text</p>',
            },
            // Images
            {
              id: 'image',
              label: 'Image',
              category: 'Uploads',
              content: { type: 'image', style: { width: '100%', height: 'auto' } },
            },
          ],
        },
        layerManager: { appendTo: '#layers-container' },
        styleManager: {
          appendTo: '#styles-container',
          sectors: [
            {
              name: 'Layout',
              open: true,
              buildProps: ['width', 'height', 'margin', 'padding', 'display', 'flex-direction', 'justify-content', 'align-items'],
            },
            {
              name: 'Typography',
              open: true,
              buildProps: ['font-family', 'font-size', 'font-weight', 'color', 'line-height', 'text-align'],
            },
            {
              name: 'Appearance',
              open: true,
              buildProps: ['background-color', 'border-radius', 'border', 'box-shadow', 'opacity'],
            },
          ],
        },
        traitManager: { appendTo: '#traits-container' },
        selectorManager: { appendTo: '#selectors-container' },
      });

      // Event Listeners
      gjsEditor.on('component:selected', (model) => {
        setSelectedComponent(model);
      });

      gjsEditor.on('component:deselected', () => {
        setSelectedComponent(null);
      });

      setEditor(gjsEditor);
      setLoading(false);
    }

    return () => {
      if (editor) {
        editor.destroy();
      }
    };
  }, [editor]);

  const handleSave = () => {
    if (editor) {
      const html = editor.getHtml();
      toast.success("Design saved to OutBuild library!");
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-120px)] min-h-[600px] md:min-h-[800px] bg-[#f0f2f5] overflow-hidden rounded-[2rem] border border-black/10 shadow-2xl">
      {/* OutBuild Top Header */}
      <div className="h-14 bg-white border-b border-black/5 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <h2 className="text-sm font-bold">Summer Campaign Flyer</h2>
            <p className="text-[10px] text-black/40 font-bold uppercase tracking-widest">All changes saved</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-black/5 rounded-full p-1 mr-4">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => editor?.runCommand('core:undo')}>
              <Undo2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => editor?.runCommand('core:redo')}>
              <Redo2 className="w-4 h-4" />
            </Button>
          </div>
          
          <Button variant="outline" size="sm" className="rounded-full border-black/10 h-9 px-4 text-xs font-bold">
            Share
          </Button>
          <Button size="sm" onClick={handleSave} className="bg-[#8b3dff] text-white hover:bg-[#7a2df0] rounded-full px-6 h-9 text-xs font-bold shadow-lg shadow-purple-500/20">
            Download
          </Button>
        </div>
      </div>

      {/* Contextual Toolbar (Canva Style) */}
      <div className="h-12 bg-white border-b border-black/5 flex items-center px-4 gap-2 overflow-x-auto scrollbar-hide">
        {selectedComponent ? (
          <>
            <div className="flex items-center gap-1 border-r border-black/5 pr-2 mr-2">
              <Button variant="ghost" size="sm" className="h-8 text-xs font-medium rounded-md px-3 bg-black/5">
                Inter
                <ChevronDown className="w-3 h-3 ml-2" />
              </Button>
              <div className="flex items-center bg-black/5 rounded-md h-8 px-1">
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-sm">-</Button>
                <span className="text-xs font-bold px-2">16</span>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-sm">+</Button>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md"><Palette className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md font-bold">B</Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md italic">I</Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md"><Type className="w-4 h-4" /></Button>
            </div>
            <div className="flex-1"></div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md" onClick={() => editor?.runCommand('tlb-copy')}><Copy className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md text-red-500" onClick={() => editor?.runCommand('tlb-delete')}><Trash2 className="w-4 h-4" /></Button>
            </div>
          </>
        ) : (
          <div className="text-xs text-black/30 font-medium">Select an element to edit</div>
        )}
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* OutBuild Left Rail */}
        <div className="w-[72px] bg-[#18191b] flex flex-col items-center py-4 gap-4 z-50">
          {[
            { id: 'design', icon: Layout, label: 'Design' },
            { id: 'elements', icon: Shapes, label: 'Elements' },
            { id: 'text', icon: Type, label: 'Text' },
            { id: 'uploads', icon: Upload, label: 'Uploads' },
            { id: 'projects', icon: FolderOpen, label: 'Projects' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveRailTab(tab.id);
                setShowSidebar(true);
              }}
              className={`flex flex-col items-center gap-1 w-full py-2 transition-colors ${activeRailTab === tab.id ? 'text-white' : 'text-white/40 hover:text-white/70'}`}
            >
              <tab.icon className="w-6 h-6" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* OutBuild Secondary Sidebar */}
        {showSidebar && (
          <div className="w-80 bg-white border-r border-black/5 flex flex-col shadow-xl z-40 relative">
            <div className="p-4 flex items-center justify-between border-b border-black/5">
              <h3 className="text-sm font-bold capitalize">{activeRailTab}</h3>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => setShowSidebar(false)}>
                <ChevronRight className="w-4 h-4 -scale-x-100" />
              </Button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              {activeRailTab === 'design' && (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
                    <input placeholder="Search templates" className="w-full bg-black/5 border-none rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 ring-[#8b3dff]/20" />
                  </div>
                  <div id="blocks-container" className="grid grid-cols-2 gap-2"></div>
                </div>
              )}
              
              {activeRailTab === 'elements' && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-black/40 uppercase tracking-widest">Shapes</h4>
                  <div id="blocks-container" className="grid grid-cols-3 gap-2"></div>
                </div>
              )}

              {activeRailTab === 'text' && (
                <div className="space-y-4">
                  <Button className="w-full bg-black/5 text-black hover:bg-black/10 rounded-lg h-12 font-bold text-sm">Add a text box</Button>
                  <div className="space-y-2">
                    <div className="p-4 border border-black/5 rounded-lg hover:border-[#8b3dff] cursor-pointer transition-colors">
                      <h1 className="text-2xl font-bold">Add a heading</h1>
                    </div>
                    <div className="p-4 border border-black/5 rounded-lg hover:border-[#8b3dff] cursor-pointer transition-colors">
                      <h2 className="text-lg font-bold">Add a subheading</h2>
                    </div>
                    <div className="p-4 border border-black/5 rounded-lg hover:border-[#8b3dff] cursor-pointer transition-colors">
                      <p className="text-sm">Add a little bit of body text</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Hidden containers for GrapesJS managers */}
              <div className={activeRailTab === 'styles' ? 'block' : 'hidden'}>
                <div id="selectors-container"></div>
                <div id="styles-container"></div>
              </div>
              <div className={activeRailTab === 'layers' ? 'block' : 'hidden'}>
                <div id="layers-container"></div>
              </div>
            </div>
          </div>
        )}

        {/* OutBuild Main Workspace */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          {/* Canvas Area */}
          <div className="flex-1 relative overflow-auto p-12 flex justify-center items-start scrollbar-hide">
            <div className="relative shadow-[0_8px_30px_rgb(0,0,0,0.12)] bg-white min-w-[375px] min-h-[667px] md:min-w-[800px] md:min-h-[600px]">
              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-50">
                  <div className="w-12 h-12 border-4 border-black/5 border-t-[#8b3dff] rounded-full animate-spin mb-4"></div>
                  <p className="text-sm font-medium text-black/40">Opening your design...</p>
                </div>
              )}
              <div ref={editorRef} className="w-full h-full" />
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="h-12 bg-white border-t border-black/5 flex items-center justify-between px-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold uppercase tracking-widest text-black/40">
                <Grid3X3 className="w-4 h-4 mr-2" />
                Grid View
              </Button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-black/5 px-3 py-1 rounded-full">
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full">-</Button>
                <span className="text-[10px] font-bold">75%</span>
                <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full">+</Button>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full"><MoreHorizontal className="w-4 h-4" /></Button>
            </div>
          </div>
        </div>

        {/* Right Floating Panel: Styles & Layers (Triggered by selection) */}
        {selectedComponent && (
          <div className="absolute right-6 top-32 w-72 bg-white border border-black/10 rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[70%] animate-in slide-in-from-right-4 duration-300">
            <div className="p-4 border-b border-black/5 flex items-center justify-between bg-black/5">
              <h3 className="text-xs font-bold uppercase tracking-widest">Styles</h3>
              <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => setSelectedComponent(null)}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div id="selectors-container" className="mb-4"></div>
              <div id="styles-container"></div>
              <div className="mt-6 pt-6 border-t border-black/5">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Properties</h3>
                <div id="traits-container"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        /* OutBuild-fication of GrapesJS */
        .gjs-cv-canvas {
          width: 100% !important;
          height: 100% !important;
          top: 0 !important;
          background-color: #f0f2f5 !important;
        }
        .gjs-block {
          width: 100% !important;
          min-height: 80px !important;
          padding: 12px !important;
          border: 1px solid rgba(0,0,0,0.05) !important;
          border-radius: 12px !important;
          background: #f9f9f9 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
          font-size: 10px !important;
          font-weight: 700 !important;
          text-transform: capitalize !important;
          color: rgba(0,0,0,0.6) !important;
          cursor: pointer !important;
          transition: all 0.2s ease !important;
          margin: 0 !important;
        }
        .gjs-block:hover {
          border-color: #8b3dff !important;
          background: #fff !important;
          box-shadow: 0 4px 12px rgba(139, 61, 255, 0.1);
        }
        .gjs-sm-sector {
          border-bottom: 1px solid rgba(0,0,0,0.05) !important;
        }
        .gjs-sm-title {
          background-color: transparent !important;
          padding: 12px 0 !important;
          font-weight: 800 !important;
          text-transform: uppercase !important;
          font-size: 10px !important;
          letter-spacing: 0.05em !important;
          color: #000 !important;
        }
        .gjs-sm-property {
          padding: 8px 0 !important;
        }
        .gjs-sm-label {
          font-size: 11px !important;
          color: rgba(0,0,0,0.4) !important;
          margin-bottom: 6px !important;
          font-weight: 600 !important;
        }
        .gjs-field {
          background-color: #f5f5f5 !important;
          border: 1px solid rgba(0,0,0,0.05) !important;
          border-radius: 8px !important;
          padding: 6px 10px !important;
          color: #000 !important;
        }
        .gjs-field input, .gjs-field select {
          color: #000 !important;
          font-size: 11px !important;
          font-weight: 500 !important;
        }
        .gjs-field-color-picker {
          width: 20px !important;
          height: 20px !important;
          border-radius: 4px !important;
        }
        .gjs-clm-tags {
          background-color: #f5f5f5 !important;
          border-radius: 8px !important;
          padding: 6px !important;
        }
        .gjs-clm-tag {
          background-color: #8b3dff !important;
          color: #fff !important;
          border-radius: 6px !important;
          font-size: 10px !important;
          padding: 3px 8px !important;
          font-weight: 600 !important;
        }
        .gjs-one-bg {
          background-color: transparent !important;
        }
        .gjs-two-color {
          color: #000 !important;
        }
        .gjs-three-color {
          color: rgba(0,0,0,0.2) !important;
        }
        .gjs-four-color, .gjs-four-color-h:hover {
          color: #8b3dff !important;
        }
        /* Hide default GrapesJS elements */
        .gjs-pn-panels {
          display: none !important;
        }
        .gjs-cv-canvas-container {
          background-color: #f0f2f5 !important;
        }
      `}} />
    </div>
  );
}
