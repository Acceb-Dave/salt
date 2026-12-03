import { useEffect, useState } from 'react';

const MenuSection = () => {
  const [meal, setMeal] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('https://6b0b12daad1cde812114889e.mockapi.io/Meals')
      .then((response) => response.json())
      .then((data) => setMeal(data))
      .finally(() => setLoading(false));
  }, []);

  const normalizedSearch = search.trim().toLowerCase();
  const filteredMeals = meal.filter((item) =>
    [item.name, item.category].some((value) =>
      value?.toLowerCase().includes(normalizedSearch),
    ),
  );

  return (
    <section id="menu" className="menu">
      <div className="container menu__inner">
        <header className="menu__header">
          <div className="menu__heading">
            <span className="menu__eyebrow">Salt &amp; Ember · Fresh from our kitchen</span>
            <h1 className="menu__title">A little something delicious</h1>
          </div>
          <p className="menu__intro">
            Explore the menu, find a new favorite, and make room for one more bite.
          </p>
        </header>

        <div className="menu__controls">
          <div className="menu__selection">
            <h2>All Menu</h2>
            <span>
              {loading
                ? 'Loading...'
                : `${filteredMeals.length}${normalizedSearch ? ` of ${meal.length}` : ''} ${
                    filteredMeals.length === 1 ? 'dish' : 'dishes'
                  }`}
            </span>
          </div>
          <label className="menu__search">
            <span className="sr-only">Search menu</span>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.2 4.2" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search dishes..."
              aria-controls="menu-results"
            />
          </label>
        </div>

        {loading ? (
          <p className="menu__message">Loading the menu...</p>
        ) : filteredMeals.length > 0 ? (
          <ul className="menu__grid" id="menu-results">
            {filteredMeals.map((item) => (
              <li key={item.id} className="menu__card">
                <div className="menu__image-wrap">
                  <img
                    className="menu__image"
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                  />
                </div>
                <div className="menu__details">
                  <h3 className="menu__name">{item.name}</h3>
                  {item.category && (
                    <p className="menu__description">{item.category}</p>
                  )}
                  <p className="menu__price">
                    {Number(item.price).toLocaleString()}
                    <span> each</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="menu__message" role="status">
            No dishes found for “{search.trim()}”. Try another search.
          </p>
        )}
      </div>
    </section>
  );
};

export default MenuSection;

