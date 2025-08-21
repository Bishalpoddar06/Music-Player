import { useState, useEffect } from "react";
import { MusicSidebar } from "./components/MusicSidebar";
import { MainContent } from "./components/MainContent";
import { MusicPlayer } from "./components/MusicPlayer";
import { unsplash_tool } from "./utils/unsplash";

interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover: string;
}

interface Playlist {
  id: string;
  name: string;
  songCount: number;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(75);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  // Mock data for songs
  const mockSongs: Song[] = [
    {
      id: '1',
      title: 'Midnight Drive',
      artist: 'Electric Dreams',
      album: 'Neon Nights',
      duration: 234,
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop'
    },
    {
      id: '2',
      title: 'Ocean Waves',
      artist: 'Calm Collective',
      album: 'Natural Sounds',
      duration: 187,
      cover: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    },
    {
      id: '3',
      title: 'City Lights',
      artist: 'Urban Echo',
      album: 'Metropolitan',
      duration: 201,
      cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop'
    },
    {
      id: '4',
      title: 'Forest Path',
      artist: 'Nature\'s Symphony',
      album: 'Woodland Vibes',
      duration: 156,
      cover: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop'
    },
    {
      id: '5',
      title: 'Electric Storm',
      artist: 'Thunder & Lightning',
      album: 'Weather Phenomena',
      duration: 278,
      cover: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop'
    },
    {
      id: '6',
      title: 'Desert Sun',
      artist: 'Mirage',
      album: 'Sand Dunes',
      duration: 203,
      cover: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=400&h=400&fit=crop'
    },
    {
      id: '7',
      title: 'Mountain Peak',
      artist: 'Alpine Dreams',
      album: 'Summit',
      duration: 245,
      cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'
    },
    {
      id: '8',
      title: 'Starlight',
      artist: 'Cosmic Journey',
      album: 'Galaxy',
      duration: 189,
      cover: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=400&fit=crop'
    }
  ];

  const mockPlaylists: Playlist[] = [
    { id: '1', name: 'My Favorites', songCount: 25 },
    { id: '2', name: 'Chill Vibes', songCount: 18 },
    { id: '3', name: 'Workout Mix', songCount: 32 },
    { id: '4', name: 'Study Focus', songCount: 12 },
    { id: '5', name: 'Road Trip', songCount: 28 }
  ];

  // Initialize with first song
  useEffect(() => {
    if (mockSongs.length > 0 && !currentSong) {
      setCurrentSong(mockSongs[0]);
    }
  }, [mockSongs, currentSong]);

  // Simulate time progression when playing
  useEffect(() => {
    let interval: number;
    if (isPlaying && currentSong) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= currentSong.duration) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  const handleSongSelect = (song: Song) => {
    const songIndex = mockSongs.findIndex(s => s.id === song.id);
    setCurrentSong(song);
    setCurrentSongIndex(songIndex);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const nextIndex = (currentSongIndex + 1) % mockSongs.length;
    setCurrentSong(mockSongs[nextIndex]);
    setCurrentSongIndex(nextIndex);
    setCurrentTime(0);
  };

  const handlePrevious = () => {
    const prevIndex = currentSongIndex === 0 ? mockSongs.length - 1 : currentSongIndex - 1;
    setCurrentSong(mockSongs[prevIndex]);
    setCurrentSongIndex(prevIndex);
    setCurrentTime(0);
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
  };

  return (
    <div className="h-screen flex bg-background">
      <MusicSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        playlists={mockPlaylists}
      />
      
      <main className="flex-1 overflow-hidden">
        <div className="h-full pb-24 overflow-auto p-6">
          <MainContent
            activeSection={activeSection}
            songs={mockSongs}
            playlists={mockPlaylists}
            currentSong={currentSong}
            isPlaying={isPlaying}
            onSongSelect={handleSongSelect}
            onTogglePlay={handlePlayPause}
          />
        </div>
      </main>

      <MusicPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSeek={handleSeek}
        currentTime={currentTime}
        volume={volume}
        onVolumeChange={handleVolumeChange}
      />
    </div>
  );
}