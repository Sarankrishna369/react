import { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Container,
  Table,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function Viewtask() {
  const navigate = useNavigate();
  const location = useLocation();
  // useLocation() is a hook provided by package react-router-dom which
  // enables us to extract the received data from useNavigate()

  function goToApp() {
    navigate("/", {
      state: {
        tasks: tasks,
        completedTasks: completedTasks,
      },
    });
  }

  const [tasks, setTasks] = useState(
    location?.state?.tasks?.length > 0 ? location?.state?.tasks : []
  );
  // let nums = [1, 2, 3, 4, 5];
  // created a useState variable such that after navigating to the view page
  // the length of the array is greater than 0 then keep the initial value as the received array

  const [completedTasks, setCompletedTasks] = useState(
    location?.state?.completedTasks?.length > 0
      ? location?.state?.completedTasks
      : []
  );

  function handleDone(task, index) {
    // console.log(task + " at index " + index + " is completed!!");
    // we need to apply a condition to check if the task is already completed
    // if the task is completed and we click on done button again
    // then the task should be displayed as pending
    if (completedTasks.includes(task)) {
      // console.log(task + " should be pending");
      // completedTasks.filter((ctask) => {
      //   if (ctask !== task) {
      //     return ctask;
      //   }
      // });
      setCompletedTasks(completedTasks.filter((ctask) => ctask !== task));
    } else {
      setCompletedTasks([...completedTasks, task]);
      // console.log(task + " completed");
    }
  }
  return (
    <Container className="w-75">
      <Card>
        <CardHeader className="d-flex align-items-center">
          <Button
            className="btn-sm btn-warning bi-arrow-left me-3"
            onClick={goToApp}
          ></Button>
          <h1>
            {/*condition ? true output : false output*/}
            {/* {12 > 10 ? <p>Hello</p> : <p>Hai</p>} */}
            View Tasks Here
          </h1>
        </CardHeader>
        <CardBody>
          <Table striped bordered responsive hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Task</th>
                <th style={{ width: "170px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{task}</td>
                    <td className="d-flex justify-content-between">
                      <Button
                        className={
                          completedTasks.includes(task)
                            ? "btn-success bi-check2-circle btn-sm"
                            : "btn-warning bi-circle btn-sm"
                        }
                        onClick={() => handleDone(task, index)}
                      ></Button>
                      <Button className="bi-pencil btn-sm"></Button>
                      <Button className="btn-danger bi-trash btn-sm"    ></Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </CardBody>
      </Card>
    </Container>
  );
}

export default Viewtask;
   