import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext.tsx';
import styled from 'styled-components';
import { FaPause, FaPlay, FaEllipsisH } from 'react-icons/fa';

const SongListContainer = styled.div`
  padding: 20px;
  overflow: hidden;
  display: grid;
  gap: 24px;
  
  h2 {
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 16px;
    color: #fff;
  }

  .songs-grid {
    display: grid;
    gap: 16px;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }
`;

const SongItem = styled.div`
  display: flex;
  align-items: center;
  padding: 16px 20px;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  backdrop-filter: blur(10px);
  overflow: visible;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }

  .song-info {
    display: flex;
    align-items: center;
    gap: 16px;
    flex: 1;
  }

  .image-container {
    position: relative;
    min-width: 48px;
    height: 48px;
    overflow: hidden;
    border-radius: 4px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }

  .song-details {
    h4 {
      font-size: 16px;
      font-weight: 600;
      margin: 0;
      color: #fff;
    }

    p {
      font-size: 14px;
      color: #b3b3b3;
      margin: 4px 0 0;
    }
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
  right: 20px;
  background-color: #282828;
  border-radius: 4px;
  padding: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  z-index: 10;
  min-width: 180px;
  
  top: 10px;
  transform: translateY(-100%);
  
  animation: dropDown 0.2s ease;
  transform-origin: top right;

  @keyframes dropDown {
    from {
      opacity: 0;
      transform: translateY(-100%) scaleY(0);
    }
    to {
      opacity: 1;
      transform: translateY(-100%) scaleY(1);
    }
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    padding: 12px 16px;
    font-size: 14px;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.2s;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    &:last-child {
      border-bottom: none;
    }

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }

  @media (max-width: 480px) {
    position: fixed;
    bottom: 70px;
    left: 50%;
    top: auto;
    transform: translateX(-50%);
    width: 90%;
    max-width: 300px;
  }
`;

function Home() {
  const { songs, playSong, currentSong, isPlaying, togglePlay, playNext } = useMusic();
  const [activeMenu, setActiveMenu] = useState<number | null>(null);

  const handleOptionsClick = (e: React.MouseEvent, songId: number) => {
    e.stopPropagation(); // Prevent song from playing when clicking options
    setActiveMenu(activeMenu === songId ? null : songId);
  };

  const handleOptionSelect = (e: React.MouseEvent, option: string, song: any) => {
    e.stopPropagation();
    switch (option) {
      case 'playNext':
        playNext(song);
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
      <h2>Your Music</h2>
      <div className="songs-grid" role="list" aria-label="Songs list">
        {songs.map((song) => (
          <SongItem 
            key={song.id}
            onClick={() => currentSong?.id === song.id ? togglePlay() : playSong(song)}
            style={{
              backgroundColor: currentSong?.id === song.id 
                ? 'rgba(255, 255, 255, 0.15)' 
                : undefined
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