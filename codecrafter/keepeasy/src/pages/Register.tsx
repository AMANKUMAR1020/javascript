import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useIsLoggedInQuery, useRegisterUserMutation } from "../features/users/usersApiSlice";
import Users from "../utils/interface";

export default function Register() {
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Partial<Users>>({
    email: "",
    password: "",
    username: "",
  });

  const {
    data: isLoggedIn,
    isLoading: isFetchingIsLoggedInUser,
  } = useIsLoggedInQuery(undefined);

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  // Redirect if already logged in
  useEffect(() => {
    if (isLoggedIn?.isLogged) {
      console.log("You are already logged in");
      window.location.href = "/dev";
    }
  }, [isLoggedIn]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const { email, password, username } = form;

    if (!email || !password || !username) {
      setError("All fields are required.");
      return;
    }

    try {
      const response = await registerUser({ email, password, username }).unwrap();

      if (response?.id) {
        localStorage.setItem("author_id", response.id);
        window.location.href = "/profile";
      } else {
        setError("Registration failed. No user ID returned.");
      }
    } catch (err: any) {
      setError(err?.message || "Registration failed.");
    }
  };

  if (isFetchingIsLoggedInUser) {
    return <div>Checking login status...</div>;
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border border-gray-200 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-4">Register</h2>
      <form onSubmit={onSubmit} className="text-slate-600">
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email || ""}
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
          autoComplete="email"
        />
        <input
          name="username"
          type="text"
          placeholder="Username"
          value={form.username || ""}
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
          autoComplete="username"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password || ""}
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded-md"
          autoComplete="new-password"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="w-full p-2 bg-green-500 text-white rounded-md hover:bg-green-600"
        >
          {isLoading ? "Registering..." : "Register"}
        </button>
      </form>

      {error && <p className="text-red-500 text-center mt-2">{error}</p>}

      <p className="text-center mt-4">
        Already have an account?{" "}
        <Link to="/login" className="text-green-500 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
