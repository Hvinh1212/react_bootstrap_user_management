import { Container } from "react-bootstrap";
import Header from "../components/Header/Header";
import { useContext } from "react";
import { UserContext } from "../context/UserContex";

const Home = () => {
  const { user } = useContext(UserContext);
  return (
    <>
      <Header />
      <Container>
        Welcome <h1></h1>ome {user.email ? `${user.email}` : ""}
      </Container>
    </>
  );
};

export default Home;
