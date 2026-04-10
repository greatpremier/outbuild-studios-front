import React, { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { BrandSetupWizard } from './components/BrandSetupWizard';
import { TemplateSelector } from './components/TemplateSelector';
import { AssetLibrary } from './components/AssetLibrary';
import { LandingPageEditor } from './components/LandingPageEditor';
import { GrapesJSEditor } from './components/GrapesJSEditor';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, Palette, FileText, Library, Globe, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-[#f5f5f4] text-[#0a0a0a] font-sans">
      <header className="border-b border-black/10 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <Palette className="text-white w-5 h-5" />
            </div>
            <h1 className="font-semibold text-lg tracking-tight">OutBuild Studios</h1>
          </div>
          <nav className="flex items-center gap-4">
            <div className="text-xs font-medium uppercase tracking-widest opacity-50">Beta v1.0</div>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6 md:space-y-8">
          <div className="flex items-center justify-between overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            <TabsList className="bg-white border border-black/10 p-1 rounded-xl h-auto flex-nowrap whitespace-nowrap">
              <TabsTrigger value="dashboard" className="rounded-lg px-3 py-2 md:px-4 data-[state=active]:bg-black data-[state=active]:text-white text-sm">
                <LayoutDashboard className="w-4 h-4 mr-2 hidden sm:inline" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="brand" className="rounded-lg px-3 py-2 md:px-4 data-[state=active]:bg-black data-[state=active]:text-white text-sm">
                <Palette className="w-4 h-4 mr-2 hidden sm:inline" />
                Brand
              </TabsTrigger>
              <TabsTrigger value="templates" className="rounded-lg px-3 py-2 md:px-4 data-[state=active]:bg-black data-[state=active]:text-white text-sm">
                <FileText className="w-4 h-4 mr-2 hidden sm:inline" />
                Templates
              </TabsTrigger>
              <TabsTrigger value="landing" className="rounded-lg px-3 py-2 md:px-4 data-[state=active]:bg-black data-[state=active]:text-white text-sm">
                <Globe className="w-4 h-4 mr-2 hidden sm:inline" />
                Pages
              </TabsTrigger>
              <TabsTrigger value="editor" className="rounded-lg px-3 py-2 md:px-4 data-[state=active]:bg-black data-[state=active]:text-white text-sm">
                <Edit3 className="w-4 h-4 mr-2 hidden sm:inline" />
                Builder
              </TabsTrigger>
              <TabsTrigger value="library" className="rounded-lg px-3 py-2 md:px-4 data-[state=active]:bg-black data-[state=active]:text-white text-sm">
                <Library className="w-4 h-4 mr-2 hidden sm:inline" />
                Library
              </TabsTrigger>
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="dashboard" className="m-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 space-y-6">
                    <div className="bg-black text-white p-6 md:p-8 rounded-[2rem] relative overflow-hidden">
                      <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4 leading-tight">Create your next<br />marketing campaign.</h2>
                        <p className="text-white/70 mb-6 max-w-md text-sm md:text-base">Use AI to generate brand identities, print materials, and landing pages in seconds.</p>
                        <button 
                          onClick={() => setActiveTab('brand')}
                          className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-colors text-sm w-full sm:w-auto"
                        >
                          Start Brand Wizard
                        </button>
                      </div>
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white p-6 rounded-2xl border border-black/5">
                        <h3 className="font-semibold mb-2">Recent Assets</h3>
                        <p className="text-sm text-black/50 mb-4">You have 12 assets in your library.</p>
                        <button onClick={() => setActiveTab('library')} className="text-sm font-medium underline">View all</button>
                      </div>
                      <div className="bg-white p-6 rounded-2xl border border-black/5">
                        <h3 className="font-semibold mb-2">Active Brand</h3>
                        <p className="text-sm text-black/50 mb-4">Modern Tech Corp (Blue/White)</p>
                        <button onClick={() => setActiveTab('brand')} className="text-sm font-medium underline">Edit brand</button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-black/5">
                      <h3 className="font-semibold mb-4">Quick Actions</h3>
                      <div className="space-y-2">
                        <button onClick={() => setActiveTab('templates')} className="w-full text-left p-3 rounded-xl hover:bg-black/5 transition-colors flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium">Generate Flyer</span>
                        </button>
                        <button onClick={() => setActiveTab('landing')} className="w-full text-left p-3 rounded-xl hover:bg-black/5 transition-colors flex items-center gap-3">
                          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                            <Globe className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium">New Landing Page</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="brand" className="m-0">
                <BrandSetupWizard />
              </TabsContent>

              <TabsContent value="templates" className="m-0">
                <TemplateSelector />
              </TabsContent>

              <TabsContent value="landing" className="m-0">
                <LandingPageEditor />
              </TabsContent>

              <TabsContent value="editor" className="m-0">
                <GrapesJSEditor />
              </TabsContent>

              <TabsContent value="library" className="m-0">
                <AssetLibrary />
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </main>
      <Toaster />
    </div>
  );
}
