import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Marketplace from "./pages/Marketplace";
import Community from "./pages/Community";
import Collection from "./pages/Collection";
import ProductDetails from "./pages/ProductDetails";
import PostDetails from "./pages/PostDetails";

import {
  CollectionProvider,
} from "./context/CollectionContext";

import {
  ToastProvider,
} from "./context/ToastContext";

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <CollectionProvider>

          <Navbar />

          <main className="app-content">
            <Routes>

              <Route
                path="/"
                element={
                  <Navigate
                    to="/marketplace"
                    replace
                  />
                }
              />

              <Route
                path="/marketplace"
                element={
                  <Marketplace />
                }
              />

              <Route
                path="/marketplace/:id"
                element={
                  <ProductDetails />
                }
              />

              <Route
                path="/community"
                element={
                  <Community />
                }
              />

              <Route
                path="/community/:id"
                element={
                  <PostDetails />
                }
              />

              <Route
                path="/collection"
                element={
                  <Collection />
                }
              />

            </Routes>
          </main>

        </CollectionProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;