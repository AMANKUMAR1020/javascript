import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import {
  useLoginUserMutation,
  useForgotPasswordMutation,
  useIsLoggedInQuery,
} from "../features/users/usersApiSlice";
import Users, { User } from "../utils/interface";

export default function Login() {
  const [form, setForm] = useState<Partial<Users>>({ email: "", password: "" });
  const [title, setTitle] = useState<"Login" | "Reset Password">("Login");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    data: isLoggedInData,
    isLoading: isFetchingIsLoggedInUser,
  } = useIsLoggedInQuery();

  const [loginUser, { isLoading: isLoggingIn }] = useLoginUserMutation();
  const [forgotPassword, { isLoading: isResetting }] = useForgotPasswordMutation();

  useEffect(() => {
    if (isLoggedInData?.isLogged) {
      window.location.href = "/dev";
    }
  }, [isLoggedInData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    const { email, password } = form;
    if (!email || !password) {
      setError("All fields are required.");
      setIsSubmitting(false);
      return;
    }

    try {
      const user:User = await loginUser({ email, password }).unwrap();
      if (!user?.id) {
        setError("User not found after login.");
        return;
      }

      const isAdmin = user//.user_metadata?.is_admin;
      window.location.href = isAdmin ? "/admin" : "/dev";
    } catch (err: any) {
      setError(err?.message || "Login failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    if (!form.email) {
      setError("Email is required for password reset.");
      setIsSubmitting(false);
      return;
    }

    try {
      await forgotPassword({ email: form.email }).unwrap();
      setSuccess("Password reset email sent.");
    } catch (err: any) {
      setError(err?.message || "Reset failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isFetchingIsLoggedInUser) return <div>Checking login status...</div>;

  const InputField = ({
    id,
    type,
    label,
    value,
    onChange,
  }: {
    id: string;
    type: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }) => (
    <div className="mb-4">
      <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={id}
        required
        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        placeholder={`Enter your ${label.toLowerCase()}`}
      />
    </div>
  );

  const ErrorMessage = () =>{
    return error ? (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        <span className="block sm:inline">{error}</span>
      </div> 
    ) : <></>
  }

  const SuccessMessage = () =>{
      return success ? 
      (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <span className="block sm:inline">{success}</span>
        </div>
      ) : <></>
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>

        {title === "Login" && (
          <form onSubmit={onSubmit}>
            <InputField id="email" type="email" label="Email" value={form.email || ""} onChange={handleChange} />
            <InputField id="password" type="password" label="Password" value={form.password || ""} onChange={handleChange} />
            <ErrorMessage />
            <button
              type="submit"
              disabled={isLoggingIn || isSubmitting}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
            >
              {isLoggingIn || isSubmitting ? "Logging in..." : "Login"}
            </button>
          </form>
        )}

        {title === "Reset Password" && (
          <form onSubmit={handleResetPassword}>
            <InputField id="email" type="email" label="Email" value={form.email || ""} onChange={handleChange} />
            <ErrorMessage />
            <SuccessMessage/>
            <button
              type="submit"
              disabled={isResetting || isSubmitting}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
            >
              {isResetting || isSubmitting ? "Sending..." : "Send Reset Email"}
            </button>
          </form>
        )}

        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 hover:text-blue-700">
            Sign up
          </Link>
        </p>

        {title === "Login" ? (
          <p className="text-center text-gray-600 mt-4">
            Forgot password?{" "}
            <span
              onClick={() => {
                setError(null);
                setSuccess(null);
                setTitle("Reset Password");
              }}
              className="text-blue-500 hover:text-blue-700 cursor-pointer"
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-center text-gray-600 mt-4">
            Back to{" "}
            <span
              onClick={() => {
                setError(null);
                setSuccess(null);
                setTitle("Login");
              }}
              className="text-blue-500 hover:text-blue-700 cursor-pointer"
            >
              Login
            </span>
          </p>
        )}
      </div>
    </div>
  );
}

















// import { Link } from "react-router-dom";
// import Users from "../utils/interface";
// import React, { useEffect, useState } from "react";
// import { supabase } from "../utils/supabase";

// export default function Login() {
//   const [error, setError] = useState<string | null>(null);
//   const [title, setTitle] = useState<string>("Login");
//   const [form, setForm] = useState<Partial<Users>>({
//     email: "",
//     password: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(()=>{
//     const user = localStorage.getItem('user');
//     if(user.session !== null){
//       window.location.href = "/dev"
//     }
//   },[])

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setError(null);
//     setIsSubmitting(true);

//     if (!form.email || !form.password) {
//       setError("All fields are required.");
//       setIsSubmitting(false);
//       return;
//     }
//     const { data, error: AuthError } = await supabase.auth.signInWithPassword({
//       email: form.email,
//       password: form.password,
//     });

//     const user = data?.user;

//     if (!user) {
//       setError("User not found after login.");
//       return;
//     }

//     if (!localStorage.getItem("author_id")) {
//       localStorage.setItem("author_id", user.id);
//     }

//     if (AuthError) {
//       setError(AuthError.message);
//       setIsSubmitting(false);
//       return;
//     }

//     if(user?.user_metadata.is_admin){
//       window.location.href = "/admin";
//     }else{
//       window.location.href = "/dev";
//     }
//   };

//   const handleResetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setError(null);
//     setIsSubmitting(true);

//     if (!form.email) {
//       setError("Email is required for password reset.");
//       setIsSubmitting(false);
//       return;
//     }

//     const { error: resetError } = await supabase.auth.resetPasswordForEmail(form.email);

//     if (resetError) {
//       setError(resetError.message);
//     } else {
//       setError("Password reset email sent.");
//     }
//     setIsSubmitting(false);
//   };

//   return (
//     <div className="min-h-screen flex justify-center items-center bg-gray-100">
//       <div className="bg-white p-8 rounded shadow-md w-96">
//         <h2 className="text-2xl font-bold mb-4">{title}</h2>
//         {title === "Login" && (
//           <form onSubmit={onSubmit}>
//             <div className="mb-4">
//               <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
//               <input type="email" id="email" name="email" value={form.email} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Enter your email" />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">Password</label>
//               <input type="password" id="password" name="password" value={form.password} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Enter your password" />
//             </div>
//             {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4"><span className="block sm:inline">{error}</span></div>}
//             <button type="submit" disabled={isSubmitting} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full">{isSubmitting ? "Logging in..." : "Login"}</button>
//           </form>
//         )}
//         {title === "Reset Password" && (
//           <form onSubmit={handleResetPassword}>
//             <div className="mb-4">
//               <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
//               <input type="email" id="email" name="email" value={form.email} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" placeholder="Enter your email" />
//             </div>
//             {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4"><span className="block sm:inline">{error}</span></div>}
//             <button type="submit" disabled={isSubmitting} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full">{isSubmitting ? "Sending..." : "Send Reset Email"}</button>
//           </form>
//         )}
//         <p className="text-center text-gray-600 mt-4">Don't have an account? <Link to="/register" className="text-blue-500 hover:text-blue-700">Sign up</Link></p>
//         {title === "Login" && (
//           <p className="text-center text-gray-600 mt-4">reset password? <span className="text-blue-500 hover:text-blue-700 cursor-pointer" onClick={() => setTitle("Reset Password")}>Click here</span></p>
//         )}
//         {title === "Reset Password" && (
//           <p className="text-center text-gray-600 mt-4">Back to <span className="text-blue-500 hover:text-blue-700 cursor-pointer" onClick={() => setTitle("Login")}>Login</span></p>
//         )}
//       </div>
//     </div>
//   );
// }