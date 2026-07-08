import { useState, type FormEvent } from 'react';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSearch: (username: string) => void | Promise<void>;
  isLoading?: boolean;
}

function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [username, setUsername] = useState('');

  const isSubmitDisabled = isLoading || !username.trim();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitDisabled) {
      return;
    }

    onSearch(username);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Digite aqui o que você procura"
        autoComplete="off"
      />

      <button
        className={styles.button}
        type="submit"
        disabled={isSubmitDisabled}
        aria-label="Buscar perfil"
      >
        →
      </button>
    </form>
  );
}

export default SearchBar;
