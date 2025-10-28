import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Button, Input, Label } from '@/components/ui/BasicUI';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AddStudent from "./AddStudentForm";
import AddStaff from "./AddStaffForm";

const Login = () => {
  const [id, setId] = useState(''); // Changed from email to id
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<"student" | "staff" | "admin">("student");
  const [isLoading, setIsLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showAdmission, setShowAdmission] = useState(false);
  const [admissionTab, setAdmissionTab] = useState<'student' | 'staff'>('student');

  useEffect(() => {
    if (user) {
      // Get redirect path from sessionStorage instead of localStorage
      const redirectPath = sessionStorage.getItem('redirectPath');
      if (redirectPath) {
        sessionStorage.removeItem('redirectPath');
        navigate(redirectPath);
      } else {
        navigate(`/${user.role}`);
      } 
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      console.log("Submitting login with:", { id, password: '***' });
      const success = await login(id, password); // Changed from email to id
      
      if (!success) {
        toast({
          title: "Login Failed",
          description: "Invalid credentials. Please try again.", 
          variant: "destructive",
        });
      } else {
        toast({
          title: "Login Successful",
          description: "Welcome back!",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      toast({
        title: "Login Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdmissionTabChange = (value: string) => {
    setAdmissionTab(value as 'student' | 'staff');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f4f6]">
      <header className="bg-[#800000] py-6 px-2 flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl text-white font-bold tracking-wide text-center">MET Bhujbal Knowledge City</h1>
        <span className="text-lg font-semibold text-white/90 -mt-1">welcome to met erp</span>
      </header>
      <div className="w-full bg-white shadow-md flex items-center justify-start px-6 py-3" style={{ zIndex: 10 }}>
        <div className="flex gap-4">
          <button
            className="bg-gradient-to-r from-[#800000] to-[#a83232] text-white font-bold px-6 py-2 rounded-lg border-2 border-[#800000] shadow-md hover:scale-105 hover:shadow-[0_0_12px_2px_#80000055] focus:shadow-[0_0_0_4px_#80000066] transition-all duration-200 relative overflow-hidden"
            type="button"
            onClick={() => setShowAdmission(true)}
          >
            <span className="relative z-10">Admission</span>
            <span className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity duration-200" />
          </button>
          <button
            className="bg-gradient-to-r from-[#800000] to-[#a83232] text-white font-bold px-6 py-2 rounded-lg border-2 border-[#800000] shadow-md hover:scale-105 hover:shadow-[0_0_12px_2px_#80000055] focus:shadow-[0_0_0_4px_#80000066] transition-all duration-200 relative overflow-hidden"
            type="button"
          >
            <span className="relative z-10">Attendance</span>
            <span className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity duration-200" />
          </button>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center">
        {showAdmission ? (
          <div className="w-full max-w-7xl mx-auto bg-gradient-to-br from-white to-[#f9f6f4] rounded-2xl shadow-2xl px-2 sm:px-8 py-4 sm:py-8 mt-4 sm:mt-8 flex flex-col items-start">
            <Tabs value={admissionTab} onValueChange={handleAdmissionTabChange} className="w-full">
              <div className="flex gap-2 mb-2">
                <TabsList className="flex bg-[#800000]/10 rounded-lg h-9">
                  <TabsTrigger value="student" className="w-32 h-9 rounded-lg text-base font-semibold text-[#800000] bg-white/60 transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:font-bold">Student</TabsTrigger>
                  <TabsTrigger value="staff" className="w-32 h-9 rounded-lg text-base font-semibold text-[#800000] bg-white/60 transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:font-bold">Staff</TabsTrigger>
                </TabsList>
              </div>
            </Tabs>
            <h2 className="text-xl font-bold mb-2 mt-2" style={{ color: '#800000' }}>
              {admissionTab === 'student' ? 'Student Admission Form' : 'Staff Admission Form'}
            </h2>
            <div className="w-full mt-2 theme-maroon">
              {admissionTab === 'student' ? <AddStudent /> : <AddStaff />}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-md p-4">
            <Card className="rounded-2xl shadow-2xl border border-gray-200 bg-gradient-to-br from-white via-[#f9f6f4] to-[#f3eaea] min-h-[480px] flex flex-col justify-center">
              <CardHeader className="space-y-1 text-center pb-2">
                <CardTitle className="text-2xl font-bold tracking-tight bg-gradient-to-r from-[#800000] to-[#cb2020] bg-clip-text text-transparent drop-shadow-sm" style={{ fontFamily: "Nunito, Arial, sans-serif" }}>
                  Sign in to your account
                </CardTitle>
              </CardHeader>
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-6 pt-2">
                  <Tabs
                    value={role}
                    onValueChange={(value: "student" | "staff" | "admin") => setRole(value)}
                    className="w-full justify-center"
                  >
                    <TabsList className="grid grid-cols-3 bg-gray-100 p-1 rounded-md mb-2">
                      <TabsTrigger value="student" className="rounded-md text-base font-semibold text-[#800000] bg-white/60 transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:font-bold h-10">Student</TabsTrigger>
                      <TabsTrigger value="staff" className="rounded-md text-base font-semibold text-[#800000] bg-white/60 transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:font-bold h-10">Staff</TabsTrigger>
                      <TabsTrigger value="admin" className="rounded-md text-base font-semibold text-[#800000] bg-white/60 transition-all duration-200 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#800000] data-[state=active]:to-[#cb2020] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:font-bold h-10">Admin</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <div className="space-y-2 text-left">
                    <Label htmlFor="id">
                      {role === "student" ? "Student ID" : role === "staff" ? "Staff ID" : "Admin ID"}
                    </Label>
                    <Input
                      id="id"
                      type="text"
                      placeholder={
                        role === "student"
                          ? "e.g. N04112100064"
                          : role === "staff"
                          ? "e.g. STAFF00001"
                          : "e.g. ADMIN001"
                      }
                      value={id}
                      onChange={(e) => setId(e.target.value)}
                      className="rounded-lg border border-gray-300 bg-white py-2 px-3 text-gray-900 focus:ring-2 focus:ring-[#cb2020] focus:border-[#cb2020] focus:outline-none transition-all duration-200 shadow-sm focus:border-2"
                      required
                    />
                  </div>
                  <div className="space-y-2 text-left">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="rounded-lg border border-gray-300 bg-white py-2 px-3 text-gray-900 focus:ring-2 focus:ring-[#cb2020] focus:border-[#cb2020] focus:outline-none transition-all duration-200 shadow-sm focus:border-2"
                      required
                    />
                    <span className="text-xs text-muted-foreground">
                      Default password: password
                    </span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="submit"
                    className="w-full rounded-lg bg-gradient-to-r from-[#800000] to-[#cb2020] hover:from-[#a83232] hover:to-[#cb2020] text-white text-lg font-bold py-2 shadow-lg transition-all duration-200 focus:ring-2 focus:ring-[#cb2020] focus:outline-none"
                    disabled={isLoading}
                  >
                    {isLoading ? "Logging in..." : "Sign in"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
