import { useState } from 'react'
import { Badge, Container, Nav, Navbar } from 'react-bootstrap'
import { HeartFill, HouseFill } from 'react-bootstrap-icons'
import { NavLink } from 'react-router-dom'
import { useAppSelector } from '../store'
import { selectLikedTracks } from '../store/likedSlice'
import Logo from './Logo'
import SearchForm from './SearchForm'
import ThemeToggle from './ThemeToggle'

function Navigation() {
  const [expanded, setExpanded] = useState(false)
  const likedCount = useAppSelector(selectLikedTracks).length

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      onToggle={setExpanded}
      collapseOnSelect
      className="sticky-top"
    >
      <Container fluid className="flex-lg-column align-items-lg-stretch gap-lg-4 px-0">
        <Logo />
        <Navbar.Toggle aria-controls="menu" aria-label="Apri il menu" />
        <Navbar.Collapse id="menu" className="flex-lg-column align-items-lg-stretch gap-3">
          <Nav className="flex-lg-column">
            <Nav.Link as={NavLink} to="/" end eventKey="home" className="d-flex align-items-center gap-2">
              <HouseFill aria-hidden="true" />
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/preferiti" eventKey="preferiti" className="d-flex align-items-center gap-2">
              <HeartFill aria-hidden="true" />
              Preferiti
              {likedCount > 0 && (
                <Badge pill bg="warning" text="dark">
                  {likedCount}
                </Badge>
              )}
            </Nav.Link>
            <ThemeToggle />
          </Nav>
          <SearchForm onSearch={() => setExpanded(false)} />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navigation
