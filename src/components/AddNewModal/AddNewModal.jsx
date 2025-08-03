import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { AddNewUser } from "../../services/UserService";

const AddnewModal = (props) => {
  const { show, handleCloseModal, handleAddNewFromTable } = props;
  const [name, setName] = useState("");
  const [job, setJob] = useState("");

  const handleAddName = (event) => {
    setName(event.target.value);
  };

  const handleAddJob = (event) => {
    setJob(event.target.value);
  };

  const handleAddNew = async () => {
    let res = await AddNewUser(name, job);
    console.log(res);
    if (res && res.createdAt) {
      handleAddNewFromTable(name, job, res.id);
      console.log("Add new user success");
      setJob("");
      setName("");
      handleCloseModal();
    }
  };

  return (
    <div
      className="modal show"
      style={{ display: "block", position: "initial" }}
    >
      <Modal show={show} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Add a user</Modal.Title>
        </Modal.Header>

        <Modal.Body className="mx-auto">
          <label>Name: </label>
          <input
            type="text"
            placeholder="Last name..."
            value={name}
            onChange={(event) => handleAddName(event)}
            className="border border-gay-500 mx-4 pr-3 pl-2 rounded-md w-70"
          />
          <br />
          <br />
          <label>Job: </label>
          <input
            type="text"
            placeholder="Job..."
            value={job}
            onChange={(event) => handleAddJob(event)}
            className="border border-gay-500 mx-4 pr-3 pl-2 rounded-md w-70"
          />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddNew}>
            Save changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AddnewModal;
