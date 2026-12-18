import { useState } from 'react'
import { Button, Form, InputGroup } from 'react-bootstrap'
import { Search } from 'react-bootstrap-icons'
import { useNavigate } from 'react-router-dom'

interface SearchFormProps {
  onSearch: () => void
}

function SearchForm({ onSearch }: SearchFormProps) {
  const [text, setText] = useState('')
  const navigate = useNavigate()

  return (
    <Form
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        const query = text.trim()
        if (!query) return
        navigate(`/search?q=${encodeURIComponent(query)}`)
        onSearch()
      }}
    >
      <InputGroup>
        <Form.Control
          type="search"
          placeholder="Cerca"
          aria-label="Cerca un brano"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <Button type="submit" variant="warning" aria-label="Cerca">
          <Search aria-hidden="true" />
        </Button>
      </InputGroup>
    </Form>
  )
}

export default SearchForm
