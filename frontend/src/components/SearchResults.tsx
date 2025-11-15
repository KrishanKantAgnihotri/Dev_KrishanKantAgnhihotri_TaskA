import type { SearchResponse } from '../types';
import { HiBookOpen } from 'react-icons/hi';
import { FiSearch, FiFileText, FiChevronDown } from 'react-icons/fi';
import './SearchResults.css';

interface SearchResultsProps {
  results: SearchResponse | null;
  loading: boolean;
}
// SearchResults component
function SearchResults({ results, loading }: SearchResultsProps) {
  // Loading state
  if (loading) {
    return (
      <div className="results-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Searching...</p>
        </div>
      </div>
    );
  }

  // No search performed yet
  if (!results) {
    return (
      <div className="results-container">
        <div className="empty-state">
          <div className="empty-icon">
            <HiBookOpen />
          </div>
          <h3>Start Your Search</h3>
          <p>Enter a keyword or question to search our FAQ database</p>
        </div>
      </div>
    );
  }

  // No results found
  if (results.results.length === 0) {
    return (
      <div className="results-container">
        <div className="empty-state">
          <div className="empty-icon">
            <FiSearch />
          </div>
          <h3>No Results Found</h3>
          <p>{results.message || 'Try different keywords or rephrase your query'}</p>
        </div>
      </div>
    );
  }

  // Display results
  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Search Results</h2>
        <span className="results-count">
          {results.results.length} result{results.results.length > 1 ? 's' : ''}
        </span>
      </div>

      {results.summary && (
        <div className="summary-box">
          <h3>
            <FiFileText className="summary-icon" />
            Summary
          </h3>
          <p>{results.summary}</p>
          {results.sources && results.sources.length > 0 && (
            <p className="sources">
              <strong>Sources:</strong> FAQ IDs [{results.sources.join(', ')}]
            </p>
          )}
        </div>
      )}

      <div className="results-list">
        {results.results.map((result) => (
          <div key={result.id} className="result-card">
            <div className="result-header">
              <h3 className="result-title">{result.title}</h3>
              <span className="result-id">ID: {result.id}</span>
            </div>
            <p className="result-snippet">{result.snippet}</p>
            <details className="result-details">
              <summary>
                <FiChevronDown className="chevron-icon" />
                Read full answer
              </summary>
              <p className="result-body">{result.body}</p>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;

