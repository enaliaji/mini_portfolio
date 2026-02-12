import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import NavigationBar from "./components/NavigationBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import { Container } from "react-bootstrap";

function App() {
  const [profile, setProfile] = useState({
    name: "Your Name",
    bio: "Your bio will appear here..."
  });

  const [projects, setProjects] = useState([]);

  return (
    <>
      <NavigationBar />

      <Container className="my-4">
        <Routes>
          <Route path="/" element={<Home profile={profile} />} />
          <Route path="/about" element={<About profile={profile} setProfile={setProfile} />} />
          <Route path="/projects" element={<Projects projects={projects} setProjects={setProjects} />} />
        </Routes>
      </Container>

      <Footer />
    </>
  );
}

export default App;
