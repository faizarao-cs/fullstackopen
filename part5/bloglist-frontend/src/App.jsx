import { useState, useEffect } from 'react'
import { Routes, Route, Link, useMatch, useNavigate } from 'react-router-dom'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import blogService from './services/blogs'
import loginService from './services/login'
import {
  PageContainer,
  NavBar,
  Button,
  FormCard,
  Input,
  BlogCard,
  NotificationBox,
} from './components/StyledElements'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState({ message: null, isError: false })

  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then((initialBlogs) => {
      setBlogs(initialBlogs)
    })
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const parsedUser = JSON.parse(loggedUserJSON)
      setUser(parsedUser)
      blogService.setToken(parsedUser.token)
    }
  }, [])

  const notify = (message, isError = false) => {
    setNotification({ message, isError })
    setTimeout(() => {
      setNotification({ message: null, isError: false })
    }, 5000)
  }

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const loggedUser = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      setUsername('')
      setPassword('')
      notify(`welcome ${loggedUser.name}`)
      navigate('/')
    } catch {
      notify('wrong username/password', true)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    blogService.setToken(null)
    navigate('/')
  }

  const addBlog = async (blogObject) => {
    try {
      const createdBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(createdBlog))
      notify(`a new blog ${createdBlog.title} by ${createdBlog.author} added`)
      navigate('/')
    } catch {
      notify('failed to create blog', true)
    }
  }

  const handleLike = async (blog) => {
    const updatedBlogData = {
      user: blog.user?.id || blog.user,
      likes: blog.likes + 1,
      author: blog.author,
      title: blog.title,
      url: blog.url,
    }
    const returnedBlog = await blogService.update(blog.id, updatedBlogData)
    setBlogs(
      blogs.map((b) =>
        b.id !== blog.id ? b : { ...returnedBlog, user: blog.user }
      )
    )
  }

  const handleDelete = async (blog) => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter((b) => b.id !== blog.id))
      notify(`Removed ${blog.title}`)
      navigate('/')
    }
  }

  const match = useMatch('/blogs/:id')
  const matchedBlog = match
    ? blogs.find((b) => b.id === match.params.id)
    : null

  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <PageContainer>
      <NavBar>
        <Link to="/">blogs</Link>
        {user && <Link to="/create">create new</Link>}
        {user ? (
          <span>
            {user.name} logged in{' '}
            <Button onClick={handleLogout}>logout</Button>
          </span>
        ) : (
          <Link to="/login">login</Link>
        )}
      </NavBar>

      <h2>blog app</h2>

      {notification.message && (
        <NotificationBox $isError={notification.isError}>
          {notification.message}
        </NotificationBox>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <div>
              {sortedBlogs.map((blog) => (
                <BlogCard key={blog.id}>
                  <Link to={`/blogs/${blog.id}`}>
                    {blog.title} {blog.author}
                  </Link>
                </BlogCard>
              ))}
            </div>
          }
        />

        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={matchedBlog}
              user={user}
              handleLike={handleLike}
              handleDelete={handleDelete}
            />
          }
        />

        <Route
          path="/create"
          element={user ? <BlogForm createBlog={addBlog} /> : null}
        />

        <Route
          path="/login"
          element={
            <div>
              <h2>Log in to application</h2>
              <FormCard onSubmit={handleLogin}>
                <div>
                  username
                  <Input
                    data-testid="username"
                    type="text"
                    value={username}
                    name="Username"
                    onChange={({ target }) => setUsername(target.value)}
                  />
                </div>
                <div>
                  password
                  <Input
                    data-testid="password"
                    type="password"
                    value={password}
                    name="Password"
                    onChange={({ target }) => setPassword(target.value)}
                  />
                </div>
                <Button type="submit">login</Button>
              </FormCard>
            </div>
          }
        />
      </Routes>
    </PageContainer>
  )
}

export default App
