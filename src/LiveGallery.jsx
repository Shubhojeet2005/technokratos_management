// components/LiveGallery.jsx
import React, { useState } from 'react';
import './LiveGallery.css';

const images = [
  { src: require('../assets/bugbusters.png'), title: 'Bug Busters Event' },
  { src: require('../assets/byteburst.png'), title: 'Byte Burst Competition' },
  { src: require('../assets/Cse-3.png'), title: 'CSSE Department' },
  { src: require('../assets/debate.png'), title: 'Debate Competition' },
  { src: require('../assets/Ds-sir.png'), title: 'Faculty Interaction' },
  { src: require('../assets/extempore.png'), title: 'Extempore Event' },
  { src: require('../assets/GD.png'), title: 'Group Discussion' },
  { src: require('../assets/leader.png'), title: 'Leadership Workshop' },
  { src: require('../assets/Mca-selection.png'), title: 'MCA Selections' },
  { src: require('../assets/pic-1.png'), title: 'Campus Activity' },
  { src: require('../assets/pic-2.png'), title: 'Technical Workshop' },
  { src: require('../assets/pic-3.png'), title: 'Student Interaction' },
  { src: require('../assets/pic4.png'), title: 'College Event' },
  { src: require('../assets/pic5.png'), title: 'Guest Lecture' },
  { src: require('../assets/pic6.png'), title: 'Seminar Session' },
  { src: require('../assets/pic7.png'), title: 'Team Building' },
  { src: require('../assets/pic8.png'), title: 'Award Ceremony' },
  { src: require('../assets/pic9.png'), title: 'Cultural Event' },
  { src: require('../assets/popja.png'), title: 'POPJA Event' },
  { src: require('../assets/techno-celeb.png'), title: 'Tech Celebration' }
];

const LiveGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.title.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="gallery-container">
      <h1>Live Gallery</h1>
      <p className="gallery-subtitle">Capturing our best moments</p>
      
      <div className="filter-controls">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All Events
        </button>
        <button 
          className={filter === 'event' ? 'active' : ''}
          onClick={() => setFilter('event')}
        >
          Events
        </button>
        <button 
          className={filter === 'workshop' ? 'active' : ''}
          onClick={() => setFilter('workshop')}
        >
          Workshops
        </button>
      </div>

      <div className="gallery-grid">
        {filteredImages.map((image, index) => (
          <div 
            key={index} 
            className="gallery-item"
            onClick={() => setSelectedImage(image)}
          >
            <img 
              src={image.src} 
              alt={image.title}
              loading="lazy"
            />
            <div className="image-overlay">
              <p>{image.title}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
            <button 
              className="close-modal"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveGallery;