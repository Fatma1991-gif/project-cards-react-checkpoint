import React from "react";
import { Card, ListGroup, ListGroupItem } from "react-bootstrap";
import { FaStar, FaRegStar } from "react-icons/fa";

function Player({ name, team, nationality, jerseyNumber, age, image, rating }) {
  const fullStars = Math.round(rating / 20); // 5-star scale
  const emptyStars = 5 - fullStars;

  return (
    <Card style={{
      width: "220px",
      margin: "15px",
      borderRadius: "15px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
      textAlign: "center",
      overflow: "hidden"
    }}>
      <div style={{
        backgroundColor: "#1e90ff",
        color: "white",
        padding: "5px",
        fontWeight: "bold",
        fontSize: "16px"
      }}>
        {team}
      </div>
      <Card.Img variant="top" src={image} alt={name} style={{ height: "250px", objectFit: "cover" }} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <div style={{ color: "#FFD700", fontSize: "18px" }}>
          {Array(fullStars).fill().map((_, i) => <FaStar key={i} />)}
          {Array(emptyStars).fill().map((_, i) => <FaRegStar key={i} />)}
        </div>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroupItem><strong>Nationality:</strong> {nationality}</ListGroupItem>
        <ListGroupItem><strong>Jersey Number:</strong> {jerseyNumber}</ListGroupItem>
        <ListGroupItem><strong>Age:</strong> {age}</ListGroupItem>
      </ListGroup>
    </Card>
  );
}

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  rating: 50,
  image: "https://via.placeholder.com/150"
};

export default Player;
