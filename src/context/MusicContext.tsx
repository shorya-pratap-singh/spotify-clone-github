import React, { createContext, useContext, useState, useRef } from 'react';

interface Song {
  id: number;
  title: string;
  artist: string;
  cover: string;
  audioUrl: string;
}

interface MusicContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  songs: Song[];
  audioRef: React.RefObject<HTMLAudioElement | null>;
  playSong: (song: Song) => void;
  togglePlay: () => void;
  nextSong: () => void;
  previousSong: () => void;
  setVolume: (volume: number) => void;
  searchSongs: (term: string) => Song[];
  playNext: (song: Song) => void;
  queue: Song[];
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

// Sample songs data
const sampleSongs: Song[] = [
  {
    id: 1,
    title: "Baarishein Cover",
    artist: "Shorya Noob",
    cover: "https://picsum.photos/200?random=3",
    audioUrl: process.env.PUBLIC_URL + "/audio/Baarishein.mp3"
  },
  {
    id: 3,
    title: "Baby Elephant Walk",
    artist: "Baby Elephant",
    cover: "https://picsum.photos/200?random=1",
    audioUrl: "https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav"
  },
  {
    id: 2,
    title: "I am a Rockstar",
    artist: "Suyash Rockstar",
    cover: "https://picsum.photos/200?random=2",
    audioUrl: process.env.PUBLIC_URL + "/audio/song2.mp3"
  }
  // Add more songs here
];

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [queue, setQueue] = useState<Song[]>([...sampleSongs]);

  const playSong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.src = song.audioUrl;
      audioRef.current.play();
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = (song: Song) => {
    if (!currentSong) {
      playSong(song);
      return;
    }

    const newQueue = [...queue];
    // Remove the song from its current position if it exists
    const songIndex = newQueue.findIndex(s => s.id === song.id);
    if (songIndex !== -1) {
      newQueue.splice(songIndex, 1);
    }
    
    // Insert after current song
    const currentIndex = newQueue.findIndex(s => s.id === currentSong.id);
    newQueue.splice(currentIndex + 1, 0, song);
    setQueue(newQueue);
  };

  const nextSong = () => {
    if (currentSong) {
      const currentIndex = queue.findIndex(song => song.id === currentSong.id);
      const nextIndex = (currentIndex + 1) % queue.length;
      playSong(queue[nextIndex]);
    }
  };

  const previousSong = () => {
    if (currentSong) {
      const currentIndex = sampleSongs.findIndex(song => song.id === currentSong.id);
      const previousIndex = currentIndex === 0 ? sampleSongs.length - 1 : currentIndex - 1;
      playSong(sampleSongs[previousIndex]);
    }
  };

  const setVolume = (volume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  };

  const searchSongs = (term: string): Song[] => {
    if (!term.trim()) return sampleSongs;
    
    return sampleSongs.filter(song => 
      song.title.toLowerCase().includes(term.toLowerCase()) ||
      song.artist.toLowerCase().includes(term.toLowerCase())
    );
  };

  return (
    <MusicContext.Provider
      value={{
        currentSong,
        isPlaying,
        songs: sampleSongs,
        audioRef,
        playSong,
        togglePlay,
        nextSong,
        previousSong,
        setVolume,
        searchSongs,
        playNext,
        queue,
      }}
    >
      <audio 
        ref={audioRef}
        onError={(e) => {
          console.error("Audio error:", e);
          setIsPlaying(false);
        }}
        onEnded={() => {
          setIsPlaying(false);
          nextSong();
        }}
      />
      {children}
    </MusicContext.Provider>
  );
}

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
}; 