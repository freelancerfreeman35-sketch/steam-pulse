/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Gamepad2, 
  Search, 
  ShoppingCart, 
  Menu, 
  ChevronRight, 
  Clock, 
  Tag, 
  TrendingUp, 
  Star,
  Gamepad,
  Zap,
  Globe,
  Users,
  Twitter,
  Facebook,
  Link,
  Check
} from "lucide-react";

// Types
interface SysReqs {
  os: string;
  processor: string;
  memory: string;
  graphics: string;
  storage: string;
}

interface Game {
  id: string;
  title: string;
  thumbnail: string;
  images: string[];
  description: string;
  fullDescription: string;
  price: number;
  discount: number;
  rating: number;
  reviews: number;
  releaseDate: string;
  developer: string;
  publisher: string;
  tags: string[];
  requirements: SysReqs;
  isExclusive?: boolean;
}

const FEATURED_DEALS: Game[] = [
  {
    id: "1",
    title: "Cyberpunk 2077: Phantom Liberty",
    thumbnail: "https://picsum.photos/seed/cyber/800/450",
    images: [
      "https://picsum.photos/seed/cyber1/1200/600",
      "https://picsum.photos/seed/cyber2/1200/600",
      "https://picsum.photos/seed/cyber3/1200/600",
    ],
    description: "Phantom Liberty is a new spy-thriller expansion for the open-world action-adventure RPG.",
    fullDescription: "Become V, a cyber-enhanced mercenary for hire, and join secret agent Solomon Reed to unravel a web of shattered loyalties and sinister political machinations. When the orbital shuttle of the President of the New United States of America is shot down over the deadliest district of Night City, there’s only one person who can save her — you.",
    price: 59.99,
    discount: 40,
    rating: 4.8,
    reviews: 125430,
    releaseDate: "Sep 26, 2023",
    developer: "CD PROJEKT RED",
    publisher: "CD PROJEKT RED",
    tags: ["RPG", "Cyberpunk", "Open World", "Action"],
    requirements: {
      os: "Windows 10 64-bit",
      processor: "Core i7-6700 or Ryzen 5 1600",
      memory: "12 GB RAM",
      graphics: "GeForce GTX 1060 6GB or Radeon RX 580 8GB",
      storage: "70 GB available space"
    }
  },
  {
    id: "2",
    title: "Elden Ring: Shadow of the Erdtree",
    thumbnail: "https://picsum.photos/seed/elden/800/450",
    images: [
      "https://picsum.photos/seed/elden1/1200/600",
      "https://picsum.photos/seed/elden2/1200/600",
      "https://picsum.photos/seed/elden3/1200/600",
    ],
    description: "The Land of Shadow. A place obscured by the Erdtree.",
    fullDescription: "Guided by Empyrean Miquella, players are summoned to the Land of Shadow, a place obscured by the Erdtree where the goddess Marika first set foot. In these strange new lands, players discover the dark secrets of the world as they meet others who follow in Miquella’s footsteps with ulterior motives.",
    price: 39.99,
    discount: 15,
    rating: 4.9,
    reviews: 89000,
    releaseDate: "Jun 21, 2024",
    developer: "FromSoftware Inc.",
    publisher: "Bandai Namco Entertainment",
    tags: ["Souls-like", "Hard", "Fantasy", "Open World"],
    requirements: {
      os: "Windows 10",
      processor: "INTEL CORE I5-8400 or AMD RYZEN 3 3300X",
      memory: "12 GB RAM",
      graphics: "NVIDIA GEFORCE GTX 1060 3 GB or AMD RADEON RX 580 4 GB",
      storage: "60 GB available space"
    }
  },
  {
    id: "3",
    title: "Street Fighter 6",
    thumbnail: "https://picsum.photos/seed/street/800/450",
    images: [
      "https://picsum.photos/seed/sf1/1200/600",
      "https://picsum.photos/seed/sf2/1200/600",
      "https://picsum.photos/seed/sf3/1200/600",
    ],
    description: "Here comes Capcom’s newest challenger! Street Fighter™ 6 launches worldwide.",
    fullDescription: "Powered by Capcom’s proprietary RE ENGINE, Street Fighter 6 spans three distinct game modes, including Fighting Ground, World Tour and Battle Hub. The experience also includes innovative new gameplay features, plus enhanced visuals for every aspect of the game.",
    price: 59.99,
    discount: 50,
    rating: 4.7,
    reviews: 45000,
    releaseDate: "Jun 2, 2023",
    developer: "Capcom",
    publisher: "Capcom",
    tags: ["Fighting", "Action", "Arcade", "Competitive"],
    requirements: {
      os: "Windows 10 (64 bit required)",
      processor: "Intel Core i5-7500 / AMD Ryzen 3 1200",
      memory: "8 GB RAM",
      graphics: "GTX 1060 (VRAM 6GB) / Radeon RX 580 (VRAM 4GB)",
      storage: "60 GB available space"
    }
  },
  {
    id: "4",
    title: "Hades II",
    thumbnail: "https://picsum.photos/seed/hades/800/450",
    images: [
      "https://picsum.photos/seed/h2_1/1200/600",
      "https://picsum.photos/seed/h2_2/1200/600",
      "https://picsum.photos/seed/h2_3/1200/600",
    ],
    description: "Battle beyond the Underworld using dark sorcery to take on the Titan of Time.",
    fullDescription: "The first-ever sequel from Supergiant Games builds on the best aspects of the original god-like rogue-like dungeon crawler in an all-new, action-packed, endlessly replayable experience rooted in the Underworld of Greek myth and its deep connections to the dawn of witchcraft.",
    price: 29.99,
    discount: 0,
    rating: 4.9,
    reviews: 32000,
    releaseDate: "May 6, 2024",
    developer: "Supergiant Games",
    publisher: "Supergiant Games",
    tags: ["Roguelike", "Action", "Mythology", "Female Protagonist"],
    requirements: {
      os: "Windows 10 64-bit",
      processor: "Dual Core 2.4 GHz",
      memory: "8 GB RAM",
      graphics: "GeForce GTX 950 / Radeon R7 360 / Intel HD 630",
      storage: "10 GB available space"
    }
  }
];

