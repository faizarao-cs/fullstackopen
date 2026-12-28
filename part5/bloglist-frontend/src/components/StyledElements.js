import styled from 'styled-components'

export const PageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
`

export const NavBar = styled.nav`
  background-color: #2c3e50;
  padding: 12px 16px;
  border-radius: 6px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
  color: white;

  a {
    color: #ecf0f1;
    text-decoration: none;
    font-weight: bold;
  }

  a:hover {
    text-decoration: underline;
  }
`

export const Button = styled.button`
  background-color: #3498db;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: #2980b9;
  }
`

export const DangerButton = styled(Button)`
  background-color: #e74c3c;

  &:hover {
    background-color: #c0392b;
  }
`

export const FormCard = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 400px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background-color: #f9f9f9;
`

export const Input = styled.input`
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 100%;
  box-sizing: border-box;
`

export const BlogCard = styled.div`
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-bottom: 10px;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
`

export const NotificationBox = styled.div`
  padding: 12px;
  margin-bottom: 16px;
  border-radius: 5px;
  font-weight: bold;
  color: ${(props) => (props.$isError ? '#721c24' : '#155724')};
  background-color: ${(props) => (props.$isError ? '#f8d7da' : '#d4edda')};
  border: 1px solid ${(props) => (props.$isError ? '#f5c6cb' : '#c3e6cb')};
`
