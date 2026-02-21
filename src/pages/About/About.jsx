import styles from './About.module.scss'

const About = () => {
  return (
    <div className={styles.about}>
      <h1>О нашем проекте</h1>
      <div className={styles.content}>
        <p>
          Этот блог создан для демонстрации работы с React Router. 
          Мы показываем, как создавать многостраничные приложения с помощью 
          современного инструмента маршрутизации.
        </p>
        <p>
          В нашем блоге вы найдете:
        </p>
        <ul>
          <li>Интересные статьи о веб-разработке</li>
          <li>Примеры использования React</li>
          <li>Советы по оптимизации приложений</li>
          <li>Новости из мира технологий</li>
        </ul>
      </div>
    </div>
  )
}

export default About