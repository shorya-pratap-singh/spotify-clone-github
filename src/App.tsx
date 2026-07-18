import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.tsx';
import Player from './components/Player.tsx';
import Home from './pages/Home.tsx';
import Search from './pages/Search.tsx';
import Library from './pages/Library.tsx';
import { MusicProvider } from './context/MusicContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { ThemeSwitcher } from './components/ThemeSwitcher.tsx';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <MusicProvider>
        <Router>
          <div className="app">
            <ThemeSwitcher />
            <Sidebar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/library" element={<Library />} />
              </Routes>
            </main>
            <Player />
          </div>
        </Router>
      </MusicProvider>
    </ThemeProvider>
  );
}

export default App; 