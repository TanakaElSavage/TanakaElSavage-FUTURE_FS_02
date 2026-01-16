import React from 'react';
import { FaDesktop, FaFolder, FaImage, FaGamepad, FaMusic, FaVideo, 
         FaNetworkWired, FaHdd, FaUsb, FaChevronRight } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = ({ items }) => {
  const getIcon = (type, name) => {
    switch(type) {
      case 'desktop': return <FaDesktop />;
      case 'image': return <FaImage />;
      case 'game': return <FaGamepad />;
      case 'music': return <FaMusic />;
      case 'video': return <FaVideo />;
      case 'pc': return <FaDesktop />;
      case 'network': return <FaNetworkWired />;
      case 'drive': 
        if(name.includes('C:')) return <FaHdd />;
        return <FaUsb />;
      default: return <FaFolder />;
    }
  };

  const renderItem = (item, index) => (
    <div key={index} className={`sidebar-item ${item.active ? 'active' : ''}`}>
      <span className="sidebar-icon">{getIcon(item.icon, item.name)}</span>
      <span className="sidebar-name">{item.name}</span>
      {item.children && <FaChevronRight className="sidebar-chevron" />}
    </div>
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>Navigation</h3>
      </div>
      <div className="sidebar-items">
        {items.map((item, index) => (
          <React.Fragment key={index}>
            {renderItem(item, index)}
            {item.children && item.expanded && (
              <div className="sidebar-children">
                {item.children.map((child, childIndex) => (
                  <div key={childIndex} className="sidebar-item child">
                    <span className="sidebar-icon">{getIcon(child.icon, child.name)}</span>
                    <span className="sidebar-name">{child.name}</span>
                    <span className="sidebar-size">{child.free} free of {child.size}</span>
                  </div>
                ))}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;