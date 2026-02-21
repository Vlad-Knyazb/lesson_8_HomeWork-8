import { Link } from 'react-router-dom'
import { posts } from '../../data/posts'
import styles from './Posts.module.scss'

const Posts = () => {
  return (
    <div className={styles.posts}>
      <h1>Список постов</h1>
      <div className={styles.postsList}>
        {posts.map(post => (
          <Link to={`/posts/${post.id}`} key={post.id} className={styles.postCard}>
            <h2>{post.title}</h2>
            <p>{post.content.substring(0, 100)}...</p>
            <span className={styles.readMore}>Читать далее →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Posts