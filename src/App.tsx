import { useState } from 'react';
import { SearchBar } from './components/SearchBar/SearchBar';
import { Map } from './components/Map/Map';
import styles from './App.module.css';

function App() {
  const [mapCenter, setMapCenter] = useState<[number, number]>([55.751244, 37.618423]);
  const [address, setAddress] = useState('');

  const handleAddressSelect = (lat: number, lon: number, addr: string) => {
    setMapCenter([lat, lon]);
    setAddress(addr);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>🗺️ Поиск адресов на карте</h1>
        <p className={styles.subtitle}>
          Введите адрес для поиска и отображения на карте
        </p>
      </header>
      
      <div className={styles.content}>
        <SearchBar onAddressSelect={handleAddressSelect} />
        <Map center={mapCenter} address={address} />
      </div>
    </div>
  );
}

export default App;