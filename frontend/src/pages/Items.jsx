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

  if (loading && !items.length) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">Discover Your Dream Property</h1>
          <div className="max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search properties..."
              value={searchQuery}
              onChange={handleSearch}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </div>
        </div>

        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors shadow-md"
          >
            Previous
          </button>
          <span className="px-4 py-2 bg-white rounded-lg shadow-md text-gray-700">
            Page {currentPage + 1}
          </span>
          <button
            onClick={nextPage}
            disabled={items.length < pageSize}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors shadow-md"
          >
            Next
          </button>
        </div>

        {loading && (
          <div className="flex justify-center mb-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2 text-gray-800">{item.name}</h2>
                <p className="text-gray-600 mb-2">Category: {item.category}</p>
                <p className="text-2xl font-bold text-green-600 mb-4">${item.price.toLocaleString()}</p>
                <Link
                  to={`/items/${item.id}`}
                  className="inline-block w-full text-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Items;