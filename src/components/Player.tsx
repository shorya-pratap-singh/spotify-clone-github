import React, { useState } from 'react';
import styled from 'styled-components';
import { useMusic } from '../context/MusicContext.tsx';
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

const PlayerContainer = styled.div`
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 90px;
  background-color: #181818;
  border-top: 1px solid #282828;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TrackInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  width: 30%;

  img {
    width: 56px;
    height: 56px;
    border-radius: 4px;
  }

  .track-details {
    h4 {
      margin: 0;
      font-size: 0.875rem;
    }
    p {
      margin: 4px 0 0;
      font-size: 0.75rem;
      color: #b3b3b3;
    }
  }
`;

const PlaybackControls = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  width: 40%;
  justify-content: center;

  button {
    background: none;
    border: none;
    color: #ffffff;
    cursor: pointer;
    padding: 0;

    &:hover {
      transform: scale(1.1);
    }
  }

  .play-pause {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #ffffff;
    color: #000000;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const VolumeControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 30%;
  justify-content: flex-end;

  input {
    width: 100px;
  }
`;

function Player() {
  const { currentSong, isPlaying, togglePlay, nextSong, previousSong, setVolume } = useMusic();
  const [volumeLevel, setVolumeLevel] = useState(1);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolumeLevel(newVolume);
    setVolume(newVolume);
  };

  return (
    <PlayerContainer>
      <TrackInfo>
        {currentSong && (
          <>
            <img src={currentSong.cover} alt={currentSong.title} />
            <div className="track-details">
              <h4>{currentSong.title}</h4>
              <p>{currentSong.artist}</p>
            </div>
          </>
        )}
      </TrackInfo>
      
      <PlaybackControls>
        <button onClick={previousSong}>
          <FaStepBackward size={14} />
        </button>
        <button className="play-pause" onClick={togglePlay}>
          {isPlaying ? <FaPause size={16} /> : <FaPlay size={16} />}
        </button>
        <button onClick={nextSong}>
          <FaStepForward size={14} />
        </button>
      </PlaybackControls>

      <VolumeControls>
        {volumeLevel === 0 ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volumeLevel}
          onChange={handleVolumeChange}
        />
      </VolumeControls>
    </PlayerContainer>
  );
}

export default Player; 