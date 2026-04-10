import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, Globe, Search, Sparkles } from 'lucide-react';

export function BrandSetupWizard() {
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [brandData, setBrandData] = useState<any>(null);

  const handleGenerate = async () => {
    if (!url && !description) {
      toast.error("Please provide a URL or description");
      return;
    }

    setLoading(true);
    // Simulate n8n workflow call
    setTimeout(() => {
      setBrandData({
        name: url ? url.replace('https://', '').split('.')[0] : 'New Brand',
        primaryColor: '#3b82f6',
        secondaryColor: '#1e293b',
        font: 'Inter',
        logoUrl: 'https://picsum.photos/seed/logo/200/200'
      });
      setLoading(false);
      toast.success("Brand identity generated!");
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 md:space-y-8">
      <div className="text-center space-y-2 px-4">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Brand Identity Wizard</h2>
        <p className="text-sm md:text-base text-black/50">Extract your existing brand or let AI create a new one from scratch.</p>
      </div>

      <Card className="border-black/10 rounded-[2rem] overflow-hidden">
        <CardHeader className="bg-black/5 border-b border-black/5 p-5 md:p-6">
          <CardTitle className="text-lg">Setup Method</CardTitle>
          <CardDescription className="text-xs md:text-sm">Choose how you want to define your brand.</CardDescription>
        </CardHeader>
        <CardContent className="p-5 md:p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="url">Website URL (Extraction)</Label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
              <Input 
                id="url" 
                placeholder="https://yourbusiness.com" 
                className="pl-10 rounded-xl border-black/10 py-5"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="relative py-2 md:py-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-black/5"></span>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest">
              <span className="bg-white px-3 text-black/30 font-bold">Or</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="desc">Business Description (Generation)</Label>
            <Input 
              id="desc" 
              placeholder="A minimalist bakery specializing in sourdough..." 
              className="rounded-xl border-black/10 py-5"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter className="p-5 md:p-6 bg-black/5 border-t border-black/5">
          <Button 
            onClick={handleGenerate} 
            disabled={loading}
            className="w-full bg-black text-white hover:bg-black/90 rounded-xl py-6 h-auto"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
            {loading ? 'Analyzing...' : 'Generate Identity'}
          </Button>
        </CardFooter>
      </Card>

      {brandData && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 md:p-8 rounded-[2rem] border border-black/10 shadow-sm space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-xl font-bold">Generated Identity</h3>
            <Button variant="outline" className="rounded-full text-[10px] uppercase tracking-widest px-6 h-9 w-full sm:w-auto">Save to Profile</Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <Label className="text-[10px] uppercase tracking-widest opacity-50 font-bold">Colors</Label>
                <div className="flex gap-3 mt-3">
                  <div className="w-14 h-14 rounded-2xl shadow-inner border border-black/5" style={{ backgroundColor: brandData.primaryColor }}></div>
                  <div className="w-14 h-14 rounded-2xl shadow-inner border border-black/5" style={{ backgroundColor: brandData.secondaryColor }}></div>
                </div>
              </div>
              <div>
                <Label className="text-[10px] uppercase tracking-widest opacity-50 font-bold">Typography</Label>
                <p className="text-3xl font-medium mt-2" style={{ fontFamily: brandData.font }}>{brandData.font}</p>
              </div>
            </div>
            <div className="space-y-3">
              <Label className="text-[10px] uppercase tracking-widest opacity-50 font-bold">Logo Concept</Label>
              <div className="aspect-square bg-black/5 rounded-[2rem] flex items-center justify-center overflow-hidden border border-black/5 max-w-[200px] mx-auto sm:mx-0">
                <img src={brandData.logoUrl} alt="Logo" className="w-24 h-24 object-contain" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
