import { useSelector } from 'react-redux';
import { selectIsAuthenticated, selectUser, selectAuthLoading } from '../slice/authSlice';

/**
 * Custom hook to access authentication state
 * Industry Practice: Encapsulate Redux logic in custom hooks
 */
export const useAuth = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const loading = useSelector(selectAuthLoading);

  return {
    isAuthenticated,
    user,
    loading,
    isGuest: !isAuthenticated
  };
};

