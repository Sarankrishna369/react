import { useState } from "react";
import {
  CardBody,
  CardHeader,
  CardFooter,
  Form,
  FormControl,
  Button,
  Container,
  Card,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
//import Addusers from "./Components/Addusers.jsx";

export default function Addusers() {
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );
  const [user, setUser] = useState({
    userName: "",
    userAge: "",
    userPlace: "",
  });
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault(); // refresh avathe erikan
    setUsers([...users, user]);
    localStorage.setItem("users", JSON.stringify([...users, user]));
    setUser({
      userName: "",
      userAge: "",
      userPlace: "",
    });
  }

  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-items-center justify-content-between">
            <h1>Enter user details</h1>
            <Button
              className="bi bi-table btn-info"
              onClick={() => navigate("/v")}
            >
              <sup>{users.length}</sup>
            </Button>
          </CardHeader>
          <Form onSubmit={(event) => handleSubmit(event)}>
            <CardBody>
              <FormControl
                type="text"
                name="userName"
                placeholder="Enter your name"
                value={user.userName}
                className="mb-1"
                onChange={(event) =>
                  setUser({ ...user, [event.target.name]: event.target.value })
                }
              />
              <FormControl
                type="text"
                name="userAge"
                placeholder="Enter your age"
                value={user.userAge}
                className="mb-1"
                onChange={(event) =>
                  setUser({
                    ...user,
                    [event.target.name]: Number(event.target.value),
                  })
                }
              />
              <FormControl
                type="text"
                name="userPlace"
                placeholder="Enter your place"
                value={user.userPlace}
                className="mb-1"
                onChange={(event) =>
                  setUser({ ...user, [event.target.name]: event.target.value })
                }
              />
            </CardBody>
            <CardFooter>
              <Button type="submit">Add user</Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}
