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
  audioRef: React.RefObject<HTMLAudioElement>;
  playSong: (song: Song) => void;
  togglePlay: () => void;
  nextSong: () => void;
  previousSong: () => void;
  setVolume: (volume: number) => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

// Sample songs data
const sampleSongs: Song[] = [
  {
    id: 1,
    title: "Test Song",
    artist: "Test Artist",
    cover: "https://picsum.photos/200?random=1",
    audioUrl: "https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav"
  },
  {
    id: 2,
    title: "Sample Song 2",
    artist: "Artist 2",
    cover: "https://picsum.photos/200?random=2",
    audioUrl: process.env.PUBLIC_URL + "/audio/song2.mp3"
  },
  // Add more songs here
];

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  const nextSong = () => {
    if (currentSong) {
      const currentIndex = sampleSongs.findIndex(song => song.id === currentSong.id);
      const nextIndex = (currentIndex + 1) % sampleSongs.length;
      playSong(sampleSongs[nextIndex]);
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