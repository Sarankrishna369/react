import { useEffect } from "react";
import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Container,
  Form,
  FormControl,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

export default function Edituser() {
  const navigate = useNavigate();
  const location = useLocation();
  const editIndex = location?.state?.index;
  const [editUser, setEditUser] = useState({
    userName: "",
    userAge: "",
    userPlace: "",
  });
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  useEffect(() => {
    setEditUser(users.filter((user, index) => editIndex === index).at(0));
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const updatedUsers = users.map((user, index) => {
      if (editIndex === index) {
        return editUser;
      } else {
        return user;
      }
    });
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setEditUser({
      userName: "Hello",
      userAge: "",
      userPlace: "",
    });
    navigate("/v");
  }

  return (
    <>
      <Container>
        <Card>
          <CardHeader className="d-flex align-items center">
            <div className="btn-group">
              <Button
                className="bi bi-arrow-left btn-warning"
                style={{ marginRight: "-18px" }}
                onClick={() => navigate("/v")}
              ></Button>
              <Button
                className="bi bi-table btn-warning"
                onClick={() => Navigate("/v")}
              ></Button>
            </div>
            <h1>Update Details Here</h1>
          </CardHeader>
          <Form onSubmit={(event) => handleSubmit(event)}>
            <CardBody>
              <FormControl
                type="text"
                name="userName"
                placeholder="Enter your name"
                value={editUser.userName}
                className="mb-1"
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: event.target.value,
                  })
                }
              />
              <FormControl
                type="text"
                name="userAge"
                placeholder="Enter your age"
                value={editUser.userAge}
                className="mb-1"
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: Number(event.target.value),
                  })
                }
              />
              <FormControl
                type="text"
                name="userPlace"
                placeholder="Enter your place"
                value={editUser.userPlace}
                className="mb-1"
                onChange={(event) =>
                  setEditUser({
                    ...editUser,
                    [event.target.name]: event.target.value,
                  })
                }
              />
            </CardBody>
            <CardFooter>
              <Button type="submit">Update</Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}
