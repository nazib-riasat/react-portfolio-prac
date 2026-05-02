import { useState } from 'react';
import Badge from '../components/Badge';
import Alert from '../components/Alert';
import './Food.css';

const FOOD_ITEMS = [
  { id: 1, name: 'Juicy Steak', img: 'steak.jpg', desc: 'Grilled to perfection with sautéed mushrooms, herb butter, and seasonal vegetables.', badge: 'Favorite', badgeColor: 'red', cuisine: 'Western', rating: 5 },
  { id: 2, name: 'Creamy Cheese Lobster', img: 'lobster.jpg', desc: 'Fresh Atlantic lobster baked with a rich cheese sauce and served with golden fries.', badge: 'Premium', badgeColor: 'gold', cuisine: 'Seafood', rating: 5 },
  { id: 3, name: 'Beef Nori Tacos', img: 'tacos.jpg', desc: 'A unique Japanese-Mexican fusion — crispy nori-wrapped beef with a spicy teriyaki glaze.', badge: 'Unique', badgeColor: 'green', cuisine: 'Fusion', rating: 4 },
  { id: 4, name: 'Classic Poutine', img: 'poutine.jpg', desc: 'Crispy fries topped with cheese curds and rich, savory gravy. A Canadian classic.', badge: 'Comfort', badgeColor: 'blue', cuisine: 'Canadian', rating: 4 },
];

function StarRating({ rating, onRate }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="stars">
      {[1,2,3,4,5].map(n => (
        <button
          key={n}
          className={`star ${n <= (hovered || rating) ? 'filled' : ''}`}
          onMouseEnter={() => onRate && setHovered(n)}
          onMouseLeave={() => onRate && setHovered(0)}
          onClick={() => onRate?.(n)}
          aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function FoodCard({ item, userRating, onRate }) {
  const [showAlert, setShowAlert] = useState(false);

  const handleRate = (n) => {
    onRate(item.id, n);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };

  return (
    <div className="food-card card animate-fade-in-up">
      <div className="food-img-wrap">
        <img src={item.img} alt={item.name} className="food-img" />
        <div className="food-badges">
          <Badge color={item.badgeColor}>{item.badge}</Badge>
          <Badge color="gray">{item.cuisine}</Badge>
        </div>
      </div>
      <div className="food-body">
        <h3 className="food-name">{item.name}</h3>
        <p className="food-desc">{item.desc}</p>
        <div className="food-rating-row">
          <div>
            <span className="rating-label">My Rating</span>
            <StarRating rating={item.rating} />
          </div>
          <div>
            <span className="rating-label">Your Rating</span>
            <StarRating rating={userRating || 0} onRate={handleRate} />
          </div>
        </div>
        {showAlert && (
          <div className="alert alert-success" style={{ padding: '0.5rem 0.75rem', fontSize: '0.82rem', marginBottom: 0, marginTop: '0.5rem' }}>
            ✅ Thanks for rating!
          </div>
        )}
      </div>
    </div>
  );
}

export default function Food() {
  const [userRatings, setUserRatings] = useState({});
  const [filter, setFilter] = useState('All');

  const CUISINES = ['All', ...new Set(FOOD_ITEMS.map(f => f.cuisine))];

  const filtered = filter === 'All' ? FOOD_ITEMS : FOOD_ITEMS.filter(f => f.cuisine === filter);

  const handleRate = (id, rating) => {
    setUserRatings(prev => ({ ...prev, [id]: rating }));
  };

  return (
    <div className="food-page">
      <div className="food-header">
        <div className="container">
          <h1 className="section-title animate-fade-in-up">Foodie Adventures</h1>
          <p className="section-subtitle animate-fade-in-up delay-1">Exploring the best flavors one bite at a time</p>
        </div>
      </div>

      <div className="container food-body">
        <div className="food-filters animate-fade-in-up">
          {CUISINES.map(c => (
            <button
              key={c}
              className={`filter-btn ${filter === c ? 'active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
          <span className="food-count">{filtered.length} picks</span>
        </div>

        <div className="food-grid">
          {filtered.map((item, i) => (
            <div key={item.id} className={`delay-${i % 4}`}>
              <FoodCard item={item} userRating={userRatings[item.id]} onRate={handleRate} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
