'use client';

import { Channel } from '@/types';
import { Heart, Play, Users, Tv } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface ChannelCardProps {
    channel: Channel;
}

export default function ChannelCard({ channel }: ChannelCardProps) {
    const { favorites, toggleFavorite } = useStore();
    const isFavorite = favorites.includes(channel.id);
    const currentProgram = channel.programs[0];

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="group relative bg-[#11131c] rounded-xl overflow-hidden border border-white/5 hover:border-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-black/75 hover:scale-[1.03] active:scale-[0.99] flex flex-col h-full"
        >
            {/* Thumbnail Area */}
            <div className="relative aspect-video bg-black/40 overflow-hidden shrink-0">
                <Image
                    src={currentProgram?.thumbnail || 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop'}
                    alt={currentProgram?.title || 'Program Thumbnail'}
                    fill
                    className="object-cover opacity-90 group-hover:opacity-75 group-hover:scale-108 transition-all duration-700"
                    unoptimized
                />

                {/* Ambient vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#11131c]/90 via-transparent to-black/40 opacity-80 group-hover:opacity-95 transition-opacity duration-300 z-10" />

                {/* Top Overlay Badges */}
                <div className="absolute top-3 left-3 z-20 flex gap-2">
                    {channel.isLive && (
                        <span className="px-2 py-0.5 rounded bg-accent text-[9px] font-black text-white uppercase tracking-wider flex items-center gap-1 shadow-md shadow-accent/20 animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                            LIVE
                        </span>
                    )}
                </div>

                <div className="absolute top-3 right-3 z-20">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            toggleFavorite(channel.id);
                        }}
                        className="p-2 rounded-full bg-black/60 hover:bg-[#eb153d] hover:text-white text-white/90 backdrop-blur-md transition-all duration-300 shadow-md cursor-pointer hover:scale-110 active:scale-90"
                        title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                    >
                        <Heart className={cn("w-3.5 h-3.5 transition-colors", isFavorite ? "fill-white text-white" : "text-white/80")} />
                    </button>
                </div>

                {/* Hover Play CTA Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <Link 
                        href={`/watch/${channel.id}`} 
                        className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 cursor-pointer"
                    >
                        <div className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-accent/20 transition-all hover:scale-105 active:scale-95">
                            <Play className="w-4 h-4 fill-white" />
                            <span className="text-xs tracking-wider uppercase">Watch Now</span>
                        </div>
                    </Link>
                </div>

                {/* Interactive Stream Progress Indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
                    <div className="h-full bg-accent w-1/4 group-hover:w-full transition-all duration-1000" />
                </div>
            </div>

            {/* Info Content */}
            <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                    <div className="flex items-start gap-2 mb-2 justify-between">
                        <div className="flex items-center gap-2 overflow-hidden">
                            {channel.logo ? (
                                <div className="w-7 h-7 rounded bg-white p-1 flex items-center justify-center border border-white/10 shrink-0 select-none">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={channel.logo}
                                        alt={channel.name}
                                        className="object-contain max-w-full max-h-full"
                                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                    />
                                </div>
                            ) : (
                                <div className="w-7 h-7 rounded bg-white/5 flex items-center justify-center border border-white/10 shrink-0">
                                    <Tv className="w-3.5 h-3.5 text-muted" />
                                </div>
                            )}
                            <h4 className="text-sm font-black text-white truncate leading-tight group-hover:text-accent transition-colors">{channel.name}</h4>
                        </div>
                        <span className="text-[10px] text-muted font-bold whitespace-nowrap bg-white/5 px-2 py-0.5 rounded border border-white/5">CH {channel.number}</span>
                    </div>

                    <div className="mb-4">
                        <p className="text-xs font-bold text-white/90 truncate leading-snug">{currentProgram?.title || 'Live Broadcast'}</p>
                        <p className="text-[11px] text-muted truncate mt-0.5">
                            {new Date(currentProgram?.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(currentProgram?.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-muted border-t border-white/5 pt-3 mt-auto">
                    <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                        <span className="px-1.5 py-0.5 rounded border border-white/10 text-[9px] bg-white/5">HD</span>
                        <span className="px-1.5 py-0.5 rounded border border-white/10 text-[9px] bg-white/5">{currentProgram?.rating || 'TV-G'}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted/80">
                        <Users className="w-3 h-3 text-muted" />
                        <span>{(channel.currentViewerCount / 1000).toFixed(1)}k watching</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
