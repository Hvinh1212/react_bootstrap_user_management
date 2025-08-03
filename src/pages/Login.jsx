import { Button } from "react-bootstrap";
import { LoginUser } from "../services/UserService";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { UserContext } from "../context/UserContex";

const Login = () => {
  const { loginContext } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleChangEmail = (event) => {
    setEmail(event.target.value);
  };

  const handleChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const handleSubmit = async () => {
    if (!email) {
      toast.warning("Text your email");
      return;
    }
    if (!password) {
      toast.warning("Text your password");
      return;
    }

    let res = await LoginUser(email, password);
    if (res && res.token) {
      toast.success("Login Success");
      loginContext(email, res.token);
      navigate("/");
    } else {
      toast.error("Wrong username or password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white w-[36%] text-center rounded-md shadow-md">
        <h2 className="text-center my-4">Login</h2>
        <div className="border border-gray-800 w-[70%] mx-auto mb-3 "></div>
        <div className="flex justify-center gap-4 mx-3">
          <label className="">Email: </label>
          <br />
          <input
            type="text"
            placeholder="Email..."
            className="border border-gay-500 mx-4 pl-2 rounded-md col-5 "
            value={email}
            onChange={(event) => handleChangEmail(event)}
          />
        </div>
        <br />
        <div className="flex justify-center gap-2 mx-3">
          <label>Password: </label>
          <br />
          <input
            type="password"
            placeholder="Password..."
            className="border border-gay-500 mx-4 mb-3 pl-2 rounded-md col-5 "
            value={password}
            onChange={(event) => handleChangePassword(event)}
          />
        </div>
        <Button className="w-[80%] my-4" onClick={handleSubmit}>
          Log in
        </Button>
      </div>
    </div>
  );
};

export default Login;
