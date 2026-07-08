import { useState } from 'react';
import searchIcon from '../../assets/search-icon.svg';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSearch: (username: string) => void;
  isLoading?: boolean;
}

function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [username, setUsername] = useState('');

  const isDisabled = isLoading || !username.trim();

  const handleSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isDisabled) return;

    onSearch(username.trim());
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Digite um usuário do Github"
        autoComplete="off"
      />
      <button
        className={`${styles.button} ${isDisabled ? styles.disabled : ''}`}
        type="submit"
        disabled={isDisabled}
        aria-label="Buscar perfil"
      >
        <img src={searchIcon} alt="" width={20} height={20} />
      </button>
    </form>
  );
}

export default SearchBar;
