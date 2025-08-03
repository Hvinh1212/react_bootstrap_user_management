import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { deleteUser } from "../../services/UserService";

function DeleteModal(props) {
  const { show, handleCloseModal, userDelete, handleDeleteUserFromTable } =
    props;

  const handleConfirm = async () => {
    const res = await deleteUser(userDelete.id);
    if (!res.data && +res === 204) {
      handleDeleteUserFromTable();
      console.log("Delete success ");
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
          <Modal.Title>Are you sure to delete this users?</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p>This action can't be undone.</p>
          <p>User email: {userDelete.email}</p>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleConfirm()}>
            Save changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default DeleteModal;
