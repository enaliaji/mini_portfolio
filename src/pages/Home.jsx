import { Card } from "react-bootstrap";

function Home({ profile }) {
  return (
    <Card className="shadow p-4">
      <Card.Body>
        <Card.Title>{profile.name}</Card.Title>
        <Card.Text>{profile.bio}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Home;
