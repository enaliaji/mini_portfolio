import { useState } from "react";
import { Form, Button, Card, ListGroup } from "react-bootstrap";

function Projects({ projects, setProjects }) {
  const [newProject, setNewProject] = useState("");

  const handleAdd = () => {
    if (newProject.trim() === "") return;

    setProjects([...projects, newProject]);
    setNewProject("");
  };

  return (
    <Card className="shadow p-4">
      <Card.Body>
        <Card.Title>Add Projects</Card.Title>

        <Form className="d-flex mb-3">
          <Form.Control
            type="text"
            placeholder="Enter project name"
            value={newProject}
            onChange={(e) => setNewProject(e.target.value)}
          />
          <Button variant="success" className="ms-2" onClick={handleAdd}>
            Add
          </Button>
        </Form>

        <ListGroup>
          {projects.map((project, index) => (
            <ListGroup.Item key={index}>
              {project}
            </ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  );
}

export default Projects;
