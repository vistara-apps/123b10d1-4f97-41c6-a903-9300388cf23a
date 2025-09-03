'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/Button';
import { Slider } from './ui/Slider';
import { Input } from './ui/Input';
import { Play, Pause, Square, Scissors, Save, Wand2, Volume2 } from 'lucide-react';
import { OriginalContent } from '@/app/lib/supabase';
import { generateRemixSuggestions } from '@/app/lib/openai';
import { motion, AnimatePresence } from 'framer-motion';

interface RemixEditorProps {
  content: OriginalContent;
  onSaveRemix: (remixData: any) => void;
}

export function RemixEditor({ content, onSaveRemix }: RemixEditorProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(content.duration);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(duration);
  const [volume, setVolume] = useState(1);
  const [remixTitle, setRemixTitle] = useState(`${content.title} - Remix`);
  const [aiSuggestions, setAiSuggestions] = useState('');
  const [loading, setLoading] = useState(false);
  const [segments, setSegments] = useState<Array<{id: string, start: number, end: number, title: string}>>([]);

  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mediaElement = content.contentType === 'audio' ? audioRef.current : videoRef.current;
    if (mediaElement) {
      const updateTime = () => setCurrentTime(mediaElement.currentTime);
      const updateDuration = () => setDuration(mediaElement.duration);
      
      mediaElement.addEventListener('timeupdate', updateTime);
      mediaElement.addEventListener('loadedmetadata', updateDuration);
      
      return () => {
        mediaElement.removeEventListener('timeupdate', updateTime);
        mediaElement.removeEventListener('loadedmetadata', updateDuration);
      };
    }
  }, [content.contentType]);

  const togglePlayPause = () => {
    const mediaElement = content.contentType === 'audio' ? audioRef.current : videoRef.current;
    if (mediaElement) {
      if (isPlaying) {
        mediaElement.pause();
      } else {
        mediaElement.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (time: number) => {
    const mediaElement = content.contentType === 'audio' ? audioRef.current : videoRef.current;
    if (mediaElement) {
      mediaElement.currentTime = time;
      setCurrentTime(time);
    }
  };

  const addSegment = () => {
    const newSegment = {
      id: `segment-${Date.now()}`,
      start: startTime,
      end: endTime,
      title: `Segment ${segments.length + 1}`
    };
    setSegments([...segments, newSegment]);
  };

  const removeSegment = (id: string) => {
    setSegments(segments.filter(seg => seg.id !== id));
  };

  const generateAISuggestions = async () => {
    setLoading(true);
    try {
      const suggestions = await generateRemixSuggestions(content.title, content.contentType);
      setAiSuggestions(suggestions || '');
    } catch (error) {
      console.error('Error generating AI suggestions:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveRemix = () => {
    const remixData = {
      originalContentId: content.contentId,
      title: remixTitle,
      segments,
      settings: {
        startTime,
        endTime,
        volume
      }
    };
    onSaveRemix(remixData);
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 bg-surface rounded-lg p-6 shadow-card"
    >
      {/* Media Player */}
      <div className="space-y-4">
        <div className="bg-gray-100 rounded-lg p-4 aspect-video flex items-center justify-center">
          {content.contentType === 'video' ? (
            <video
              ref={videoRef}
              src={content.contentUrl}
              className="w-full h-full object-cover rounded-md"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          ) : (
            <div className="text-center">
              <audio
                ref={audioRef}
                src={content.contentUrl}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Volume2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold">{content.title}</h3>
              <p className="text-sm text-muted">{content.artistInfo}</p>
            </div>
          )}
        </div>

        {/* Media Controls */}
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <Button variant="outline" size="sm" onClick={togglePlayPause}>
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </Button>
            <Button variant="outline" size="sm" onClick={() => {
              setIsPlaying(false);
              handleSeek(0);
            }}>
              <Square size={16} />
            </Button>
          </div>

          {/* Timeline */}
          <div className="space-y-2">
            <Slider
              min={0}
              max={duration}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Remix Controls */}
      <div className="space-y-4">
        <h3 className="font-semibold flex items-center">
          <Scissors className="w-4 h-4 mr-2" />
          Remix Controls
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Slider
              label={`Start Time: ${formatTime(startTime)}`}
              min={0}
              max={duration}
              value={startTime}
              onChange={(e) => setStartTime(Number(e.target.value))}
            />
          </div>
          <div>
            <Slider
              label={`End Time: ${formatTime(endTime)}`}
              min={0}
              max={duration}
              value={endTime}
              onChange={(e) => setEndTime(Number(e.target.value))}
            />
          </div>
        </div>

        <Slider
          label={`Volume: ${Math.round(volume * 100)}%`}
          min={0}
          max={1}
          step={0.1}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />

        <Button onClick={addSegment} className="w-full">
          <Scissors className="w-4 h-4 mr-2" />
          Add Segment ({formatTime(startTime)} - {formatTime(endTime)})
        </Button>
      </div>

      {/* Segments */}
      <AnimatePresence>
        {segments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            <h4 className="font-semibold">Segments</h4>
            <div className="space-y-2">
              {segments.map((segment) => (
                <motion.div
                  key={segment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center justify-between bg-gray-50 rounded-md p-3"
                >
                  <div>
                    <span className="font-medium">{segment.title}</span>
                    <span className="text-sm text-muted ml-2">
                      {formatTime(segment.start)} - {formatTime(segment.end)}
                    </span>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => removeSegment(segment.id)}
                  >
                    Remove
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Suggestions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold flex items-center">
            <Wand2 className="w-4 h-4 mr-2" />
            AI Remix Suggestions
          </h4>
          <Button
            variant="outline"
            size="sm"
            onClick={generateAISuggestions}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Get Suggestions'}
          </Button>
        </div>

        {aiSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 rounded-md p-4"
          >
            <p className="text-sm whitespace-pre-line">{aiSuggestions}</p>
          </motion.div>
        )}
      </div>

      {/* Save Remix */}
      <div className="space-y-4 pt-4 border-t">
        <Input
          placeholder="Remix title..."
          value={remixTitle}
          onChange={(e) => setRemixTitle(e.target.value)}
        />
        <Button onClick={saveRemix} className="w-full" size="lg">
          <Save className="w-4 h-4 mr-2" />
          Save Remix
        </Button>
      </div>
    </motion.div>
  );
}
