import React, { useState, useEffect } from 'react';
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

const ProgressContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #B3B3B3;
  font-size: 0.75rem;
`;

const ProgressBar = styled.div`
  flex: 1;
  height: 4px;
  background-color: #4D4D4D;
  border-radius: 2px;
  cursor: pointer;
  position: relative;

  &:hover {
    .progress-hover {
      background-color: #1DB954;
    }
  }
`;

const Progress = styled.div`
  height: 100%;
  background-color: #FFFFFF;
  border-radius: 2px;
  position: absolute;
  top: 0;
  left: 0;
  transition: width 0.1s linear;

  &.progress-hover {
    background-color: #B3B3B3;
  }
`;

function Player() {
  const { 
    currentSong, 
    isPlaying, 
    togglePlay, 
    nextSong, 
    previousSong, 
    setVolume,
    audioRef
  } = useMusic();
  const [volumeLevel, setVolumeLevel] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current;

      const handleTimeUpdate = () => {
        setCurrentTime(audio.currentTime);
      };

      const handleDurationChange = () => {
        setDuration(audio.duration);
      };

      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('durationchange', handleDurationChange);

      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('durationchange', handleDurationChange);
      };
    }
  }, []);

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const progressBar = e.currentTarget;
      const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
      const percentageClicked = clickPosition / progressBar.offsetWidth;
      const newTime = percentageClicked * duration;
      
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolumeLevel(newVolume);
    setVolume(newVolume);
  };

  return (
    <PlayerContainer role="region" aria-label="Music player">
      <TrackInfo>
        {currentSong && (
          <>
            <img src={currentSong.cover} alt={`Album art for ${currentSong.title}`} />
            <div className="track-details">
              <h4>{currentSong.title}</h4>
              <p>{currentSong.artist}</p>
            </div>
          </>
        )}
      </TrackInfo>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '40%' }}>
        <PlaybackControls>
          <button 
            onClick={previousSong}
            aria-label="Previous song"
          >
            <FaStepBackward size={14} />
          </button>
          <button 
            className="play-pause" 
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <FaPause size={16} /> : <FaPlay size={16} />}
          </button>
          <button 
            onClick={nextSong}
            aria-label="Next song"
          >
            <FaStepForward size={14} />
          </button>
        </PlaybackControls>
        
        <ProgressContainer>
          <span>{formatTime(currentTime)}</span>
          <ProgressBar onClick={handleProgressClick}>
            <Progress 
              className="progress-hover"
              style={{ width: `${(currentTime / duration) * 100}%` }} 
            />
          </ProgressBar>
          <span>{formatTime(duration)}</span>
        </ProgressContainer>
      </div>

      <VolumeControls>
        <button
          onClick={() => setVolume(volumeLevel === 0 ? 1 : 0)}
          aria-label={volumeLevel === 0 ? "Unmute" : "Mute"}
        >
          {volumeLevel === 0 ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volumeLevel}
          onChange={handleVolumeChange}
          aria-label="Volume control"
        />
      </VolumeControls>
    </PlayerContainer>
  );
}

export default Player; 