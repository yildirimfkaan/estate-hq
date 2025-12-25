import React, { createContext, useCallback, useContext, useState } from 'react';
import { apiConfig } from '../config/appConfig';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = useCallback(async (params = {}, signal) => {
    setLoading(true);
    try {
      let url = apiConfig.baseUrl + '/items';
      const queryParams = [];
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== '') {
          queryParams.push(`${key}=${encodeURIComponent(params[key])}`);
        }
      });
      if (queryParams.length > 0) {
        url += '?' + queryParams.join('&');
      }
      const res = await fetch(url, { signal });
      if (!res.ok) throw new Error('Failed to fetch');
      const json = await res.json();
      setItems(json);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, loading, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);