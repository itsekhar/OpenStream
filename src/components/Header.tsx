'use client';

import { Bell, Menu, Search } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export default function Header() {
    const { toggleSidebar } = useStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setIsMobileSearchOpen(false);
        }
    };

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-500 border-b",
            isScrolled 
                ? "bg-[#060709]/95 backdrop-blur-md border-white/10 shadow-xl shadow-black/30" 
                : "bg-transparent border-transparent"
        )}>
            <div className="h-16 px-4 md:px-8 flex items-center justify-between">
                {/* Left: Logo, Hamburger & Nav Quicklinks */}
                <div className="flex items-center gap-6">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        aria-label="Toggle Navigation Menu"
                    >
                        <Menu className="w-5 h-5 text-foreground" />
                    </button>

                    <Link href="/" className="flex items-center gap-2 group mr-2">
                        <div className="w-8 h-8 bg-gradient-to-tr from-accent to-red-500 rounded-full flex items-center justify-center transform group-hover:scale-105 transition-transform shadow-md shadow-accent/20">
                            <div className="w-0 h-0 border-l-[8px] border-l-white border-y-[5px] border-y-transparent ml-0.5" />
                        </div>
                        <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/80 tracking-tight">
                            OpenStream
                        </span>
                    </Link>

                    {/* Desktop OTT Navigation Menu */}
                    <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold">
                        <Link href="/" className={cn("transition-colors hover:text-accent", pathname === '/' ? "text-accent" : "text-white/70")}>
                            Home
                        </Link>
                        <Link href="/watch/ch-1" className={cn("transition-colors hover:text-accent", pathname.startsWith('/watch') ? "text-accent" : "text-white/70")}>
                            Live TV
                        </Link>
                        <Link href="/guide" className={cn("transition-colors hover:text-accent", pathname === '/guide' ? "text-accent" : "text-white/70")}>
                            TV Guide
                        </Link>
                        <Link href="/favorites" className={cn("transition-colors hover:text-accent", pathname === '/favorites' ? "text-accent" : "text-white/70")}>
                            Favorites
                        </Link>
                        <Link href="/settings" className={cn("transition-colors hover:text-accent", pathname === '/settings' ? "text-accent" : "text-white/70")}>
                            Settings
                        </Link>
                    </nav>
                </div>

                {/* Center: Search (Desktop) */}
                <div className="hidden md:flex flex-1 max-w-md mx-8">
                    <form onSubmit={handleSearch} className="relative w-full group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-accent transition-colors" />
                        <input
                            type="text"
                            placeholder="Search channels, genres, programs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[#11131c]/50 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/40 transition-all placeholder:text-muted/40"
                        />
                    </form>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    <button
                        onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors relative group md:hidden"
                    >
                        <Search className="w-5 h-5 text-foreground" />
                        <span className="sr-only">Search</span>
                    </button>

                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative" aria-label="Notifications">
                        <Bell className="w-5 h-5 text-foreground" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-[#060709]" />
                    </button>

                    <div className="flex items-center gap-2 pl-2 md:pl-4 md:border-l border-white/10">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-purple-500 overflow-hidden ring-2 ring-white/10 relative">
                            <Image
                                src="https://cdn-icons-png.flaticon.com/512/9187/9187604.png"
                                alt="User"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Search Bar */}
            {isMobileSearchOpen && (
                <div className="md:hidden px-4 pb-4 animate-in slide-in-from-top-2">
                    <form onSubmit={handleSearch} className="relative w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                            className="w-full bg-[#11131c]/50 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/40 placeholder:text-muted/40"
                        />
                    </form>
                </div>
            )}
        </header>
    );
}
