import React from "react";
import "./nav.css";
import { Container, Navbar, Nav,Image } from "react-bootstrap";
import { MdKeyboardArrowDown } from "react-icons/md";
import Logo from '../../assets/Logo.png'
import Button from './../Reusble/button/Button';

const Navber = () => {
  return (
    <section className="nav-section">
      <Container>
        <Navbar expand="lg" >
          <Navbar.Brand href="#home">
            <Image src={Logo}/>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto menu-list">
              <Nav.Link className="list-item" href="#home">
                Home <MdKeyboardArrowDown />
              </Nav.Link>
              <Nav.Link className="list-item" href="#link">
                About <MdKeyboardArrowDown />
              </Nav.Link>
              <Nav.Link className="list-item" href="#link">
                Service <MdKeyboardArrowDown />
              </Nav.Link>
              <Nav.Link className="list-item" href="#link">
                Portfolio <MdKeyboardArrowDown />
              </Nav.Link>
              <Nav.Link className="list-item" href="#link">
                Price <MdKeyboardArrowDown />
              </Nav.Link>
              <Nav.Link className="list-item" href="#link">
                Blog <MdKeyboardArrowDown />
              </Nav.Link>
            </Nav>
                <div>
                    <Button className="nav-btn">Contact Us</Button>
                </div>
          </Navbar.Collapse>
        </Navbar>
      </Container>
    </section>
  );
};

export default Navber;
