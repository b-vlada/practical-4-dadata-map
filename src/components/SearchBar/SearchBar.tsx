import { useState, useEffect } from 'react';
import { searchAddress } from '../../services/dadata';
import type { AddressSuggestion } from '../../types';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onAddressSelect: (lat: number, lon: number, address: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onAddressSelect }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.length > 2) {
        searchAddress(query).then(setSuggestions);
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSuggestionClick = (suggestion: AddressSuggestion) => {
    const lat = parseFloat(suggestion.data.geo_lat || '0');
    const lon = parseFloat(suggestion.data.geo_lon || '0');
    onAddressSelect(lat, lon, suggestion.value);
    setQuery(suggestion.value);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const handleSearch = () => {
    if (suggestions.length > 0) {
      handleSuggestionClick(suggestions[0]);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className={styles.searchContainer}>
        <input
          type="text"
          className={styles.input}
          placeholder="Введите адрес"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
        />
        <button className={styles.button} onClick={handleSearch}>
          Поиск
        </button>
      </div>
      
      {showSuggestions && suggestions.length > 0 && (
        <div className={styles.suggestions}>
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={styles.suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion.value}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};