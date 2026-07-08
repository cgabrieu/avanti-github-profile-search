import { useState } from 'react';
import Layout from './components/Layout/Layout';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import UserCard from './components/UserCard/UserCard';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loading from './components/Loading/Loading';
import { fetchGitHubUser, GitHubApiError } from './services/githubApi';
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
      if (err instanceof GitHubApiError) {
        setError(err.message);
      } else {
        setError('Ocorreu um erro inesperado. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Header />
      <SearchBar onSearch={handleSearch} isLoading={loading} />

      {loading && <Loading />}
      {error && !loading && <ErrorMessage message={error} />}
      {user && !loading && <UserCard user={user} />}
    </Layout>
  );
}

export default App;
