import React from "react";
import "./banner.css";
import { Container, Row, Col, Image } from "react-bootstrap";
import Button from "./../Reusble/button/Button";
import banner from "../../assets/banner.jpg";

const Banner = () => {
  return (
    <section className="banner-section">
      <Container>
        <Row>
          <Col lg={7}>
            <div>
              <h1 className="banner-heading">
                WELCOME! <span>The Best Hair Saloon</span>
              </h1>
              <p>
                We use quality products and the latest styling techniques to
                bring out your very best. We promises to provide you with 5-star
                service.
              </p>
              <Button className="banner-btn">Make Appointment</Button>
            </div>
          </Col>

          <Col lg={{ span: 4, offset: 1 }}>
            <div className="banner-img">
              <Image className="w-100" src={banner} />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Banner;
