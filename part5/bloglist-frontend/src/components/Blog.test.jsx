import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    id: '12345',
    title: 'Testing React components',
    author: 'Test Author',
    url: 'https://example.com',
    likes: 10,
    user: {
      id: 'user1',
      username: 'creator',
      name: 'Creator User',
    },
  }

  test('renders info and likes for non-logged-in user, without buttons', () => {
    render(
      <Blog
        blog={blog}
        user={null}
        handleLike={() => {}}
        handleDelete={() => {}}
      />
    )

    expect(screen.getByText(/Testing React components/)).toBeDefined()
    expect(screen.getByText(/likes 10/)).toBeDefined()
    expect(screen.queryByText('like')).toBeNull()
    expect(screen.queryByText('remove')).toBeNull()
  })

  test('shows only like button when logged-in user is not the creator', () => {
    const otherUser = { id: 'user2', username: 'other', name: 'Other User' }
    render(
      <Blog
        blog={blog}
        user={otherUser}
        handleLike={() => {}}
        handleDelete={() => {}}
      />
    )

    expect(screen.getByText('like')).toBeDefined()
    expect(screen.queryByText('remove')).toBeNull()
  })

  test('shows both like and delete buttons for blog creator and calls like handler twice', async () => {
    const creatorUser = { id: 'user1', username: 'creator', name: 'Creator User' }
    const mockLike = vi.fn()
    const user = userEvent.setup()

    render(
      <Blog
        blog={blog}
        user={creatorUser}
        handleLike={mockLike}
        handleDelete={() => {}}
      />
    )

    const likeButton = screen.getByText('like')
    expect(screen.getByText('remove')).toBeDefined()

    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockLike.mock.calls).toHaveLength(2)
  })
})
