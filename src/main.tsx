import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { HomePage } from './pages/home';

import './css/index.css';

const router = createBrowserRouter([
  {
    path: "/*",
    element: <HomePage />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
