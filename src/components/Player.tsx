import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useMusic } from '../context/MusicContext.tsx';
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

const PlayerContainer = styled.div`
  grid-area: player;
  background-color: var(--player-bg);
  border-top: 1px solid var(--border);
  padding: 16px 24px;
  color: var(--text);
  display: flex;
  align-items: center;
  justify-content: space-between;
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
  justify-content: center;
  gap: 24px;
  width: 100%;
  max-width: 200px;
  margin: 0 auto;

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

const VolumeButton = styled.button`
  background: none;
  border: none;
  color: #FFFFFF;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
  position: relative;

  &:hover {
    opacity: 0.8;
  }

  &.muted::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    background-color: #FFFFFF;
    transform: rotate(-45deg);
    transition: transform 0.2s ease;
    animation: strikeThrough 0.2s ease forwards;
  }

  @keyframes strikeThrough {
    from {
      transform: rotate(-45deg) scaleX(0);
    }
    to {
      transform: rotate(-45deg) scaleX(1);
    }
  }
`;

const VolumeControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  position: absolute;
  right: 24px;
  min-width: 150px;
`;

const CenterControls = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  flex: 1;
  max-width: 800px;
  margin: 0 auto;
  margin-right: 410px;
`;

const ProgressContainer = styled.div`
  width: 100%;
  max-width: 800px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 0.75rem;
  margin: 0 auto;
  padding: 0 20px;
`;

const TimePreview = styled.div`
  position: absolute;
  top: -25px;
  padding: 4px 6px;
  background-color: rgba(0, 0, 0, 0.7);
  border-radius: 4px;
  font-size: 12px;
  color: white;
  transform: translateX(-50%);
  pointer-events: none;
  display: none;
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
      transform: scaleY(1.5);
    }
    ${TimePreview} {
      display: block;
    }
  }

  &:hover::after {
    content: '';
    position: absolute;
    right: ${props => `calc(${100 - props.progress}% - 6px)`};
    top: -4px;
    width: 12px;
    height: 12px;
    background-color: #FFFFFF;
    border-radius: 50%;
    transition: opacity 0.2s;
  }
`;

const Progress = styled.div`
  height: 100%;
  background-color: #FFFFFF;
  border-radius: 2px;
  position: absolute;
  top: 0;
  left: 0;
  transition: all 0.1s linear;
  transform-origin: left;

  &.progress-hover {
    transition: all 0.2s ease;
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
  const [lastVolumeLevel, setLastVolumeLevel] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [previewTime, setPreviewTime] = useState(0);
  const [previewPosition, setPreviewPosition] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current;

      const handleTimeUpdate = () => {
        setCurrentTime(audio.currentTime);
      };

      const handleDurationChange = () => {
        setDuration(audio.duration || 0);
      };

      const handleLoadedMetadata = () => {
        setDuration(audio.duration || 0);
        setCurrentTime(audio.currentTime);
      };

      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('durationchange', handleDurationChange);
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);

      return () => {
        audio.removeEventListener('timeupdate', handleTimeUpdate);
        audio.removeEventListener('durationchange', handleDurationChange);
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, [audioRef]);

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

  const handleVolumeButtonClick = () => {
    if (volumeLevel === 0) {
      setVolumeLevel(lastVolumeLevel);
      setVolume(lastVolumeLevel);
    } else {
      setLastVolumeLevel(volumeLevel);
      setVolumeLevel(0);
      setVolume(0);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const position = e.clientX - rect.left;
    const percentage = position / progressBar.offsetWidth;
    const previewTimeValue = percentage * duration;
    
    setPreviewTime(previewTimeValue);
    setPreviewPosition(position);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleProgressClick(e);
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && audioRef.current) {
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
          const rect = progressBar.getBoundingClientRect();
          const position = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
          const percentage = position / rect.width;
          const newTime = percentage * duration;
          
          audioRef.current.currentTime = newTime;
          setCurrentTime(newTime);
        }
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, duration, audioRef]);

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
      
      <CenterControls>
        <PlaybackControls>
          <button onClick={previousSong} aria-label="Previous song">
            <FaStepBackward size={14} />
          </button>
          <button className="play-pause" onClick={togglePlay} aria-label={isPlaying ? "Pause" : "Play"}>
            {isPlaying ? <FaPause size={16} /> : <FaPlay size={16} />}
          </button>
          <button onClick={nextSong} aria-label="Next song">
            <FaStepForward size={14} />
          </button>
        </PlaybackControls>
        
        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <ProgressContainer>
            <span>{formatTime(currentTime)}</span>
            <ProgressBar 
              className="progress-bar"
              onClick={handleProgressClick}
              onMouseMove={handleMouseMove}
              onMouseDown={handleMouseDown}
              progress={(currentTime / duration) * 100}
            >
              <Progress 
                className="progress-hover"
                style={{ 
                  width: `${(currentTime / duration) * 100}%`,
                  transition: isDragging ? 'none' : 'width 0.1s linear'
                }} 
              />
              <TimePreview
                style={{
                  left: `${previewPosition}px`,
                  display: isDragging ? 'none' : undefined
                }}
              >
                {formatTime(previewTime)}
              </TimePreview>
            </ProgressBar>
            <span>{formatTime(duration)}</span>
          </ProgressContainer>
          
          <VolumeControls>
            <VolumeButton
              onClick={handleVolumeButtonClick}
              aria-label={volumeLevel === 0 ? "Unmute" : "Mute"}
              className={volumeLevel === 0 ? 'muted' : ''}
            >
              {volumeLevel === 0 ? <FaVolumeMute size={16} /> : <FaVolumeUp size={16} />}
            </VolumeButton>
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
        </div>
      </CenterControls>
    </PlayerContainer>
  );
}

export default Player; 