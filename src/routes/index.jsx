import Home from "../pages/Home";
import Login from "../pages/Login";
import UserManagement from "../pages/UserManagement";

const publicRoutes = [
  { path: "/", page: Home },
  { path: "/login", page: Login },
];

const privateRoutes = [{ path: "/users", page: UserManagement }];

export { publicRoutes, privateRoutes };
