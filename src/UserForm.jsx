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

function UserForm() {
  return (
    <>
      <Container>
        <Card>
          <CardHeader>
            <h1>Enter the User Details</h1>
          </CardHeader>
          <Form>
            <CardBody>
              <FormControl
                placeholder="Enter your Name"
                name="userName"
                type="text"
                className="mb-1"
              />
              <FormControl
                placeholder="Enter your age"
                name="userAge"
                type="number"
                className="mb-1"
              />
              <FormControl
                placeholder="Enter your place"
                name="userPlace"
                type="text"
              />
            </CardBody>
            <CardFooter>
              <Button variant="success">Add User</Button>
            </CardFooter>
          </Form>
        </Card>
      </Container>
    </>
  );
}
export default UserForm;
