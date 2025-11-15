import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { MdError } from 'react-icons/md';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import { searchFAQs } from './services/api';
import type { SearchResponse } from './types';
import './App.css';

function App() {
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await searchFAQs(query);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while searching');
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="header-icon">
            <FiSearch />
          </div>
          <h1>FAQ Search</h1>
          <p className="subtitle">Search our knowledge base for answers</p>
        </header>

        <SearchBar onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="error-message">
            <MdError className="error-icon" />
            <span>{error}</span>
          </div>
        )}

        <SearchResults 
          results={results} 
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;

