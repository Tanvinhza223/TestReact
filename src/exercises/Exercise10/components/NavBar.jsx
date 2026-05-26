import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

export default function AppNavBar() {
  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link active fw-bold text-warning' : 'nav-link text-light';

  return (
    <Navbar bg="dark" variant="dark" expand="md">
      <Container>
        <Navbar.Brand>📚 Quản Lý Sách</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            {/* TODO 1: NavLink đến '/'
                        - data-testid="nav-dashboard"
                        - className={linkClass}
                        - end
                        - label "Dashboard" */}

            {/* TODO 2: NavLink đến '/books'
                        - data-testid="nav-books"
                        - className={linkClass}
                        - label "Danh Sách Sách" */}

            {/* TODO 3: NavLink đến '/books/new'
                        - data-testid="nav-add-book"
                        - className={linkClass}
                        - label "+ Thêm Sách" */}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
