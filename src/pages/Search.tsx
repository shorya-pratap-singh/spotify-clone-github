import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useMusic } from '../context/MusicContext.tsx';
import { FaSearch, FaPlay, FaPause } from 'react-icons/fa';

const SearchContainer = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const SearchInput = styled.div`
  position: relative;
  margin-bottom: 24px;
  max-width: 600px;
  margin: 0 auto 24px;

  input {
    width: 100%;
    padding: 12px 40px;
    background-color: #242424;
    border: none;
    border-radius: 4px;
    color: white;
    font-size: 14px;

    &:focus {
      outline: none;
      background-color: #2a2a2a;
    }
  }

  .search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #b3b3b3;
  }

  @media (max-width: 480px) {
    input {
      padding: 10px 36px;
      font-size: 13px;
    }
  }
`;

const ResultsContainer = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const SongItem = styled.div`
  display: flex;
  align-items: center;
  padding: 16px;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }

  img {
    width: 48px;
    height: 48px;
    border-radius: 4px;
    object-fit: cover;
  }

  .song-details {
    flex: 1;
    h4 {
      margin: 0;
      font-size: 16px;
      color: #fff;
    }
    p {
      margin: 4px 0 0;
      font-size: 14px;
      color: #b3b3b3;
    }
  }

  @media (max-width: 480px) {
    padding: 12px;
    
    img {
      width: 40px;
      height: 40px;
    }

    .song-details {
      h4 { font-size: 14px; }
      p { font-size: 12px; }
    }
  }
`;

const NoResults = styled.div`
  text-align: center;
  color: #b3b3b3;
  margin-top: 40px;
`;

function Search() {
  const { songs, playSong, currentSong, isPlaying, togglePlay } = useMusic();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(songs);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults(songs);
      return;
    }

    const filteredSongs = songs.filter(song => 
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    setSearchResults(filteredSongs);
  }, [searchTerm, songs]);

  return (
    <SearchContainer>
      <SearchInput>
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="What do you want to listen to?"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchInput>

      <ResultsContainer>
        {searchResults.length > 0 ? (
          searchResults.map((song) => (
            <SongItem 
              key={song.id}
              onClick={() => currentSong?.id === song.id ? togglePlay() : playSong(song)}
              role="listitem"
              aria-current={currentSong?.id === song.id ? 'true' : undefined}
            >
              <img src={song.cover} alt={`Album art for ${song.title}`} />
              <div className="song-details">
                <h4>{song.title}</h4>
                <p>{song.artist}</p>
              </div>
              <div className="play-button">
                {currentSong?.id === song.id && isPlaying ? 
                  <FaPause size={14} /> : 
                  <FaPlay size={14} />
                }
              </div>
            </SongItem>
          ))
        ) : (
          <NoResults>
            <h2>No results found for "{searchTerm}"</h2>
            <p>Please try again with a different search term</p>
          </NoResults>
        )}
      </ResultsContainer>
    </SearchContainer>
  );
}

export default Search; 