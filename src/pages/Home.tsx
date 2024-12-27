import React from 'react';
import { useMusic } from '../context/MusicContext.tsx';
import styled from 'styled-components';

const SongListContainer = styled.div`
  padding: 20px;
`;

const SongItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px;
  gap: 15px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  img {
    width: 40px;
    height: 40px;
    border-radius: 4px;
  }
`;

function Home() {
  const { songs, playSong, currentSong } = useMusic();

  return (
    <SongListContainer>
      <h2>Available Songs</h2>
      <div role="list" aria-label="Songs list">
        {songs.map((song) => (
          <SongItem 
            key={song.id}
            onClick={() => playSong(song)}
            role="listitem"
            aria-current={currentSong?.id === song.id ? 'true' : undefined}
            style={{
              backgroundColor: currentSong?.id === song.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent'
            }}
          >
            <img src={song.cover} alt={`Album art for ${song.title}`} />
            <div>
              <h4>{song.title}</h4>
              <p>{song.artist}</p>
            </div>
          </SongItem>
        ))}
      </div>
    </SongListContainer>
  );
}

export default Home; 