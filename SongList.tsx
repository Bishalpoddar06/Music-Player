import { Button } from "./ui/button";
import { Play, Pause, MoreHorizontal, Heart } from "lucide-react";
import { Card } from "./ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover: string;
}

interface SongListProps {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onSongSelect: (song: Song) => void;
  onTogglePlay: () => void;
}

export function SongList({ songs, currentSong, isPlaying, onSongSelect, onTogglePlay }: SongListProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-2">
      {songs.map((song, index) => {
        const isCurrentSong = currentSong?.id === song.id;
        
        return (
          <Card key={song.id} className="p-3 hover:bg-accent/50 transition-colors">
            <div className="flex items-center gap-3">
              {/* Play button or track number */}
              <div className="w-8 flex items-center justify-center">
                {isCurrentSong ? (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={onTogglePlay}
                    className="h-8 w-8 p-0"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onSongSelect(song)}
                    className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100"
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                )}
              </div>

              {/* Song cover */}
              <img
                src={song.cover}
                alt={song.title}
                className="w-10 h-10 rounded object-cover"
              />

              {/* Song info */}
              <div className="flex-1 min-w-0">
                <h4 className={`truncate ${isCurrentSong ? 'text-primary' : ''}`}>
                  {song.title}
                </h4>
                <p className="text-sm text-muted-foreground truncate">
                  {song.artist} • {song.album}
                </p>
              </div>

              {/* Duration */}
              <span className="text-sm text-muted-foreground">
                {formatTime(song.duration)}
              </span>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm">
                  <Heart className="h-4 w-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Add to playlist</DropdownMenuItem>
                    <DropdownMenuItem>Add to queue</DropdownMenuItem>
                    <DropdownMenuItem>Go to artist</DropdownMenuItem>
                    <DropdownMenuItem>Go to album</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}