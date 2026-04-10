import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Share2, Trash2, ExternalLink, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const ASSETS = [
  { id: 1, name: 'Summer Sale Flyer', type: 'PDF', date: '2024-03-20', thumbnail: 'https://picsum.photos/seed/asset1/300/400' },
  { id: 2, name: 'Business Card - John', type: 'PDF', date: '2024-03-19', thumbnail: 'https://picsum.photos/seed/asset2/300/200' },
  { id: 3, name: 'Promo Video v1', type: 'MP4', date: '2024-03-18', thumbnail: 'https://picsum.photos/seed/asset3/300/300' },
  { id: 4, name: 'Landing Page HTML', type: 'HTML', date: '2024-03-15', thumbnail: 'https://picsum.photos/seed/asset4/300/300' },
];

export function AssetLibrary() {
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Asset Library</h2>
          <p className="text-black/50">Manage and download your generated marketing materials.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/30" />
          <Input 
            placeholder="Search assets..." 
            className="pl-10 rounded-xl border-black/10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {ASSETS.map((asset) => (
          <Card key={asset.id} className="group border-black/10 rounded-2xl overflow-hidden transition-all hover:shadow-md bg-white">
            <div className="aspect-square bg-black/5 relative overflow-hidden">
              <img src={asset.thumbnail} alt={asset.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button size="icon" variant="secondary" className="rounded-full w-10 h-10"><Download className="w-4 h-4" /></Button>
                <Button size="icon" variant="secondary" className="rounded-full w-10 h-10"><Share2 className="w-4 h-4" /></Button>
              </div>
              {/* Mobile Actions Overlay (visible on touch) */}
              <div className="absolute bottom-2 right-2 flex sm:hidden gap-1">
                <Button size="icon" variant="secondary" className="rounded-lg w-8 h-8 shadow-sm opacity-90"><Download className="w-3.5 h-3.5" /></Button>
              </div>
              <div className="absolute top-2 left-2">
                <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-black/5">{asset.type}</span>
              </div>
            </div>
            <CardHeader className="p-4 space-y-1">
              <CardTitle className="text-sm font-semibold truncate">{asset.name}</CardTitle>
              <p className="text-[10px] text-black/40 font-medium uppercase tracking-wider">{asset.date}</p>
            </CardHeader>
            <CardFooter className="p-4 pt-0 flex justify-between">
              <Button variant="ghost" size="sm" className="h-9 text-xs px-3 hover:bg-black/5 rounded-lg">
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" /> Preview
              </Button>
              <Button variant="ghost" size="sm" className="h-9 text-xs px-3 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg">
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
