import styles from './Footer.module.scss'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>© 2025 Мой Блог. Все права защищены.</p>
      </div>
    </footer>
  )
}

export default Footer