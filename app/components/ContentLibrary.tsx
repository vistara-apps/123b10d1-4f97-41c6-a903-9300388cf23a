'use client';

import { useState, useEffect } from 'react';
import { MediaCard } from './ui/MediaCard';
import { Input } from './ui/Input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/Tabs';
import { Search, Filter } from 'lucide-react';
import { OriginalContent, supabase } from '@/app/lib/supabase';

interface ContentLibraryProps {
  onSelectContent: (content: OriginalContent) => void;
  selectedContent: OriginalContent | null;
}

export function ContentLibrary({ onSelectContent, selectedContent }: ContentLibraryProps) {
  const [content, setContent] = useState<OriginalContent[]>([]);
  const [filteredContent, setFilteredContent] = useState<OriginalContent[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  useEffect(() => {
    filterContent();
  }, [content, searchQuery, activeTab]);

  const loadContent = async () => {
    try {
      setLoading(true);
      // Load sample content - in production this would come from Supabase
      const sampleContent: OriginalContent[] = [
        {
          contentId: '1',
          title: 'Ethereal Synthwave',
          artistInfo: 'Digital Dreams',
          licensingUrl: 'https://example.com/license/1',
          rightsHolderWallet: '0x1234...5678',
          contentUrl: 'https://example.com/audio/1.mp3',
          contentType: 'audio',
          duration: 180,
          thumbnailUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop'
        },
        {
          contentId: '2',
          title: 'Urban Beats Collection',
          artistInfo: 'Street Sound',
          licensingUrl: 'https://example.com/license/2',
          rightsHolderWallet: '0xabcd...efgh',
          contentUrl: 'https://example.com/audio/2.mp3',
          contentType: 'audio',
          duration: 240,
          thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=200&fit=crop'
        },
        {
          contentId: '3',
          title: 'Nature Documentary Clip',
          artistInfo: 'Wildlife Studios',
          licensingUrl: 'https://example.com/license/3',
          rightsHolderWallet: '0x9876...5432',
          contentUrl: 'https://example.com/video/1.mp4',
          contentType: 'video',
          duration: 300,
          thumbnailUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop'
        },
        {
          contentId: '4',
          title: 'Cinematic Orchestral Theme',
          artistInfo: 'Epic Composers',
          licensingUrl: 'https://example.com/license/4',
          rightsHolderWallet: '0xfefe...dcdc',
          contentUrl: 'https://example.com/audio/3.mp3',
          contentType: 'audio',
          duration: 195,
          thumbnailUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop'
        },
        {
          contentId: '5',
          title: 'Abstract Motion Graphics',
          artistInfo: 'Visual Flow',
          licensingUrl: 'https://example.com/license/5',
          rightsHolderWallet: '0x1111...2222',
          contentUrl: 'https://example.com/video/2.mp4',
          contentType: 'video',
          duration: 150,
          thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop'
        }
      ];
      
      setContent(sampleContent);
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterContent = () => {
    let filtered = content;

    // Filter by content type
    if (activeTab !== 'all') {
      filtered = filtered.filter(item => item.contentType === activeTab);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.artistInfo.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredContent(filtered);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-200 rounded-lg h-48"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
          <Input
            placeholder="Search content by title or artist..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Tabs defaultValue="all" onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All Content</TabsTrigger>
            <TabsTrigger value="audio">Audio</TabsTrigger>
            <TabsTrigger value="video">Video</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredContent.map((item) => (
          <MediaCard
            key={item.contentId}
            content={item}
            onSelect={onSelectContent}
            isSelected={selectedContent?.contentId === item.contentId}
          />
        ))}
      </div>

      {filteredContent.length === 0 && (
        <div className="text-center py-12">
          <Filter className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No content found</h3>
          <p className="text-muted">
            Try adjusting your search terms or filters.
          </p>
        </div>
      )}
    </div>
  );
}
