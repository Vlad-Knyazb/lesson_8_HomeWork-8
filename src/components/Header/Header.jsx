import { Link } from 'react-router-dom'
import styles from './Header.module.scss'

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>Мой Блог</Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.link}>Главная</Link>
          <Link to="/about" className={styles.link}>О нас</Link>
          <Link to="/posts" className={styles.link}>Посты</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header