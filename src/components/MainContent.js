import React from 'react';
import { FaFolder, FaCopy, FaClock, FaTachometerAlt } from 'react-icons/fa';
import ProgressBar from './ProgressBar';
import './MainContent.css';

const MainContent = ({ data }) => {
  const { currentLocation, files, copyOperation } = data;

  return (
    <div className="main-content">
      <div className="location-bar">
        <span>{currentLocation}</span>
      </div>

      <div className="files-table">
        <div className="table-header">
          <div className="col-name">Name</div>
          <div className="col-date">Date modified</div>
          <div className="col-type">Type</div>
          <div className="col-size">Size</div>
        </div>
        
        {files.map((file, index) => (
          <div key={index} className={`file-row ${file.active ? 'active' : ''}`}>
            <div className="col-name">
              <FaFolder className="file-icon" />
              <span>{file.name}</span>
            </div>
            <div className="col-date">{file.date}</div>
            <div className="col-type">File folder</div>
            <div className="col-size">{file.size}</div>
          </div>
        ))}
      </div>

      <div className="copy-operation">
        <div className="copy-header">
          <FaCopy className="copy-icon" />
          <span>Copying {copyOperation.totalItems} items from {copyOperation.source} to {copyOperation.destination}</span>
        </div>
        
        <div className="progress-section">
          <div className="progress-info">
            <span>{copyOperation.progress}% complete</span>
            <ProgressBar progress={copyOperation.progress} />
          </div>
          
          <div className="speed-info">
            <FaTachometerAlt className="speed-icon" />
            <span>Speed: {copyOperation.speed}</span>
          </div>
        </div>

        <div className="current-file">
          <div className="file-name">
            <strong>Name:</strong> {copyOperation.currentFile}
          </div>
          <div className="time-remaining">
            <FaClock className="clock-icon" />
            <span>Time remaining: {copyOperation.timeRemaining}</span>
          </div>
          <div className="items-remaining">
            <strong>Items remaining:</strong> {copyOperation.itemsRemaining} ({copyOperation.sizeRemaining})
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;