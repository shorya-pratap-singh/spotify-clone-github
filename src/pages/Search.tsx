import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useMusic } from '../context/MusicContext.tsx';
import { FaSearch, FaPlay, FaPause } from 'react-icons/fa';

const SearchContainer = styled.div`
  padding: 20px;
`;

const SearchInput = styled.div`
  position: relative;
  margin-bottom: 24px;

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
`;

const ResultsContainer = styled.div`
  margin-top: 20px;
`;

const SongItem = styled.div`
  display: flex;
  align-items: center;
  padding: 10px;
  gap: 15px;
  cursor: pointer;
  transition: background-color 0.2s;
  position: relative;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  img {
    width: 40px;
    height: 40px;
    border-radius: 4px;
  }

  .play-button {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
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
              <div>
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