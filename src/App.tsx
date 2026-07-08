import { useState } from 'react';
import Layout from './components/Layout/Layout';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import { fetchGitHubUser } from './services/githubApi';
import type { GitHubUser } from './types/github';

function getTheme(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('theme') === 'light' ? 'light' : 'dark';
}

document.documentElement.setAttribute('data-theme', getTheme());

function App() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (username: string) => {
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
        setError('Erro inesperado');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Header />
      <SearchBar onSearch={handleSearch} isLoading={loading} />

      {loading && <p style={{ color: 'white' }}>Carregando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {user && (
        <pre style={{ color: 'white' }}>{JSON.stringify(user, null, 2)}</pre>
      )}
    </Layout>
  );
}

export default App;
