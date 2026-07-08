import Layout from './components/Layout/Layout';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';

function getTheme(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('theme') === 'light' ? 'light' : 'dark';
}

document.documentElement.setAttribute('data-theme', getTheme());

function App() {
  const handleSearch = (username: string) => {
    console.log('Buscando:', username);
  };

  return (
    <Layout>
      <Header />
      <SearchBar onSearch={handleSearch} />
    </Layout>
  );
}

export default App;
