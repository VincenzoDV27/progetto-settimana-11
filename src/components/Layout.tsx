import { Col, Container, Row } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'
import Player from './Player'

function Layout() {
  return (
    <Container fluid className="d-flex flex-column min-vh-100">
      <Row className="flex-grow-1 align-content-start align-content-lg-stretch">
        <Col xs={12} lg={3} xl={2} className="app-nav sticky-top">
          <Navigation />
        </Col>
        <Col as="main" xs={12} lg={9} xl={10} className="p-3 p-lg-4">
          <Outlet />
        </Col>
      </Row>
      <Row className="sticky-bottom">
        <Player />
      </Row>
    </Container>
  )
}

export default Layout
