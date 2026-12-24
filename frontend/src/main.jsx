import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './pages/home/App.jsx';
import { createBrowserRouter, RouterProvider  } from 'react-router';
import ProdutoRoute from './pages/produtos/produto.jsx';

const router = createBrowserRouter([
  { path:"/", element:<App/> },
  { path:"/produto/:id", element:<ProdutoRoute />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
