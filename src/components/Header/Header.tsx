import githubIcon from '../../assets/github-icon.svg';
import githubText from '../../assets/github-text.svg';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <img className={styles.icon} src={githubIcon} alt="GitHub icon" />
      <h1 className={styles.title}>Perfil</h1>
      <img className={styles.text} src={githubText} alt="GitHub" />
    </header>
  );
}

export default Header;
