import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  cgpa: string;
  branch: string;
  id: string;
  mongoId: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  designation?: string;
  phone?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
}

type UserRole = 'student' | 'staff' | 'coordinator' | 'hod' | 'tpo' | 'principal' | 'admin';

interface AuthContextType {
  user: User | null;
  login: (id: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing token on app load - CHANGED FROM localStorage TO sessionStorage
  useEffect(() => {
    const token = sessionStorage.getItem('authToken');
    const userData = sessionStorage.getItem('userData');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        console.log('Restored user from sessionStorage:', parsedUser);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        sessionStorage.removeItem('authToken');
        sessionStorage.removeItem('userData');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (id: string, password: string): Promise<boolean> => {
    console.log("🔐 Login attempt:", { id });
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ id, password }),
      });

      console.log("📡 Response status:", response.status, response.statusText);
      
      if (!response.ok) {
        console.error("❌ Response not ok:", response.status, response.statusText);
        setIsLoading(false);
        return false;
      }

      const data = await response.json();
      console.log("📋 Login response:", data);

      if (data.success && data.user && data.token) {
        const userData = {
          id: data.user.id,
          mongoId: data.user.mongoId,
          name: data.user.name,
          email: data.user.email,
          role: data.user.role as UserRole,
          avatar: data.user.avatar,
          department: data.user.department,
          designation: data.user.designation,
          phone: data.user.phone,
          firstName: data.user.firstName,
          middleName: data.user.middleName,
          lastName: data.user.lastName
        };

        console.log("✅ Setting user data:", userData);
        setUser(userData);
        
        // CHANGED FROM localStorage TO sessionStorage
        sessionStorage.setItem('authToken', data.token);
        sessionStorage.setItem('userData', JSON.stringify(userData));
        
        console.log("🎉 Login successful!");
        setIsLoading(false);
        return true;
      } else {
        console.log("❌ Login failed:", data.message || 'Unknown error');
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      console.error("🚨 Login error:", error);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    console.log("🚪 Logging out user");
    setUser(null);
    // CHANGED FROM localStorage TO sessionStorage
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('userData');
  };

  const value = {
    user,
    login,
    logout,
    isLoading,
    isAuthenticated: !!user
  };

  console.log("🔄 AuthContext state:", { user: user?.name, isLoading, isAuthenticated: !!user });

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
