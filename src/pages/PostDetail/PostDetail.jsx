import { useParams, useNavigate } from 'react-router-dom'
import { posts } from '../../data/posts'
import styles from './PostDetail.module.scss'

const PostDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const post = posts.find(p => p.id === Number(id))
  
  if (!post) {
    return (
      <div className={styles.notFound}>
        <h2>Пост не найден</h2>
        <p>К сожалению, пост с ID {id} не существует.</p>
        <button onClick={() => navigate('/posts')} className={styles.backButton}>
          Вернуться к списку постов
        </button>
      </div>
    )
  }
  
  return (
    <div className={styles.postDetail}>
      <button onClick={() => navigate('/posts')} className={styles.backButton}>
        ← Назад к списку
      </button>
      
      <article className={styles.article}>
        <h1>{post.title}</h1>
        <div className={styles.meta}>
          <span>Пост #{post.id}</span>
        </div>
        <div className={styles.content}>
          <p>{post.content}</p>
        </div>
      </article>
    </div>
  )
}

export default PostDetail