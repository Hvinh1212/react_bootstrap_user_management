import { Button, Container, Table } from "react-bootstrap";
import { fetchAllUsers } from "../../services/UserService";
import { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import DeleteModal from "../DeleteModal/DeleteModal";
import EditModal from "../EditModal/EditModal";
import AddnewModal from "../AddNewModal/AddNewModal";

const TableUsers = () => {
  const [listUser, setListUser] = useState([]);
  const [listOriUser, setListOriUser] = useState([]);

  const [totalPage, setTotalPage] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);

  const [isShowEdit, setIsShowEdit] = useState(false);
  const [userEdit, setUserEdit] = useState({});

  const [isShowDelete, setIsShowDelete] = useState(false);
  const [userDelete, setUserDelete] = useState({});

  const [isShowAddNew, setIsShowAddnew] = useState(false);

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    console.log(`User requested page number ${event.selected + 1}`);

    setPageIndex(event.selected + 1);
  };

  const handleDeleteUser = (user) => {
    setUserDelete(user);
    setIsShowDelete(true);
  };

  const handleDeleteUserFromTable = () => {
    console.log(userDelete);
    let listFiltered = listUser.filter((item) => item.id !== userDelete.id);
    setListUser(listFiltered);
  };

  const handleEditUser = (user) => {
    setUserEdit(user);
    setIsShowEdit(true);
  };

  const handleEditUserFromTable = (name, job) => {
    setUserEdit({
      ...((userEdit.last_name = name), (userEdit.first_name = job)),
    });
  };

  const handleCloseModal = () => {
    setIsShowDelete(false);
    setIsShowEdit(false);
    setIsShowAddnew(false);
  };

  const handleAddNew = () => {
    setIsShowAddnew(true);
  };

  const handleAddNewFromTable = (last_name, first_name, id) => {
    const newList = [{ last_name, first_name, id }, ...listUser];
    setListUser(newList);
  };

  const handleSearch = (event) => {
    const keyword = event.target.value.toLowerCase();
    console.log(keyword);

    if (keyword === "") {
      setListUser(listOriUser);
    } else {
      const filteredList = listOriUser.filter((item) =>
        item.email.toLowerCase().includes(keyword)
      );
      setListUser(filteredList);
    }
  };

  useEffect(() => {
    getUser();
  }, [pageIndex]);

  const getUser = async () => {
    let res = await fetchAllUsers(pageIndex);
    if (res && res.data) {
      setListUser(res.data);
      setListOriUser(res.data);
      setTotalPage(res.total_pages);
    }
  };

  return (
    <>
      <Container>
        <div className="flex items-center justify-between ">
          <input
            type="text"
            placeholder="Search..."
            className="border border-gay-500 pr-3 pl-2 mt-4 py-2 rounded-md col-5"
            onChange={(event) => handleSearch(event)}
          />
          <Button variant="success" className="mt-4" onClick={handleAddNew}>
            Add new
          </Button>
        </div>

        <Table striped bordered hover size="sm" className="my-4">
          <thead>
            <tr>
              <th>ID</th>
              <th>Email</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {listUser.map((item, index) => {
              return (
                <tr key={`user-${item.id}`}>
                  <td>{item.id}</td>
                  <td>{item.email}</td>
                  <td>{item.first_name}</td>
                  <td>{item.last_name}</td>
                  <td className="flex gap-6">
                    <Button
                      variant="warning"
                      onClick={() => handleEditUser(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDeleteUser(item)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>

        <ReactPaginate
          nextLabel="next >"
          onPageChange={handlePageClick}
          pageRangeDisplayed={totalPage}
          marginPagesDisplayed={2}
          pageCount={totalPage}
          previousLabel="< previous"
          pageClassName="page-item"
          pageLinkClassName="page-link"
          previousClassName="page-item"
          previousLinkClassName="page-link"
          nextClassName="page-item"
          nextLinkClassName="page-link"
          breakLabel="..."
          breakClassName="page-item"
          breakLinkClassName="page-link"
          containerClassName="pagination"
          activeClassName="active"
          renderOnZeroPageCount={null}
        />

        <DeleteModal
          show={isShowDelete}
          handleCloseModal={handleCloseModal}
          userDelete={userDelete}
          handleDeleteUserFromTable={handleDeleteUserFromTable}
        />
        <EditModal
          show={isShowEdit}
          handleCloseModal={handleCloseModal}
          userEdit={userEdit}
          handleEditUserFromTable={handleEditUserFromTable}
        />
        <AddnewModal
          show={isShowAddNew}
          handleCloseModal={handleCloseModal}
          handleAddNewFromTable={handleAddNewFromTable}
        />
      </Container>
    </>
  );
};

export default TableUsers;
