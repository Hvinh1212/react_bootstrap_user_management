import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { UpdateUser } from "../../services/UserService";

const EditModal = (props) => {
  const { show, handleCloseModal, userEdit, handleEditUserFromTable } = props;

  const [name, setName] = useState("");
  const [job, setJob] = useState("");

  useEffect(() => {
    if (userEdit) {
      setName(userEdit.last_name);
      setJob(userEdit.first_name);
    }
  }, [userEdit]);

  const handleChangeName = (event) => {
    setName(event.target.value);
  };

  const handleChangeJob = (event) => {
    setJob(event.target.value);
  };

  const handleUpdate = async () => {
    let res = await UpdateUser(userEdit.id, name, job);
    console.log(res);
    if (res && res.updatedAt) {
      console.log("Update Success");
    }
    handleEditUserFromTable(name, job);
    handleCloseModal();
  };

  return (
    <div
      className="modal show"
      style={{ display: "block", position: "initial" }}
    >
      <Modal show={show} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Edit a user</Modal.Title>
        </Modal.Header>

        <Modal.Body className="mx-auto">
          <label>Name: </label>
          <input
            type="text"
            placeholder="Last name..."
            value={name}
            onChange={(event) => handleChangeName(event)}
            className="border border-gay-500 mx-4 pr-3 pl-2 rounded-md w-70"
          />
          <br />
          <br />
          <label>Job: </label>
          <input
            type="text"
            placeholder="Last name..."
            value={job}
            onChange={(event) => handleChangeJob(event)}
            className="border border-gay-500 mx-4 pr-3 pl-2 rounded-md w-70"
          />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default EditModal;
