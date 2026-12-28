import { BlogCard, Button, DangerButton } from './StyledElements'

const Blog = ({ blog, user, handleLike, handleDelete }) => {
  if (!blog) {
    return null
  }

  const isCreator =
    user &&
    blog.user &&
    (blog.user.username === user.username || blog.user.id === user.id)

  return (
    <BlogCard>
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </a>
      </div>
      <div>
        likes {blog.likes}{' '}
        {user && <Button onClick={() => handleLike(blog)}>like</Button>}
      </div>
      <div>added by {blog.user ? blog.user.name : 'unknown'}</div>
      {isCreator && (
        <div style={{ marginTop: '10px' }}>
          <DangerButton onClick={() => handleDelete(blog)}>remove</DangerButton>
        </div>
      )}
    </BlogCard>
  )
}

export default Blog
