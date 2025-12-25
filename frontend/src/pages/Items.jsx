import React, { useEffect, useState } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

function Items() {
  const { items, loading, fetchItems } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const pageSize = 20;

  console.log('Items component rendering', { items, loading, searchQuery, currentPage });

  useEffect(() => {
    const controller = new AbortController();
    fetchItems({ limit: pageSize, offset: currentPage * pageSize, q: searchQuery }, controller.signal).catch(err => {
      if (err.name !== 'AbortError') console.error(err);
    });
    return () => controller.abort();
  }, [fetchItems, searchQuery, currentPage]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(0);
  };

  const nextPage = () => setCurrentPage(prev => prev + 1);
  const prevPage = () => setCurrentPage(prev => Math.max(0, prev - 1));

  const Row = ({ index, style }) => (
    <div style={style}>
      <li key={items[index].id}>
        <Link to={'/items/' + items[index].id}>{items[index].name}</Link>
      </li>
    </div>
  );

  if (loading && !items.length) return <p>Loading...</p>;

  return (
    <div>
      <input
        type="text"
        placeholder="Search items..."
        value={searchQuery}
        onChange={handleSearch}
      />
      <button onClick={prevPage} disabled={currentPage === 0}>Previous</button>
      <button onClick={nextPage} disabled={items.length < pageSize}>Next</button>
      {loading && <p>Loading...</p>}
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <Link to={'/items/' + item.id}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Items;