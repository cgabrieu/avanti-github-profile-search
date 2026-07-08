import Layout from './components/Layout/Layout';
import Header from './components/Header/Header';

function getTheme(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('theme') === 'light' ? 'light' : 'dark';
}

document.documentElement.setAttribute('data-theme', getTheme());

function App() {
  return (
    <Layout>
      <Header />
    </Layout>
  );
}

export default App;
