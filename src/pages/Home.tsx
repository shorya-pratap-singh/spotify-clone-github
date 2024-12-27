import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext.tsx';
import styled from 'styled-components';
import { FaPause, FaPlay, FaEllipsisH } from 'react-icons/fa';

const SongListContainer = styled.div`
  padding: 20px;
  overflow: hidden;
`;

const SongItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 20px;
  gap: 15px;
  cursor: pointer;
  transition: background-color 0.2s;
  position: relative;
  justify-content: space-between;
  margin: 0 -20px;
  padding-left: 48px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  .song-info {
    display: flex;
    align-items: center;
    gap: 15px;
    flex: 1;
  }

  .image-container {
    position: relative;
    min-width: 40px;
  }

  img {
    width: 40px;
    height: 40px;
    border-radius: 4px;
  }

  .play-button {
    position: absolute;
    left: -38px;
    top: 50%;
    transform: translateY(-50%);
    background: #1DB954;
    color: white;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;
  }

  &:hover .play-button {
    opacity: 1;
  }

  &[aria-current="true"] .play-button {
    opacity: 1;
  }
`;

const OptionsButton = styled.button`
  background: none;
  border: none;
  color: #b3b3b3;
  padding: 8px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.2s;

  &:hover {
    color: #fff;
  }

  ${SongItem}:hover & {
    opacity: 1;
  }
`;

const OptionsMenu = styled.div`
  position: absolute;
  right: 40px;
  top: 0;
  background-color: #282828;
  border-radius: 4px;
  padding: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  z-index: 10;

  ${SongItem}:last-child & {
    bottom: 0;
    top: auto;
  }

  @media (max-width: 768px) {
    right: 20px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    min-width: 150px;
  }

  li {
    padding: 12px 16px;
    font-size: 14px;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.2s;

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }
`;

function Home() {
  const { songs, playSong, currentSong, isPlaying, togglePlay } = useMusic();
  const [activeMenu, setActiveMenu] = useState<number | null>(null);

  const handleOptionsClick = (e: React.MouseEvent, songId: number) => {
    e.stopPropagation(); // Prevent song from playing when clicking options
    setActiveMenu(activeMenu === songId ? null : songId);
  };

  const handleOptionSelect = (e: React.MouseEvent, option: string, song: any) => {
    e.stopPropagation();
    switch (option) {
      case 'playNext':
        console.log('Play next:', song.title);
        break;
      case 'addToQueue':
        console.log('Add to queue:', song.title);
        break;
      case 'addToPlaylist':
        console.log('Add to playlist:', song.title);
        break;
    }
    setActiveMenu(null);
  };

  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => setActiveMenu(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <SongListContainer>
      <h2>Available Songs</h2>
      <div role="list" aria-label="Songs list">
        {songs.map((song) => (
          <SongItem 
            key={song.id}
            onClick={() => currentSong?.id === song.id ? togglePlay() : playSong(song)}
            style={{
              backgroundColor: currentSong?.id === song.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent'
            }}
            role="listitem"
            aria-current={currentSong?.id === song.id ? 'true' : undefined}
          >
            <div className="song-info">
              <div className="image-container">
                <div className="play-button">
                  {currentSong?.id === song.id && isPlaying ? <FaPause size={14} /> : <FaPlay size={14} />}
                </div>
                <img src={song.cover} alt={`Album art for ${song.title}`} />
              </div>
              <div>
                <h4>{song.title}</h4>
                <p>{song.artist}</p>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <OptionsButton
                onClick={(e) => handleOptionsClick(e, song.id)}
                aria-label="More options"
              >
                <FaEllipsisH />
              </OptionsButton>
              
              {activeMenu === song.id && (
                <OptionsMenu>
                  <ul>
                    <li onClick={(e) => handleOptionSelect(e, 'playNext', song)}>
                      Play next
                    </li>
                    <li onClick={(e) => handleOptionSelect(e, 'addToQueue', song)}>
                      Add to queue
                    </li>
                    <li onClick={(e) => handleOptionSelect(e, 'addToPlaylist', song)}>
                      Add to playlist
                    </li>
                  </ul>
                </OptionsMenu>
              )}
            </div>
          </SongItem>
        ))}
      </div>
    </SongListContainer>
  );
}

export default Home; 