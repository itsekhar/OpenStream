'use client';

import ChannelCard from '@/components/ChannelCard';
import { Category, Channel } from '@/types';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { Play, Heart, Flame, Sparkles } from 'lucide-react';

const CATEGORIES: Category[] = ['Trending', 'All', 'News', 'Sports', 'Entertainment', 'Movies', 'Kids', 'Music', 'Documentary'];
const LANGUAGES = ['All', 'English', 'Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Bengali', 'Odia', 'Punjabi', 'Marathi', 'Gujarati', 'Urdu'];

const TRENDING_KEYWORDS = [
  'NASA', 'Red Bull', 'Al Jazeera', 'DW', 'NHK', 'ABC News', 'Bloomberg',
  'France 24', 'CNA', 'Sky News', 'NDTV', 'India Today', 'Republic',
  'Fashion TV', 'TRT World', 'Eurosport', 'DD News', 'DD Sports'
];

export default function Home() {
  const { channels, fetchChannels, isLoading, error, recentChannels, favorites, toggleFavorite } = useStore();
  const [activeCategory, setActiveCategory] = useState<Category>('Trending');
  const [activeLanguage, setActiveLanguage] = useState<string>('All');
  const router = useRouter();

  useEffect(() => {
    if (channels.length === 0 && !isLoading) {
      fetchChannels();
    }
  }, [fetchChannels, channels.length, isLoading]);

  // Hero Carousel Logic
  const heroChannels = useMemo(() => {
    if (channels.length === 0) return [];

    const priorityMatches = channels.filter(c =>
      TRENDING_KEYWORDS.some(k => c.name.toLowerCase().includes(k.toLowerCase()))
    );

    const trendingMatches = channels.filter(c => c.category === 'Trending' && !priorityMatches.includes(c));

    const otherMatches = channels.filter(c =>
      (c.category === 'News' || c.category === 'Sports') &&
      !priorityMatches.includes(c) && !trendingMatches.includes(c)
    );

    const pool = [...priorityMatches, ...trendingMatches, ...otherMatches];
    const shuffled = pool.sort(() => 0.5 - Math.random());

    return shuffled.slice(0, 5);
  }, [channels]);

  const [heroIndex, setHeroIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    if (heroChannels.length <= 1) return;
    const interval = setInterval(() => {
      setHeroIndex(prev => (prev + 1) % heroChannels.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [heroChannels.length]);

  const handleWatchFeatured = (channelId: string) => {
    router.push(`/watch/${channelId}`);
  };

  const filteredChannels = channels.filter(channel => {
    if (activeLanguage !== 'All' && channel.language !== activeLanguage) {
      return false;
    }
    if (activeCategory === 'Trending') {
      return TRENDING_KEYWORDS.some(keyword =>
        channel.name.toLowerCase().includes(keyword.toLowerCase())
      );
    }
    return activeCategory === 'All' || channel.category === activeCategory;
  });

  // dynamic categories for rows
  const trendingChannels = useMemo(() => {
    return channels.filter(channel =>
      TRENDING_KEYWORDS.some(keyword =>
        channel.name.toLowerCase().includes(keyword.toLowerCase())
      )
    );
  }, [channels]);

  const recentChannelObjects = useMemo(() => {
    return recentChannels
      .map(id => channels.find(c => c.id === id))
      .filter((c): c is Channel => !!c);
  }, [recentChannels, channels]);

  const categoryChannelsMap = useMemo(() => {
    const map: Record<string, Channel[]> = {};
    channels.forEach(channel => {
      if (!map[channel.category]) {
        map[channel.category] = [];
      }
      map[channel.category].push(channel);
    });
    return map;
  }, [channels]);

  // Check if we are in OTT Browsing rows mode (defaults)
  const isDefaultBrowsing = activeCategory === 'Trending' && activeLanguage === 'All';

  return (
    <div className="max-w-[2400px] mx-auto space-y-12">
      {/* Cinematic Hero Section */}
      <section className="relative h-[480px] md:h-[580px] rounded-2xl overflow-hidden hidden md:block group shadow-2xl shadow-black/50">
        <div className="absolute inset-0 bg-gradient-to-t from-[#060709] via-[#060709]/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060709]/80 via-transparent to-transparent z-10" />

        {heroChannels.length > 0 && (() => {
          const featuredChannel = heroChannels[heroIndex];
          const isFeaturedFav = favorites.includes(featuredChannel.id);
          return (
            <div className="relative h-full w-full transition-all duration-500 ease-in-out">
              {/* Background Image */}
              <Image
                key={featuredChannel.id}
                src={featuredChannel.programs?.[0]?.thumbnail || featuredChannel.logo || "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop"}
                alt={`Featured: ${featuredChannel.name}`}
                fill
                className="object-cover transform group-hover:scale-105 transition-transform duration-1000 opacity-60 animate-in fade-in zoom-in-105 duration-1000"
                priority
                unoptimized
              />

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 p-12 z-20 space-y-4 max-w-3xl animate-in slide-in-from-bottom-5 fade-in duration-700">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-accent text-white text-[11px] font-bold rounded-full uppercase tracking-wider shadow-lg shadow-accent/40 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-current" />
                    {featuredChannel.category}
                  </span>
                  <span className="px-2 py-0.5 border border-red-500 text-red-500 text-[10px] font-bold rounded uppercase tracking-wider bg-red-950/20">
                    LIVE
                  </span>
                </div>

                <h1 className="text-5xl md:text-6xl font-black text-white leading-tight drop-shadow-xl tracking-tight">
                  {featuredChannel.name.replace(/\s*\(.*?\)\s*/g, '').trim()}
                </h1>

                <p className="text-lg text-gray-200 line-clamp-2 drop-shadow-md max-w-2xl leading-relaxed">
                  {featuredChannel.programs?.[0]?.description || "Experience high-definition live broadcasting from around the globe. Watch breakages, events, and trending shows live."}
                </p>

                <div className="flex items-center gap-4 pt-4">
                  <button
                    onClick={() => handleWatchFeatured(featuredChannel.id)}
                    className="px-8 py-3.5 bg-accent hover:bg-accent/90 text-white font-bold rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-accent/20 active:scale-95 cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-white text-white" />
                    Watch Live
                  </button>

                  <button
                    onClick={() => toggleFavorite(featuredChannel.id)}
                    className={cn(
                      "px-8 py-3.5 font-bold rounded-xl transition-all flex items-center gap-2 border cursor-pointer active:scale-95",
                      isFeaturedFav
                        ? "bg-white text-black border-white hover:bg-white/90"
                        : "bg-[#11131c]/60 border-white/10 text-white hover:bg-white/10"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", isFeaturedFav && "fill-current")} />
                    {isFeaturedFav ? "In Favorites" : "Add to Favorites"}
                  </button>
                </div>
              </div>

              {/* Carousel Indicators */}
              <div className="absolute bottom-12 right-12 z-30 flex gap-2">
                {heroChannels.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setHeroIndex(idx)}
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all duration-300 shadow-sm cursor-pointer",
                      idx === heroIndex
                        ? "bg-accent w-8"
                        : "bg-white/30 hover:bg-white/50"
                    )}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          );
        })()}
      </section>

      {/* Navigation Filter Controls (Sticky) */}
      <div className="sticky top-[64px] z-30 bg-background/95 backdrop-blur-md py-4 -mx-4 md:-mx-8 px-4 md:px-8 border-b border-white/5 space-y-4">
        {/* Language Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <span className="text-xs font-bold text-muted uppercase tracking-wider mr-2 flex items-center gap-1 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-accent" /> Language:
          </span>
          {LANGUAGES.map((lang) => (
            <button
              key={lang}
              onClick={() => setActiveLanguage(lang)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap border cursor-pointer",
                activeLanguage === lang
                  ? "bg-accent text-white border-accent shadow-md shadow-accent/20"
                  : "bg-[#11131c]/50 text-muted border-white/10 hover:border-white/20 hover:text-white"
              )}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap border cursor-pointer",
                activeCategory === category
                  ? "bg-white text-black border-white"
                  : "bg-[#11131c]/50 text-muted border-white/10 hover:border-white/20 hover:text-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Loading & Error States */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-6 pt-4">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="aspect-video bg-[#11131c] rounded-xl animate-pulse border border-white/5" />
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-[#11131c] rounded-2xl border border-white/5">
          <p className="text-lg text-error">Error loading channels: {error}</p>
          <button onClick={() => fetchChannels()} className="mt-4 px-6 py-2 bg-accent text-white font-bold rounded-lg hover:bg-accent/90 transition-all cursor-pointer">
            Retry Connection
          </button>
        </div>
      ) : (
        <>
          {/* 1. OTT Rows Layout Mode (Transparent rows) */}
          {isDefaultBrowsing ? (
            <div className="space-y-12 pb-16">
              {/* Row: Continue Watching */}
              {recentChannelObjects.length > 0 && (
                <ContentRow title="Continue Watching" channelsList={recentChannelObjects} />
              )}

              {/* Row: Trending Now */}
              <ContentRow title="Trending Now" channelsList={trendingChannels} />

              {/* Row: Live Channels */}
              <ContentRow title="Live Broadcasting" channelsList={channels.slice(0, 20)} />

              {/* Rows: Categories */}
              {Object.entries(categoryChannelsMap).map(([category, list]) => (
                <ContentRow key={category} title={`${category} Featured`} channelsList={list} />
              ))}
            </div>
          ) : (
            // 2. Focused Filter Grid Mode
            <div className="space-y-6 pb-16">
              <div className="flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-black text-white tracking-tight border-l-2 border-accent pl-2">
                  {activeCategory === 'All' ? 'All Streams' : `${activeCategory} Streams`}
                  {activeLanguage !== 'All' && <span className="text-muted ml-2 text-lg font-normal">({activeLanguage})</span>}
                </h2>
                <span className="text-sm text-muted">
                  {filteredChannels.length} Channels Live
                </span>
              </div>

              {filteredChannels.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-6">
                  {filteredChannels.map((channel) => (
                    <ChannelCard key={channel.id} channel={channel} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 text-muted bg-[#11131c] rounded-2xl border border-white/5">
                  <p className="text-lg">No streams found matching current filters.</p>
                  <button onClick={() => { setActiveCategory('All'); setActiveLanguage('All'); }} className="mt-4 text-accent hover:underline font-semibold cursor-pointer">
                    Clear Filters & View All
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Inline Content Row Helper Component for Horizontal Scroll Rows
function ContentRow({ title, channelsList }: { title: string; channelsList: Channel[] }) {
  if (channelsList.length === 0) return null;
  return (
    <div className="space-y-4">
      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight pl-1 flex items-center gap-2 border-l-2 border-accent">
        {title}
      </h3>
      <div className="flex gap-6 overflow-x-auto pb-4 pt-1 scrollbar-hide scroll-smooth -mx-4 px-4 md:-mx-8 md:px-8">
        {channelsList.map((channel) => (
          <div key={channel.id} className="w-[280px] md:w-[320px] shrink-0">
            <ChannelCard channel={channel} />
          </div>
        ))}
      </div>
    </div>
  );
}

