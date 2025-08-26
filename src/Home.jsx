import React from "react";
import { Carousel, Form, Button } from "react-bootstrap";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Main Content */}
      <div className="main-content">
        {/* Left Sidebar */}
        <div className="left-sidebar">
          <h5>Menu</h5>
          <ul className="list-unstyled">
            <li className="p-2 border rounded mb-2 bg-white shadow-sm">Dashboard</li>
            <li className="p-2 border rounded mb-2 bg-white shadow-sm">Projects</li>
            <li className="p-2 border rounded mb-2 bg-white shadow-sm">Reports</li>
            <li className="p-2 border rounded mb-2 bg-white shadow-sm">Settings</li>
          </ul>
        </div>

        {/* Middle Content */}
        <div className="middle-content">
          <h1 className="mb-3">Takip</h1>
          <p className="text-muted mb-4 text-center">
            A professional project tracking and management system.
          </p>

         <Carousel
  className="shadow rounded w-100 flex-grow-1 carousel-custom"
  interval={1500}   
  controls          
  indicators      
  fade              
>
  <Carousel.Item className="carousel-item-custom">
    <img src="/images/logo.png" alt="First slide" />
    <Carousel.Caption>
      <h5>Track Your Projects</h5>
      <p>Manage tasks and progress easily.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item className="carousel-item-custom">
    <img src="/images/image1.png" alt="Second slide" />
    <Carousel.Caption>
      <h5>Collaborate with Team</h5>
      <p>Stay connected with your team members.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item className="carousel-item-custom">
    <img src="/images/image2.png" alt="Third slide" />
    <Carousel.Caption>
      <h5>Analyze Reports</h5>
      <p>Generate insights for better decision making.</p>
    </Carousel.Caption>
  </Carousel.Item>
</Carousel>

        </div>

        {/* Right Sidebar */}
        <div className="right-sidebar">
          <h5 className="mb-4 text-center">Login</h5>
          <Form>
            <Form.Group className="mb-3" controlId="formUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control type="text" placeholder="Enter username" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Enter password" />
            </Form.Group>
            <Button variant="primary" type="submit" className="w-100">
              Submit
            </Button>
          </Form>
          <p className="mt-3 text-center">
            New user? <a href="#">Register here</a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        © 2025 Takip Company. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;
