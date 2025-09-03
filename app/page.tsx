'use client';

import { useState, useEffect } from 'react';
import { Identity } from '@coinbase/onchainkit/identity';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Wallet } from '@coinbase/onchainkit/wallet';
import { useAccount } from 'wagmi';
import { ContentLibrary } from './components/ContentLibrary';
import { RemixEditor } from './components/RemixEditor';
import { RoyaltyDashboard } from './components/RoyaltyDashboard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './components/ui/Tabs';
import { Button } from './components/ui/Button';
import { OriginalContent, Remix, supabase } from './lib/supabase';
import { uploadToPinata } from './lib/pinata';
import { Music, Video, DollarSign, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';

export default function RemixRoyaltyApp() {
  const { address, isConnected } = useAccount();
  const [selectedContent, setSelectedContent] = useState<OriginalContent | null>(null);
  const [activeTab, setActiveTab] = useState('library');
  const [remixes, setRemixes] = useState<Remix[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (isConnected && address) {
      initializeUser();
    }
  }, [isConnected, address]);

  const initializeUser = async () => {
    try {
      // Check if user exists in database
      const { data: existingUser } = await supabase
        .from('users')
        .select('*')
        .eq('walletAddress', address)
        .single();

      if (!existingUser) {
        // Create new user
        const newUser = {
          userId: `user_${Date.now()}`, // In production, use Farcaster ID
          walletAddress: address,
          createdAt: new Date().toISOString()
        };
        
        await supabase.from('users').insert(newUser);
        setUser(newUser);
      } else {
        setUser(existingUser);
      }

      // Load user's remixes
      loadUserRemixes();
    } catch (error) {
      console.error('Error initializing user:', error);
    }
  };

  const loadUserRemixes = async () => {
    try {
      const { data } = await supabase
        .from('remixes')
        .select('*')
        .eq('userId', user?.userId);
      
      setRemixes(data || []);
    } catch (error) {
      console.error('Error loading remixes:', error);
    }
  };

  const handleSelectContent = (content: OriginalContent) => {
    setSelectedContent(content);
    setActiveTab('editor');
  };

  const handleSaveRemix = async (remixData: any) => {
    try {
      if (!user) return;

      // Create remix blob (simplified - in production, process actual audio/video)
      const remixBlob = new Blob([JSON.stringify(remixData)], { type: 'application/json' });
      
      // Upload to IPFS via Pinata
      const ipfsUrl = await uploadToPinata(new File([remixBlob], 'remix.json'));
      
      // Save remix to database
      const newRemix: Remix = {
        remixId: `remix_${Date.now()}`,
        userId: user.userId,
        originalContentIds: [remixData.originalContentId],
        remixedContentUrl: ipfsUrl,
        creationTimestamp: new Date().toISOString(),
        earnings: 0
      };

      await supabase.from('remixes').insert(newRemix);
      setRemixes([...remixes, newRemix]);
      
      // Show success message
      toast.success('Remix saved successfully!');
      
      // Switch to dashboard to show new remix
      setActiveTab('dashboard');
      
    } catch (error) {
      console.error('Error saving remix:', error);
      toast.error('Failed to save remix. Please try again.');
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6 max-w-md mx-auto"
        >
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-gradient">Remix & Royalty</h1>
            <p className="text-muted text-lg">
              Easily remix audio & video, with automated royalties built-in.
            </p>
          </div>

          <div className="glass-effect rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold text-white">Get Started</h2>
            <p className="text-gray-300 text-sm">
              Connect your wallet to start remixing and earning royalties
            </p>
            <ConnectWallet />
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 gap-4 text-left">
            <div className="glass-effect rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <Music className="w-5 h-5 text-accent" />
                <span className="text-white font-medium">AI-Powered Editing</span>
              </div>
              <p className="text-gray-300 text-sm mt-1">
                Smart tools for audio & video remixing
              </p>
            </div>
            <div className="glass-effect rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <DollarSign className="w-5 h-5 text-accent" />
                <span className="text-white font-medium">Automated Royalties</span>
              </div>
              <p className="text-gray-300 text-sm mt-1">
                Fair compensation via smart contracts
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gradient">Remix & Royalty</h1>
            <p className="text-gray-300">Create, remix, and earn with AI-powered tools</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Wallet>
              <Identity address={address}>
                {address ? address.substring(0, 6) + '...' + address.substring(address.length - 4) : ''}
              </Identity>
            </Wallet>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
            <TabsList className="glass-effect border-0">
              <TabsTrigger value="library" className="text-white">
                <Music className="w-4 h-4 mr-2" />
                Library
              </TabsTrigger>
              <TabsTrigger value="editor" className="text-white" disabled={!selectedContent}>
                <Video className="w-4 h-4 mr-2" />
                Editor
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="text-white">
                <DollarSign className="w-4 h-4 mr-2" />
                Dashboard
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <AnimatePresence mode="wait">
                <TabsContent value="library" className="mt-0">
                  <motion.div
                    key="library"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="glass-effect rounded-xl p-6"
                  >
                    <div className="mb-6">
                      <h2 className="text-xl font-semibold text-white mb-2">Content Library</h2>
                      <p className="text-gray-300">
                        Choose from royalty-cleared audio and video content to remix
                      </p>
                    </div>
                    <ContentLibrary
                      onSelectContent={handleSelectContent}
                      selectedContent={selectedContent}
                    />
                  </motion.div>
                </TabsContent>

                <TabsContent value="editor" className="mt-0">
                  {selectedContent ? (
                    <motion.div
                      key="editor"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="glass-effect rounded-xl p-6"
                    >
                      <div className="mb-6">
                        <h2 className="text-xl font-semibold text-white mb-2">Remix Editor</h2>
                        <p className="text-gray-300">
                          Edit and customize your selected content with AI-powered tools
                        </p>
                      </div>
                      <RemixEditor
                        content={selectedContent}
                        onSaveRemix={handleSaveRemix}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="glass-effect rounded-xl p-12 text-center"
                    >
                      <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-white mb-2">
                        No Content Selected
                      </h3>
                      <p className="text-gray-300 mb-4">
                        Select content from the library to start remixing
                      </p>
                      <Button onClick={() => setActiveTab('library')}>
                        Browse Library
                      </Button>
                    </motion.div>
                  )}
                </TabsContent>

                <TabsContent value="dashboard" className="mt-0">
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="glass-effect rounded-xl p-6"
                  >
                    <div className="mb-6">
                      <h2 className="text-xl font-semibold text-white mb-2">Royalty Dashboard</h2>
                      <p className="text-gray-300">
                        Track your earnings and remix performance
                      </p>
                    </div>
                    <RoyaltyDashboard />
                  </motion.div>
                </TabsContent>
              </AnimatePresence>
            </div>
          </Tabs>
        </motion.div>
      </div>
      
      {/* Toast notifications */}
      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  );
}
