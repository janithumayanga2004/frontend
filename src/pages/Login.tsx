// import { useState } from "react";
// import { useNavigate, Navigate } from "react-router-dom";
// import { useAuth } from "@/contexts/AuthContext";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Leaf, Eye, EyeOff, Mail, Lock } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
  
//   const { login, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   if (isAuthenticated) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       await login(email, password);
//       toast({
//         title: "Welcome back!",
//         description: "You have successfully logged in.",
//       });
//       navigate("/dashboard");
//     } catch (error) {
//       toast({
//         title: "Login failed",
//         description: error instanceof Error ? error.message : "Please check your credentials and try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex">
//       {/* Left Panel - Branding */}
//       <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary to-accent relative overflow-hidden">
//         <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M30%2010c11.046%200%2020%208.954%2020%2020s-8.954%2020-20%2020S10%2041.046%2010%2030%2018.954%2010%2030%2010z%22%20fill%3D%22%23fff%22%20fill-opacity%3D%220.05%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
        
//         <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-primary-foreground">
//           <div className="w-20 h-20 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center mb-8 animate-fade-in">
//             <Leaf className="w-12 h-12" />
//           </div>
          
//           <h1 className="text-4xl font-bold mb-4 text-center animate-slide-up">
//             GreenField
//           </h1>
//           <p className="text-xl opacity-90 mb-2 animate-slide-up" style={{ animationDelay: "0.1s" }}>
//             Estate Management System
//           </p>
//           <p className="text-center opacity-75 max-w-md animate-slide-up" style={{ animationDelay: "0.2s" }}>
//             Efficiently manage your agricultural estates, track harvests, and oversee your workforce with our modern management platform.
//           </p>

//           <div className="mt-16 grid grid-cols-3 gap-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
//             <div className="text-center">
//               <p className="text-3xl font-bold">5+</p>
//               <p className="text-sm opacity-75">Estates</p>
//             </div>
//             <div className="text-center">
//               <p className="text-3xl font-bold">50+</p>
//               <p className="text-sm opacity-75">Workers</p>
//             </div>
//             <div className="text-center">
//               <p className="text-3xl font-bold">10k+</p>
//               <p className="text-sm opacity-75">Harvests</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Right Panel - Login Form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
//         <div className="w-full max-w-md animate-fade-in">
//           {/* Mobile Logo */}
//           <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
//             <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
//               <Leaf className="w-7 h-7 text-primary-foreground" />
//             </div>
//             <div>
//               <h1 className="font-bold text-xl text-foreground">GreenField</h1>
//               <p className="text-xs text-muted-foreground">Estate Management</p>
//             </div>
//           </div>

//           <div className="mb-8">
//             <h2 className="text-2xl font-bold text-foreground mb-2">Welcome back</h2>
//             <p className="text-muted-foreground">Enter your credentials to access your account</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div className="space-y-2">
//               <Label htmlFor="email">Email</Label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
//                 <Input
//                   id="email"
//                   type="email"
//                   placeholder="you@example.com"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="pl-10 h-11"
//                   required
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <div className="relative">
//                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
//                 <Input
//                   id="password"
//                   type={showPassword ? "text" : "password"}
//                   placeholder="••••••••"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="pl-10 pr-10 h-11"
//                   required
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
//                 >
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//             </div>

//             <div className="flex items-center justify-between">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input type="checkbox" className="w-4 h-4 rounded border-input text-primary focus:ring-primary" />
//                 <span className="text-sm text-muted-foreground">Remember me</span>
//               </label>
//               <a href="#" className="text-sm text-primary hover:underline">
//                 Forgot password?
//               </a>
//             </div>

//             <Button type="submit" className="w-full h-11" disabled={isLoading}>
//               {isLoading ? (
//                 <div className="flex items-center gap-2">
//                   <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
//                   <span>Signing in...</span>
//                 </div>
//               ) : (
//                 "Sign in"
//               )}
//             </Button>
//           </form>

//           <div className="mt-6 p-4 bg-muted/50 rounded-lg">
//             <p className="text-xs text-muted-foreground text-center">
//               Contact your administrator for account access
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Leaf, Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Redirect if already logged in
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password);

      toast({
        title: "Welcome back!",
        description: "You have successfully logged in.",
      });

      navigate("/dashboard");
    } catch (error) {
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "Please check your credentials and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-4">
            <Leaf className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold">Welcome Back</h2>
          <p className="text-muted-foreground text-sm">
            Sign in to continue to GreenField Estate Management System
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div>
            <Label>Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Login"}
          </Button>
        </form>

        <p className="text-sm text-center text-muted-foreground">
          Don't have an account?{" "}
          <span className="text-primary cursor-pointer" onClick={() => navigate("/register")}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
