import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // use the same hook your Navbar uses to get the user

const BlockAdmin = ({ children }) => {
  const { user } = useAuth();
  if (user?.role === 'admin') return <Navigate to="/admin" replace />;
  return children;
}

export default BlockAdmin