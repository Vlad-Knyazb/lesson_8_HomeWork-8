import { useNavigate } from 'react-router-dom'
import styles from './NotFound.module.scss'

const NotFound = () => {
  const navigate = useNavigate()
  
  return (
    <div className={styles.notFound}>
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>К сожалению, запрашиваемая страница не существует.</p>
      <button onClick={() => navigate('/')} className={styles.homeButton}>
        Вернуться на главную
      </button>
    </div>
  )
}

export default NotFound