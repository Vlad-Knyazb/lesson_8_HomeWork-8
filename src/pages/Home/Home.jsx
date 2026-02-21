import styles from './Home.module.scss'

const Home = () => {
  return (
    <div className={styles.home}>
      <h1>Добро пожаловать в наш блог!</h1>
      <p>Здесь вы найдете интересные статьи о программировании, технологиях и разработке.</p>
      <p>Используйте навигацию выше, чтобы перейти к списку постов или узнать больше о нас.</p>
    </div>
  )
}

export default Home