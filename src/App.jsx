import { Route, Routes } from "react-router-dom";
import "./App.css";
import { privateRoutes, publicRoutes } from "./routes";
import { ToastContainer } from "react-toastify";

import PrivateRoutes from "./pages/PrivateRoute";

function App() {
  return (
    <>
      <Routes>
        {publicRoutes.map((route, index) => {
          const Page = route.page;
          return <Route key={index} path={route.path} element={<Page />} />;
        })}

        {privateRoutes.map((route, index) => {
          const Page = route.page;
          return (
            <Route
              key={index}
              path={route.path}
              element={
                <PrivateRoutes>
                  <Page />
                </PrivateRoutes>
              }
            />
          );
        })}
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        // transition={Bounce}
      />
    </>
  );
}

export default App;
