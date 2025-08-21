import { SongList } from "./SongList";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Play, Shuffle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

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
  cover?: string;
  description?: string;
}

interface MainContentProps {
  activeSection: string;
  songs: Song[];
  playlists: Playlist[];
  currentSong: Song | null;
  isPlaying: boolean;
  onSongSelect: (song: Song) => void;
  onTogglePlay: () => void;
}

export function MainContent({
  activeSection,
  songs,
  playlists,
  currentSong,
  isPlaying,
  onSongSelect,
  onTogglePlay
}: MainContentProps) {
  const renderHomeSection = () => (
    <div className="space-y-8">
      <div>
        <h2>Recently Played</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4">
          {songs.slice(0, 6).map((song) => (
            <Card key={song.id} className="p-3 hover:bg-accent/50 transition-colors cursor-pointer group">
              <div className="relative mb-3">
                <img
                  src={song.cover}
                  alt={song.title}
                  className="w-full aspect-square rounded object-cover"
                />
                <Button
                  size="sm"
                  className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  onClick={() => onSongSelect(song)}
                >
                  <Play className="h-4 w-4" />
                </Button>
              </div>
              <h4 className="truncate">{song.title}</h4>
              <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2>Your Playlists</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {playlists.map((playlist) => (
            <Card key={playlist.id} className="p-3 hover:bg-accent/50 transition-colors cursor-pointer">
              <div className="mb-3">
                <div className="w-full aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded flex items-center justify-center">
                  <Play className="h-8 w-8 text-primary/60" />
                </div>
              </div>
              <h4 className="truncate">{playlist.name}</h4>
              <p className="text-sm text-muted-foreground">{playlist.songCount} songs</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );

  const renderLibrarySection = () => (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2>Your Library</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Shuffle className="h-4 w-4 mr-2" />
            Shuffle
          </Button>
          <Button size="sm">
            <Play className="h-4 w-4 mr-2" />
            Play All
          </Button>
        </div>
      </div>
      <SongList
        songs={songs}
        currentSong={currentSong}
        isPlaying={isPlaying}
        onSongSelect={onSongSelect}
        onTogglePlay={onTogglePlay}
      />
    </div>
  );

  const renderSearchSection = () => (
    <div>
      <h2>Search</h2>
      <p className="text-muted-foreground mt-2">Search functionality coming soon...</p>
    </div>
  );

  const renderRecentSection = () => (
    <div>
      <h2>Recently Played</h2>
      <div className="mt-6">
        <SongList
          songs={songs.slice(0, 10)}
          currentSong={currentSong}
          isPlaying={isPlaying}
          onSongSelect={onSongSelect}
          onTogglePlay={onTogglePlay}
        />
      </div>
    </div>
  );

  const renderLikedSection = () => (
    <div>
      <div className="flex items-center gap-6 mb-8">
        <div className="w-48 h-48 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <Play className="h-16 w-16 text-white" />
        </div>
        <div>
          <h1>Liked Songs</h1>
          <p className="text-muted-foreground mt-2">{songs.length} songs</p>
          <div className="flex gap-2 mt-4">
            <Button>
              <Play className="h-4 w-4 mr-2" />
              Play
            </Button>
            <Button variant="outline">
              <Shuffle className="h-4 w-4 mr-2" />
              Shuffle
            </Button>
          </div>
        </div>
      </div>
      <SongList
        songs={songs}
        currentSong={currentSong}
        isPlaying={isPlaying}
        onSongSelect={onSongSelect}
        onTogglePlay={onTogglePlay}
      />
    </div>
  );

  switch (activeSection) {
    case 'home':
      return renderHomeSection();
    case 'search':
      return renderSearchSection();
    case 'library':
      return renderLibrarySection();
    case 'recent':
      return renderRecentSection();
    case 'liked':
      return renderLikedSection();
    case 'artists':
      return <div><h2>Artists</h2><p className="text-muted-foreground mt-2">Artists view coming soon...</p></div>;
    case 'albums':
      return <div><h2>Albums</h2><p className="text-muted-foreground mt-2">Albums view coming soon...</p></div>;
    default:
      if (activeSection.startsWith('playlist-')) {
        const playlistId = activeSection.replace('playlist-', '');
        const playlist = playlists.find(p => p.id === playlistId);
        return (
          <div>
            <h2>{playlist?.name || 'Playlist'}</h2>
            <p className="text-muted-foreground mt-2">{playlist?.songCount} songs</p>
            <div className="mt-6">
              <SongList
                songs={songs.slice(0, playlist?.songCount || 5)}
                currentSong={currentSong}
                isPlaying={isPlaying}
                onSongSelect={onSongSelect}
                onTogglePlay={onTogglePlay}
              />
            </div>
          </div>
        );
      }
      return renderHomeSection();
  }
}