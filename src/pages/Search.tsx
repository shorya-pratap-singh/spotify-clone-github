import React from 'react';
import styled from 'styled-components';

const SearchContainer = styled.div`
  h1 {
    font-size: 2rem;
    margin-bottom: 24px;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 400px;
  padding: 12px 16px;
  border-radius: 500px;
  border: none;
  background: #ffffff;
  font-size: 1rem;
  margin-bottom: 32px;

  &:focus {
    outline: none;
  }
`;

function Search() {
  return (
    <SearchContainer>
      <h1>Search</h1>
      <SearchInput 
        type="text" 
        placeholder="What do you want to listen to?"
      />
    </SearchContainer>
  );
}

export default Search; 