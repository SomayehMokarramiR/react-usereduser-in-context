import { useReducer } from 'react';
import userReducer from '../reducers/userReducer';
import userContext from './userContext'


const UserProvider = ({ children }) => {
  const [user, dispatch] = useReducer(userReducer, {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthDate: "",
    gender: "",
    nationality: "",
    maritalStatus: "",
    products: [],
  });

  return (
    <userContext.Provider value={{ user, dispatch }}>
      {children}
    </userContext.Provider>
  );
};
export default UserProvider;