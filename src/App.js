import React from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import { folderStructure } from './data';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1># superbundlelayout</h1>
      </header>
      <div className="app-container">
        <Sidebar items={folderStructure.sidebar} />
        <MainContent data={folderStructure.mainContent} />
      </div>
      <footer className="app-footer">
        <p>Developer Internship Task 2 - Future Interns</p>
      </footer>
    </div>
  );
}

export default App;