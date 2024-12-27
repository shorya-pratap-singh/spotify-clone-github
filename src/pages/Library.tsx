import React from 'react';
import styled from 'styled-components';

const LibraryContainer = styled.div`
  h1 {
    font-size: 2rem;
    margin-bottom: 24px;
  }
`;

const LibraryTabs = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: ${props => props.active ? '#282828' : 'transparent'};
  border: none;
  color: ${props => props.active ? '#ffffff' : '#b3b3b3'};
  padding: 8px 16px;
  border-radius: 500px;
  cursor: pointer;
  font-size: 0.875rem;

  &:hover {
    color: #ffffff;
  }
`;

function Library() {
  return (
    <LibraryContainer>
      <h1>Your Library</h1>
      <LibraryTabs>
        <Tab active>Playlists</Tab>
        <Tab>Podcasts</Tab>
        <Tab>Artists</Tab>
        <Tab>Albums</Tab>
      </LibraryTabs>
    </LibraryContainer>
  );
}

export default Library; 