import { useContext } from "react";
import { UserContext } from "../context/UserContex";

const PrivateRoutes = ({ children }) => {
  const { user } = useContext(UserContext);
  console.log(user);
  if (user && !user.auth)
    return (
      <div className="text-center mt-20 text-red-600 font-bold text-xl">
        You don't have permission to access this page.
      </div>
    );
  return children;
};

export default PrivateRoutes;
