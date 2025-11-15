import { useState, FormEvent } from 'react';
import { FiSearch } from 'react-icons/fi';
import './SearchBar.css';

// Props for SearchBar component
interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

// SearchBar component
function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query);
    }
  };
// Render search bar form
  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="search-input"
        placeholder="Search FAQs... (e.g., trust badges, form, funnel)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={isLoading}
      />
      <button 
        type="button"
        className="search-button"
        disabled={isLoading || !query.trim()}
        onClick={handleButtonClick}
      >
        <FiSearch className="search-icon" />
        <span>{isLoading ? 'Searching...' : 'Search'}</span>
      </button>
    </form>
  );
}

export default SearchBar;

