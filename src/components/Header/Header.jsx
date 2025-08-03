import { Container, Navbar, Nav, NavDropdown } from "react-bootstrap";
import logo from "../../assets/logo.svg";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../context/UserContex";

const Header = () => {
  const { logout } = useContext(UserContext);
  const token = localStorage.getItem("token");

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="/" className="flex items-center ">
            <img src={logo} alt="logo" width={70} />
            React-Bootstrap
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto flex gap-3  ">
              <Link
                to="/"
                className="text-gray-500 no-underline hover:text-gray-700"
              >
                Home
              </Link>
              <Link
                to="/users"
                className="text-gray-500 no-underline hover:text-gray-700"
              >
                User Management
              </Link>
            </Nav>
            <Nav>
              <NavDropdown title="Setting">
                {!token ? (
                  <div className="hover:bg-gray-100 py-2 cursor:pointer">
                    <Link
                      to="/login"
                      className="text-gray-500 no-underline hover:text-gray-700  mx-2"
                    >
                      Login
                    </Link>
                  </div>
                ) : (
                  <div className="hover:bg-gray-100 py-2 cursor:pointer">
                    <Link
                      to="/"
                      className="text-gray-500 no-underline hover:text-gray-700 hover:bg-gray-100 mx-2"
                      onClick={logout}
                    >
                      Logout
                    </Link>
                  </div>
                )}
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