const EXCLUSIVE_DROPS: Game[] = [
  {
    id: "e1",
    title: "Project: Xeno Alpha Key",
    thumbnail: "https://picsum.photos/seed/scifi/800/800",
    images: ["https://picsum.photos/seed/scifi/1200/1200"],
    description: "Exclusive restricted access to the Xeno Phase 1 Alpha.",
    fullDescription: "Be the first to step into the world of Project: Xeno. This alpha key grants you immediate access to the first playable build, exclusive digital cosmetic badges, and a permanent place in the Xeno Founder's Circle.",
    price: 0,
    discount: 0,
    rating: 5.0,
    reviews: 120,
    releaseDate: "Drops Weekly",
    developer: "Pulse Labs",
    publisher: "SteamPulse Exclusive",
    tags: ["MMO", "Exclusive", "Rare", "Sci-Fi"],
    requirements: {
      os: "Windows 11",
      processor: "Core i9-13900K",
      memory: "32 GB RAM",
      graphics: "RTX 4090",
      storage: "100 GB Gen4 SSD"
    },
    isExclusive: true
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [maxPrice, setMaxPrice] = useState(100);
  const [sortBy, setSortBy] = useState("Newest");
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);

  const ALL_GAMES = [...FEATURED_DEALS, ...EXCLUSIVE_DROPS];
  const selectedGame = ALL_GAMES.find(g => g.id === selectedGameId);

  const filteredGames = ALL_GAMES.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          game.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesGenre = selectedGenre === "All" || game.tags.includes(selectedGenre);
    const discountedPrice = game.price * (1 - game.discount / 100);
    const matchesPrice = discountedPrice <= maxPrice;
    
    return matchesSearch && matchesGenre && matchesPrice;
  }).sort((a, b) => {
    if (sortBy === "Newest") {
      return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
    } else if (sortBy === "Price: Low") {
      const priceA = a.price * (1 - a.discount / 100);
      const priceB = b.price * (1 - b.discount / 100);
      return priceA - priceB;
    } else if (sortBy === "Price: High") {
      const priceA = a.price * (1 - a.discount / 100);
      const priceB = b.price * (1 - b.discount / 100);
      return priceB - priceA;
    } else if (sortBy === "Rating") {
      return b.rating - a.rating;
    }
    return 0;
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    // Initial load check for game param
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get('game');
    if (gameId && ALL_GAMES.some(g => g.id === gameId)) {
      setSelectedGameId(gameId);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateToGame = (id: string) => {
    setSelectedGameId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const url = new URL(window.location.href);
    url.searchParams.set('game', id);
    window.history.pushState({ id }, '', url.toString());
  };

  const handleBack = () => {
    setSelectedGameId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('game');
    window.history.pushState({}, '', url.toString());
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-[#C6D4DF]">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div 
              className="flex items-center gap-2 group cursor-pointer"
              onClick={handleBack}
            >
              <div className="w-10 h-10 bg-[#66C0F4] rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Gamepad2 className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white uppercase italic">SteamPulse</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              {['Store', 'Community', 'About', 'Support'].map(item => (
                <a key={item} href="#" className="text-sm font-medium hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search games..."
                className="bg-[#171A21] border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#66C0F4] w-64 transition-all blur:duration-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#66C0F4] text-white text-[10px] flex items-center justify-center rounded-full font-bold">2</span>
            </button>
            <button className="md:hidden p-2 hover:bg-white/10 rounded-full">
              <Menu className="w-6 h-6" />
            </button>
            <button className="hidden md:block px-4 py-2 bg-[#171A21] border border-white/10 rounded text-sm font-medium hover:bg-white/5 transition-colors">
              Install App
            </button>
          </div>
        </div>
      </nav>

      <main>
        {selectedGame ? (
          <GameDetail game={selectedGame} onBack={handleBack} />
        ) : (
          <LandingPage 
            onSelectGame={navigateToGame} 
            games={filteredGames}
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        )}
      </main>

      {/* Footer (shared) */}
      <footer className="bg-[#171A21] pt-20 pb-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-[#C6D4DF]">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#66C0F4] rounded flex items-center justify-center">
                  <Gamepad2 className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tighter text-white uppercase italic">SteamPulse</span>
              </div>
              <p className="text-sm leading-relaxed">
                The ultimate platform for gamers to discover exclusive deals, rare drops, and connect with their favorite developers.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Platform</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Browse Games</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Exclusive Drops</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Release Calendar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Community</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Developer Portal</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Affiliate Program</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pulse Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Forum</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
              <p className="text-sm mb-4">Get notified about the next drop 24h early.</p>
              <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="w-full bg-[#0B0E14] border border-white/10 rounded px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#66C0F4] text-white"
                />
                <button className="w-full py-2 bg-[#66C0F4] text-white font-bold rounded hover:bg-[#4ea8e0] transition-colors cursor-pointer">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-4">
            <p className="text-xs text-[#8F98A0]">© 2026 SteamPulse Inc. All rights reserved. Trademarks are property of their respective owners.</p>
            <div className="flex gap-6 text-xs text-[#8F98A0]">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Legal</a>
              <a href="#" className="hover:text-white transition-colors">Steam Agreement</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LandingPage({ 
  onSelectGame, 
  games,
  selectedGenre,
  setSelectedGenre,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy
}: { 
  onSelectGame: (id: string) => void,
  games: Game[],
  selectedGenre: string,
  setSelectedGenre: (g: string) => void,
  maxPrice: number,
  setMaxPrice: (p: number) => void,
  sortBy: string,
  setSortBy: (s: string) => void
}) {
  const genres = ["All", "RPG", "Action", "Strategy", "Indie", "MMO", "Fighting", "Roguelike"];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-10 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-5 gap-8 items-center"
          >
            <div className="lg:col-span-3 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#66C0F4]/10 border border-[#66C0F4]/20 rounded-full text-[#66C0F4] text-xs font-bold uppercase tracking-widest text-[#66C0F4]">
                <Zap className="w-3 h-3" /> Summer Fest 2026
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter">
                UNLEASH THE <br />
                <span className="text-[#66C0F4]">NEXT GEN.</span>
              </h1>
              <p className="text-xl max-w-xl text-[#8F98A0]">
                Experience gaming like never before. Exclusive drops, massive discounts, and a community that never sleeps.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button 
                  className="px-8 py-4 bg-[#66C0F4] text-white font-bold rounded hover:bg-[#4ea8e0] transition-all flex items-center gap-2 group cursor-pointer"
                  onClick={() => onSelectGame('1')}
                >
                  Explore Deals <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded hover:bg-white/10 transition-all cursor-pointer"
                  onClick={() => onSelectGame('e1')}
                >
                  Join The Drop
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 relative">
              <motion.div 
                className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#66C0F4]/20 bg-[#171A21] cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                onClick={() => onSelectGame('1')}
              >
                <img 
                  src="https://picsum.photos/seed/gaming/1200/675" 
                  alt="Featured Deals" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black to-transparent">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-xl font-bold text-white uppercase italic">Daily Featured: Stellaris</h3>
                      <p className="text-sm text-gray-300">Strategy • Space • Expansion</p>
                    </div>
                    <div className="bg-[#4C6B22] text-[#BEEE11] px-3 py-1 text-2xl font-bold rounded italic">
                      -75%
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Ambient background elements */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[#66C0F4]/5 filter blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-20 w-[300px] h-[300px] bg-[#FFAD05]/5 filter blur-[100px] rounded-full -z-10" />
      </section>

      {/* Browse & Filter Section */}
      <section className="py-12 px-6 bg-[#0B0E14] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-64 space-y-8 shrink-0">
              <div className="space-y-4">
                <h3 className="text-white font-bold uppercase tracking-widest text-xs italic">Browse by Genre</h3>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {genres.map(genre => (
                    <button 
                      key={genre}
                      onClick={() => setSelectedGenre(genre)}
                      className={`px-4 py-2 rounded text-left text-sm font-medium transition-all border ${selectedGenre === genre ? 'bg-[#66C0F4] text-white border-[#66C0F4]' : 'bg-white/5 text-[#8F98A0] border-transparent hover:bg-white/10'}`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-white font-bold uppercase tracking-widest text-xs italic">Price Range</h3>
                  <span className="text-[#66C0F4] font-mono text-xs">${maxPrice}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#66C0F4] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#8F98A0] font-mono">
                  <span>$0</span>
                  <span>$100+</span>
                </div>
              </div>

              <div className="p-4 bg-[#66C0F4]/10 rounded-lg border border-[#66C0F4]/20">
                <p className="text-[#66C0F4] text-[10px] font-bold uppercase mb-2">Pro Tip</p>
                <p className="text-xs text-[#C6D4DF]">Wishlisted games are automatically tracked for price drops!</p>
              </div>
            </aside>

            {/* Results Grid */}
            <div className="flex-grow space-y-8">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <h2 className="text-2xl font-bold text-white italic uppercase tracking-tighter">
                  {selectedGenre === "All" ? "All Featured Deals" : `${selectedGenre} Games`}
                </h2>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-[#8F98A0] font-mono">{games.length} Results</span>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-[#171A21] border border-white/10 rounded px-2 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#66C0F4] cursor-pointer"
                  >
                    <option value="Newest">Newest First</option>
                    <option value="Price: Low">Price: Low to High</option>
                    <option value="Price: High">Price: High to Low</option>
                    <option value="Rating">Top Rated</option>
                  </select>
                </div>
              </div>

              {games.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {games.map((game, idx) => (
                    <GameCard key={game.id} game={game} index={idx} onSelect={() => onSelectGame(game.id)} />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center space-y-4 glass-dark rounded-xl border border-white/5">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                    <Search className="w-8 h-8 text-[#8F98A0]" />
                  </div>
                  <h3 className="text-white font-bold text-xl">No games found</h3>
                  <p className="text-[#8F98A0] max-w-sm mx-auto">Try adjusting your filters or search terms to find what you're looking for.</p>
                  <button 
                    onClick={() => { setSelectedGenre("All"); setMaxPrice(100); }}
                    className="text-[#66C0F4] font-bold text-sm hover:underline cursor-pointer"
                  >
                    Reset all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Exclusive Drops */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#66C0F4]/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <motion.div 
                className="relative aspect-square max-w-md mx-auto cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                onClick={() => onSelectGame('e1')}
              >
                <div className="absolute inset-0 bg-[#66C0F4]/20 rounded-full filter blur-[80px] animate-pulse" />
                <img 
                  src={EXCLUSIVE_DROPS[0].thumbnail} 
                  alt="Exclusive Drop" 
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_30px_rgba(102,192,244,0.4)] rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 w-fit">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" /> Exclusive Drop
                </span>
                <h2 className="text-5xl font-black text-white leading-tight italic">
                  LEGENDARY DROPS <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">LIVE EVERY WEEK.</span>
                </h2>
                <p className="text-xl text-[#8F98A0]">
                  Get early access to alpha keys, rare in-game items, and limited edition digital collectibles found nowhere else.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 py-4">
                <div className="space-y-1 text-white">
                  <CountdownTimer />
                  <p className="text-sm uppercase tracking-wider text-[#66C0F4]">Time Remaining</p>
                </div>
                <div className="space-y-1 text-white">
                  <p className="text-2xl font-bold font-mono">1,204</p>
                  <p className="text-sm uppercase tracking-wider text-[#66C0F4]">Keys Left</p>
                </div>
              </div>

              <button 
                className="w-full sm:w-auto px-10 py-5 bg-white text-black font-black uppercase tracking-tighter hover:bg-gray-200 transition-all cursor-pointer"
                onClick={() => onSelectGame('e1')}
              >
                Claim Your Key Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Categories */}
      <section className="py-20 px-6 bg-[#0B0E14] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3 italic">
            <TrendingUp className="text-[#66C0F4]" /> Browse by Genre
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-white">
            {[
              { icon: <Gamepad className="w-6 h-6" />, label: "Action" },
              { icon: <Zap className="w-6 h-6" />, label: "RPG" },
              { icon: <Globe className="w-6 h-6" />, label: "Strategy" },
              { icon: <Users className="w-6 h-6" />, label: "Simulation" },
              { icon: <Gamepad className="w-6 h-6" />, label: "Indie" },
              { icon: <Clock className="w-6 h-6" />, label: "Adventure" },
            ].map((cat, i) => (
              <motion.button 
                key={i}
                whileHover={{ y: -5, backgroundColor: "rgba(102, 192, 244, 0.1)" }}
                className="p-8 rounded-xl bg-[#171A21] border border-white/5 flex flex-col items-center gap-4 group transition-colors cursor-pointer"
              >
                <div className="text-[#66C0F4] group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <span className="font-bold text-sm">{cat.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function GameDetail({ game, onBack }: { game: Game, onBack: () => void }) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-[#8F98A0] mb-8">
          <button onClick={onBack} className="hover:text-white transition-colors cursor-pointer">Store</button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white italic capitalize">{game.tags[0]}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white font-bold italic">{game.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <h1 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase">{game.title}</h1>
            
            {/* Gallery */}
            <div className="space-y-4">
              <div className="aspect-video rounded-xl overflow-hidden bg-[#171A21] border border-white/5">
                <img 
                  src={game.images[activeImg]} 
                  alt={game.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="grid grid-cols-5 gap-3">
                {game.images.map((img, i) => (
                  <button 
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`aspect-video rounded-md overflow-hidden border-2 transition-all cursor-pointer ${activeImg === i ? 'border-[#66C0F4]' : 'border-transparent opacity-50 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white border-l-4 border-[#66C0F4] pl-4 uppercase italic">About This Game</h2>
              <p className="text-[#C6D4DF] leading-relaxed text-lg">
                {game.fullDescription}
              </p>
            </div>

            {/* Requirements */}
            <div className="p-8 bg-[#171A21]/50 border border-white/5 rounded-xl space-y-6">
              <h2 className="text-xl font-bold text-white uppercase italic">System Requirements</h2>
              <div className="grid md:grid-cols-2 gap-8 text-sm">
                <div className="space-y-4">
                  <h3 className="text-[#8F98A0] font-bold uppercase tracking-widest text-[10px]">Minimum</h3>
                  <div className="space-y-2">
                    <p><span className="text-[#8F98A0]">OS:</span> {game.requirements.os}</p>
                    <p><span className="text-[#8F98A0]">Processor:</span> {game.requirements.processor}</p>
                    <p><span className="text-[#8F98A0]">Memory:</span> {game.requirements.memory}</p>
                    <p><span className="text-[#8F98A0]">Graphics:</span> {game.requirements.graphics}</p>
                    <p><span className="text-[#8F98A0]">Storage:</span> {game.requirements.storage}</p>
                  </div>
                </div>
                <div className="hidden md:block space-y-4 border-l border-white/5 pl-8">
                  <h3 className="text-[#8F98A0] font-bold uppercase tracking-widest text-[10px]">Recommended</h3>
                  <div className="space-y-2">
                    <p><span className="text-[#8F98A0]">OS:</span> {game.requirements.os}</p>
                    <p><span className="text-[#8F98A0]">Processor:</span> High-end CPU</p>
                    <p><span className="text-[#8F98A0]">Memory:</span> 16 GB RAM</p>
                    <p><span className="text-[#8F98A0]">Graphics:</span> RTX 30-Series</p>
                    <p><span className="text-[#8F98A0]">Storage:</span> SSD Recommended</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
             <div className="glass-dark p-6 rounded-xl border border-white/10 space-y-6 sticky top-24">
                <div className="aspect-[4/5] rounded overflow-hidden mb-4">
                  <img src={game.thumbnail} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                
                <div className="space-y-2">
                   <p className="text-[#8F98A0] text-sm uppercase tracking-widest font-bold">Review Status</p>
                   <div className="flex items-center gap-2">
                     <span className="text-[#66C0F4] font-bold italic">Very Positive</span>
                     <span className="text-[#8F98A0] text-xs">({game.reviews.toLocaleString()} reviews)</span>
                   </div>
                </div>

                <div className="space-y-1 text-sm border-t border-white/5 pt-6">
                  <p><span className="text-[#8F98A0]">Release Date:</span> {game.releaseDate}</p>
                  <p><span className="text-[#8F98A0]">Developer:</span> <a href="#" className="text-[#66C0F4] hover:underline">{game.developer}</a></p>
                  <p><span className="text-[#8F98A0]">Publisher:</span> <a href="#" className="text-[#66C0F4] hover:underline">{game.publisher}</a></p>
                </div>

                <div className="flex gap-2 flex-wrap pb-4">
                  {game.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white/5 rounded text-[10px] font-bold uppercase border border-white/5 text-[#66C0F4]">{tag}</span>
                  ))}
                </div>

                <div className="space-y-3 pt-4 border-t border-white/5">
                  <p className="text-[#8F98A0] text-[10px] font-bold uppercase tracking-widest">Share This Game</p>
                  <ShareButtons title={game.title} id={game.id} />
                </div>

                <div className="bg-black/40 p-4 rounded-lg space-y-4">
                  <div className="flex items-center justify-between">
                     <span className="text-xl font-black text-white italic">
                       {game.price === 0 ? 'FREE' : `$${(game.price * (1 - game.discount / 100)).toFixed(2)}`}
                     </span>
                     {game.discount > 0 && (
                       <div className="bg-[#4C6B22] text-[#BEEE11] px-2 py-1 font-bold rounded">
                         -{game.discount}%
                       </div>
                     )}
                  </div>
                  <button className="w-full py-4 bg-[#66C0F4] hover:bg-[#4ea8e0] text-white font-black uppercase tracking-tighter rounded transition-all shadow-lg shadow-[#66C0F4]/20 cursor-pointer">
                    Add to Cart
                  </button>
                  <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase border border-white/10 rounded transition-all cursor-pointer">
                    Add to Wishlist
                  </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CountdownTimer() {
  const [time, setTime] = useState({ h: 48, m: 21, s: 5 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        if (s > 0) s--;
        else if (m > 0) { m--; s = 59; }
        else if (h > 0) { h--; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (n: number) => n.toString().padStart(2, '0');

  return (
    <p className="text-2xl font-bold font-mono">
      {format(time.h)}:{format(time.m)}:{format(time.s)}
    </p>
  );
}

function ShareButtons({ title, id }: { title: string, id: string }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}?game=${id}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { 
      name: 'Twitter', 
      icon: <Twitter className="w-4 h-4" />, 
      url: `https://twitter.com/intent/tweet?text=Check out ${title} on SteamPulse!&url=${encodeURIComponent(shareUrl)}` 
    },
    { 
      name: 'Facebook', 
      icon: <Facebook className="w-4 h-4" />, 
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` 
    },
  ];

  return (
    <div className="flex gap-2">
      {socialLinks.map(link => (
        <a 
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-[#8F98A0] hover:text-white transition-all transition-colors"
          title={`Share on ${link.name}`}
          onClick={(e) => e.stopPropagation()}
        >
          {link.icon}
        </a>
      ))}
      <button 
        onClick={(e) => { e.stopPropagation(); copyToClipboard(); }}
        className="p-2 bg-white/5 hover:bg-white/10 rounded border border-white/5 text-[#8F98A0] hover:text-white transition-all transition-colors"
        title="Copy Link"
      >
        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Link className="w-4 h-4" />}
      </button>
    </div>
  );
}

function GameCard({ game, index, onSelect }: { game: Game, index: number, onSelect: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-[#171a21]/50 border border-white/5 rounded-lg overflow-hidden flex flex-col hover:border-[#66C0F4]/30 hover:bg-[#171a21] transition-all duration-300 cursor-pointer"
      onClick={onSelect}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img 
          src={game.thumbnail} 
          alt={game.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {game.discount > 0 && (
          <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#4C6B22] text-[#BEEE11] text-sm font-bold rounded italic">
            -{game.discount}%
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button className="px-4 py-2 bg-[#66C0F4] text-white font-bold rounded-sm shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all cursor-pointer">
                View Details
            </button>
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col justify-between space-y-3">
        <div>
          <h3 className="font-bold text-white group-hover:text-[#66C0F4] transition-colors truncate italic uppercase text-sm tracking-tight">{game.title}</h3>
          <div className="flex gap-1.5 flex-wrap mt-2">
            {game.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-white/5 rounded border border-white/5 text-[#8F98A0]">{tag}</span>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <div className="flex flex-col">
            {game.discount > 0 ? (
              <>
                <span className="text-[10px] text-gray-500 line-through font-mono">
                  ${game.price.toFixed(2)}
                </span>
                <span className="text-white font-bold font-mono text-sm">
                  ${(game.price * (1 - game.discount / 100)).toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-white font-bold font-mono text-sm">
                {game.price === 0 ? "FREE" : `$${game.price.toFixed(2)}`}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-[#66C0F4]">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-bold font-mono">{game.rating}</span>
          </div>
        </div>

        <div className="pt-3 mt-1 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
          <ShareButtons title={game.title} id={game.id} />
        </div>
      </div>
    </motion.div>
  );
}
