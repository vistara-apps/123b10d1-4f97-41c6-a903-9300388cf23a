'use client';

import { cn } from '@/app/lib/utils';
import { Play, Music, Video, Clock, User } from 'lucide-react';
import { OriginalContent } from '@/app/lib/supabase';

interface MediaCardProps {
  content: OriginalContent;
  variant?: 'audio' | 'video';
  className?: string;
  onSelect?: (content: OriginalContent) => void;
  isSelected?: boolean;
}

export function MediaCard({ 
  content, 
  variant = content.contentType, 
  className, 
  onSelect,
  isSelected = false 
}: MediaCardProps) {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={cn(
        'group relative bg-surface rounded-lg border border-gray-200 p-4 shadow-card transition-all duration-200 hover:shadow-lg cursor-pointer',
        isSelected && 'ring-2 ring-primary border-primary',
        className
      )}
      onClick={() => onSelect?.(content)}
    >
      {/* Media Preview */}
      <div className="relative aspect-video bg-gray-100 rounded-md mb-3 flex items-center justify-center overflow-hidden">
        {content.thumbnailUrl ? (
          <img
            src={content.thumbnailUrl}
            alt={content.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-400">
            {variant === 'video' ? (
              <Video size={32} />
            ) : (
              <Music size={32} />
            )}
          </div>
        )}
        
        {/* Play button overlay */}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-white/90 rounded-full p-2">
            <Play size={16} className="text-gray-800" />
          </div>
        </div>
      </div>

      {/* Content Info */}
      <div className="space-y-2">
        <h3 className="font-semibold text-sm line-clamp-2">{content.title}</h3>
        
        <div className="flex items-center text-xs text-muted space-x-3">
          <div className="flex items-center space-x-1">
            <User size={12} />
            <span>{content.artistInfo}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock size={12} />
            <span>{formatDuration(content.duration)}</span>
          </div>
        </div>

        {/* Content type badge */}
        <div className="flex items-center justify-between">
          <span
            className={cn(
              'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
              variant === 'video' 
                ? 'bg-blue-100 text-blue-800' 
                : 'bg-green-100 text-green-800'
            )}
          >
            {variant === 'video' ? <Video size={10} className="mr-1" /> : <Music size={10} className="mr-1" />}
            {variant.charAt(0).toUpperCase() + variant.slice(1)}
          </span>
        </div>
      </div>
    </div>
  );
}
