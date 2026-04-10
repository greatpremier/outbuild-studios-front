import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Loader2, FileText, Download, Share2, QrCode, Sparkles, Edit3 } from 'lucide-react';

const TEMPLATES = [
  { id: 'flyer-1', name: 'Corporate Flyer', type: 'Print', slug: 'flyer-corporate-1', image: 'https://picsum.photos/seed/flyer1/400/600' },
  { id: 'card-1', name: 'Modern Business Card', type: 'Print', slug: 'business-card-modern', image: 'https://picsum.photos/seed/card1/400/250' },
  { id: 'social-1', name: 'Instagram Post', type: 'Digital', slug: 'social-insta-1', image: 'https://picsum.photos/seed/social1/400/400' },
  { id: 'banner-1', name: 'Web Banner', type: 'Digital', slug: 'banner-web-1', image: 'https://picsum.photos/seed/banner1/800/200' },
];

export function TemplateSelector() {
  const [loading, setLoading] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [prompt, setPrompt] = useState('');

  const handleGenerate = async () => {
    if (!selectedTemplate) {
      toast.error("Please select a template");
      return;
    }
    setLoading(true);

    try {
      // 1. Generate QR Code via our Express API
      const qrResponse = await fetch('/api/qr/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: `https://outbuild.studios/lp/user_123` })
      });
      const qrData = await qrResponse.json();

      // 2. Trigger n8n Workflow (Simulated)
      const n8nResponse = await fetch('/api/n8n/trigger-print', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId: selectedTemplate.slug,
          prompt: prompt,
          qrDataUrl: qrData.dataUrl
        })
      });

      setTimeout(() => {
        setLoading(false);
        toast.success("Asset generated and saved to library!");
      }, 3000);
    } catch (error) {
      setLoading(false);
      toast.error("Failed to generate asset");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Asset Templates</h2>
          <p className="text-black/50">Select a template and let AI handle the content and design.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {TEMPLATES.map((template) => (
          <Card 
            key={template.id} 
            className={`group cursor-pointer border-black/10 rounded-2xl overflow-hidden transition-all hover:shadow-lg ${selectedTemplate?.id === template.id ? 'ring-2 ring-black' : ''}`}
            onClick={() => setSelectedTemplate(template)}
          >
            <div className="aspect-[4/5] bg-black/5 relative overflow-hidden">
              <img src={template.image} alt={template.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" referrerPolicy="no-referrer" />
              <div className="absolute top-2 right-2">
                <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-black/5">{template.type}</span>
              </div>
            </div>
            <CardHeader className="p-3 md:p-4">
              <CardTitle className="text-sm font-semibold">{template.name}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      {selectedTemplate && (
        <Card className="border-black/10 rounded-[2rem] overflow-hidden shadow-sm">
          <CardHeader className="bg-black/5 border-b border-black/5 p-5 md:p-6">
            <CardTitle className="text-lg">Customize: {selectedTemplate.name}</CardTitle>
          </CardHeader>
          <CardContent className="p-5 md:p-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="prompt">Campaign Focus / Content Prompt</Label>
              <Input 
                id="prompt" 
                placeholder="Summer sale for luxury watches..." 
                className="rounded-xl border-black/10 py-5"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <QrCode className="w-5 h-5 text-blue-600 shrink-0" />
              <p className="text-xs text-blue-700 font-medium leading-relaxed">A dynamic QR code linking to your landing page will be automatically included.</p>
            </div>
          </CardContent>
          <CardFooter className="p-5 md:p-6 bg-black/5 border-t border-black/5 flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={handleGenerate} 
              disabled={loading}
              className="w-full sm:flex-1 bg-black text-white hover:bg-black/90 rounded-xl py-6 h-auto"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
              {loading ? 'Generating...' : 'Generate Asset'}
            </Button>
            <Button 
              variant="outline"
              className="w-full sm:w-auto rounded-xl py-6 px-6 border-black/10 hover:bg-black/5 h-auto"
              onClick={() => toast.info("Opening Visual Builder...")}
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Edit Template
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
