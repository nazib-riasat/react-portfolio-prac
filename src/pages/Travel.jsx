import { useState } from 'react';
import Button from '../components/Button';
import Badge from '../components/Badge';
import './Travel.css';

const DESTINATIONS = [
  {
    id: 'sylhet',
    name: 'Sylhet',
    tagline: 'Land of Tea Gardens',
    badge: 'Nature',
    badgeColor: 'green',
    images: [
      { src: 'sylhet2.jpg', caption: 'Tea Garden View', desc: 'Misty tea gardens stretching to the horizon.' },
      { src: 'sylhet1.jpg', caption: 'Rainy Landscape', desc: 'Nature in its most refreshing, misty state.' },
    ],
    description: 'Sylhet is the tea capital of Bangladesh — rolling hills blanketed in green tea gardens, alive with mist and birdsong. Walking through those rows of trimmed tea bushes, with clouds touching the treetops, felt like stepping into another world.',
    highlights: ['Tea Gardens', 'Ratargul Swamp Forest', 'Jaflong Waterfalls', 'Lalakhal River'],
  },
  {
    id: 'coxbazar',
    name: "Cox's Bazar",
    tagline: "World's Longest Natural Sea Beach",
    badge: 'Beach',
    badgeColor: 'blue',
    images: [
      { src: 'cox1.jpg', caption: 'Eternal Sea', desc: 'The vast horizon of the longest natural beach.' },
      { src: 'cox2.jpg', caption: 'Golden Sunset', desc: 'Sunsets that paint the world in gold and amber.' },
    ],
    description: "Cox's Bazar is 120 km of uninterrupted coastline — the longest natural sandy sea beach in the world. Watching the sun melt into the Bay of Bengal, its reflection dancing on the wet sand, is something that stays with you forever.",
    highlights: ['120km Beach', 'Himchari Waterfall', 'Inani Beach', 'Seafood Markets'],
  },
  {
    id: 'bandarban',
    name: 'Bandarban',
    tagline: 'Hills Touching the Clouds',
    badge: 'Mountains',
    badgeColor: 'purple',
    images: [
      { src: 'bandarband1.jpg', caption: 'Nilachol View', desc: 'Clouds touching the green rolling hills.' },
      { src: 'bandarband2.jpg', caption: 'Nilgiri Heights', desc: 'Breath-taking views from the highest peak.' },
    ],
    description: "Bandarban is where Bangladesh meets the sky. The Chittagong Hill Tracts rise dramatically, with tribal villages, cascading waterfalls, and peaks that pierce the clouds. The night skies here are unlike anything you'll see in the city.",
    highlights: ['Nilgiri Peak', 'Nilachol', 'Boga Lake', 'Golden Temple'],
  },
];

function Carousel({ images }) {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent(i => (i - 1 + images.length) % images.length);
  const next = () => setCurrent(i => (i + 1) % images.length);

  return (
    <div className="carousel">
      <div className="carousel-track">
        <img src={images[current].src} alt={images[current].caption} className="carousel-img" />
        <div className="carousel-caption">
          <strong>{images[current].caption}</strong>
          <span>{images[current].desc}</span>
        </div>
      </div>
      <button className="carousel-btn prev" onClick={prev}>‹</button>
      <button className="carousel-btn next" onClick={next}>›</button>
      <div className="carousel-dots">
        {images.map((_, i) => (
          <button key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </div>
  );
}

function DestinationCard({ dest, expanded, onToggle }) {
  return (
    <div className="destination-card card animate-fade-in-up">
      <div className="dest-preview" onClick={onToggle}>
        <img src={dest.images[0].src} alt={dest.name} className="dest-thumb" />
        <div className="dest-overlay">
          <Badge color={dest.badgeColor}>{dest.badge}</Badge>
          <h3 className="dest-name">{dest.name}</h3>
          <p className="dest-tagline">{dest.tagline}</p>
          <Button variant="gold" size="sm" onClick={onToggle}>
            {expanded ? 'Hide Details ▲' : 'Explore ▼'}
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="dest-details animate-fade-in-up">
          <Carousel images={dest.images} />
          <div className="dest-info">
            <p>{dest.description}</p>
            <div className="dest-highlights">
              <strong>Highlights:</strong>
              <div className="highlights-list">
                {dest.highlights.map(h => <Badge key={h} color="gray">📍 {h}</Badge>)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Travel() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleDestination = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <div className="travel-page">
      <div className="travel-header">
        <div className="container">
          <h1 className="section-title animate-fade-in-up">My Favorite Places</h1>
          <p className="section-subtitle animate-fade-in-up delay-1">Exploring the beauty of Bangladesh — nature, culture, and hidden gems</p>
        </div>
      </div>

      <div className="container travel-body">
        <div className="destinations-list">
          {DESTINATIONS.map((dest, i) => (
            <div key={dest.id} className={`animate-fade-in-up delay-${i + 1}`}>
              <DestinationCard
                dest={dest}
                expanded={expandedId === dest.id}
                onToggle={() => toggleDestination(dest.id)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
