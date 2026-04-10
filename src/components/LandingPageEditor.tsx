import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, Save, Rocket, Code, Layout } from 'lucide-react';
import { toast } from 'sonner';

export function LandingPageEditor() {
  const [publishing, setPublishing] = useState(false);

  const handlePublish = () => {
    setPublishing(true);
    setTimeout(() => {
      setPublishing(false);
      toast.success("Landing page published to: https://outbuild.studios/lp/user_123");
    }, 2000);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Landing Page Builder</h2>
          <p className="text-sm md:text-base text-black/50">Edit your campaign landing page using the drag-and-drop editor.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1 sm:flex-none rounded-xl h-11">
            <Save className="w-4 h-4 mr-2" /> Save
          </Button>
          <Button onClick={handlePublish} disabled={publishing} className="flex-1 sm:flex-none bg-black text-white hover:bg-black/90 rounded-xl h-11">
            {publishing ? <Rocket className="w-4 h-4 animate-spin mr-2" /> : <Rocket className="w-4 h-4 mr-2" />}
            Publish
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        <div className="lg:col-span-3">
          <Card className="border-black/10 rounded-[2rem] overflow-hidden h-[500px] md:h-[600px] flex flex-col shadow-sm">
            <div className="bg-black/5 border-b border-black/5 p-3 md:p-4 flex items-center justify-between">
              <div className="hidden sm:flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="bg-white px-3 md:px-4 py-1 rounded-lg border border-black/5 text-[9px] md:text-[10px] font-mono text-black/40 truncate max-w-[200px] md:max-w-none">
                https://outbuild.studios/lp/user_123
              </div>
              <div className="flex gap-2">
                <Layout className="w-4 h-4 text-black/30" />
                <Code className="w-4 h-4 text-black/30" />
              </div>
            </div>
            <CardContent className="flex-1 p-0 bg-white relative overflow-hidden flex items-center justify-center group">
              {/* Placeholder for Unlayer SDK */}
              <div className="text-center space-y-4 max-w-md px-6">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-black/5 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Globe className="w-7 h-7 md:w-8 md:h-8 text-black/20" />
                </div>
                <h3 className="text-lg md:text-xl font-bold">Unlayer Editor Placeholder</h3>
                <p className="text-xs md:text-sm text-black/50">
                  In a production environment, the Unlayer SDK would be initialized here with your brand data.
                </p>
                <div className="p-3 md:p-4 bg-yellow-50 border border-yellow-100 rounded-xl text-[10px] md:text-xs text-yellow-800 text-left">
                  <strong>Note:</strong> Unlayer requires an API Key and specific domain allowlisting. For this demo, we're showing the UI integration.
                </div>
              </div>
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border-2 border-dashed border-black/20 m-4 rounded-2xl"></div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-black/10 rounded-[2rem] shadow-sm">
            <CardHeader className="p-5 border-b border-black/5">
              <CardTitle className="text-sm font-bold uppercase tracking-widest opacity-40">Page Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Page Title</label>
                <input type="text" className="w-full bg-black/5 border-none rounded-xl p-3 text-sm focus:ring-2 ring-black/5 outline-none" defaultValue="Summer Sale 2024" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Slug</label>
                <div className="flex items-center gap-1 bg-black/5 rounded-xl px-3">
                  <span className="text-[10px] opacity-30 font-bold">/lp/</span>
                  <input type="text" className="flex-1 bg-transparent border-none p-3 text-sm outline-none" defaultValue="summer-sale" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-black/10 rounded-[2rem] bg-black text-white shadow-xl">
            <CardHeader className="p-5 border-b border-white/10">
              <CardTitle className="text-sm font-bold uppercase tracking-widest opacity-40">Analytics</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-5">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold">Views</p>
                  <p className="text-3xl font-bold">1,284</p>
                </div>
                <div className="text-green-400 text-xs font-bold bg-green-400/10 px-2 py-1 rounded-lg">+12%</div>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold">Conversions</p>
                  <p className="text-3xl font-bold">42</p>
                </div>
                <div className="text-green-400 text-xs font-bold bg-green-400/10 px-2 py-1 rounded-lg">+5%</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
