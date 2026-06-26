
import { createRoot } from 'react-dom/client'
import "./../public/css/index.css";
import "./../public/css/fonts.css";
import App from './App.jsx'
import UserProvider from './context/userProvider';

createRoot(document.getElementById("root")).render(
  <UserProvider>
    <App />
  </UserProvider>
);
