import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Home, Search, Library, Plus, Heart, Clock, Music, Users, Disc3 } from "lucide-react";

interface Playlist {
  id: string;
  name: string;
  songCount: number;
}

interface MusicSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  playlists: Playlist[];
}

export function MusicSidebar({ activeSection, onSectionChange, playlists }: MusicSidebarProps) {
  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'library', label: 'Your Library', icon: Library },
  ];

  const libraryItems = [
    { id: 'recent', label: 'Recently Played', icon: Clock },
    { id: 'liked', label: 'Liked Songs', icon: Heart },
    { id: 'artists', label: 'Artists', icon: Users },
    { id: 'albums', label: 'Albums', icon: Disc3 },
  ];

  return (
    <div className="w-64 bg-card border-r h-full flex flex-col">
      <div className="p-4">
        <h1 className="flex items-center gap-2">
          <Music className="h-6 w-6" />
          Music Player
        </h1>
      </div>

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full px-2">
          {/* Main Navigation */}
          <div className="space-y-1 mb-6">
            {navigationItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "secondary" : "ghost"}
                className="w-full justify-start gap-3"
                onClick={() => onSectionChange(item.id)}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            ))}
          </div>

          {/* Library Sections */}
          <div className="space-y-1 mb-6">
            <h3 className="px-3 mb-2 text-muted-foreground">Library</h3>
            {libraryItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "secondary" : "ghost"}
                className="w-full justify-start gap-3"
                onClick={() => onSectionChange(item.id)}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            ))}
          </div>

          {/* Playlists */}
          <div className="space-y-1">
            <div className="flex items-center justify-between px-3 mb-2">
              <h3 className="text-muted-foreground">Playlists</h3>
              <Button variant="ghost" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {playlists.map((playlist) => (
              <Button
                key={playlist.id}
                variant={activeSection === `playlist-${playlist.id}` ? "secondary" : "ghost"}
                className="w-full justify-start text-left"
                onClick={() => onSectionChange(`playlist-${playlist.id}`)}
              >
                <div>
                  <div>{playlist.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {playlist.songCount} songs
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}