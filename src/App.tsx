import { useState } from 'react';
import type { GitHubUser } from './types/github';
import { fetchGitHubUser } from './services/githubApi';
import styles from './App.module.css';

function App() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (username: string) => {
    if (!username.trim()) return;

    setLoading(true);
    setError(null);
    setUser(null);

    try {
      const data = await fetchGitHubUser(username);
      setUser(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocorreu um erro.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.container}>
      <div>
        <h1>GitHub Profile Search</h1>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button onClick={() => handleSearch('cgabrieu')}>
            Testar sucesso
          </button>
          <button onClick={() => handleSearch('usuario-nao-existe-12345')}>
            Testar erro
          </button>
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        {loading && <p>Carregando...</p>}

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {user && (
          <div
            style={{
              border: '1px solid gray',
              padding: '16px',
              borderRadius: '8px',
            }}
          >
            <img
              src={user.avatar_url}
              alt={`Avatar de ${user.login}`}
              width={100}
              style={{ borderRadius: '50%' }}
            />
            <h2>{user.name || user.login}</h2>
            <p>{user.bio || 'Este usuário não possui bio.'}</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
