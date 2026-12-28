import { useState } from 'react'
import { FormCard, Input, Button } from './StyledElements'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({
      title,
      author,
      url,
    })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <div>
      <h2>create new</h2>
      <FormCard onSubmit={addBlog}>
        <div>
          title:
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="write title here"
          />
        </div>
        <div>
          author:
          <Input
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="write author here"
          />
        </div>
        <div>
          url:
          <Input
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="write url here"
          />
        </div>
        <Button type="submit">create</Button>
      </FormCard>
    </div>
  )
}

export default BlogForm
