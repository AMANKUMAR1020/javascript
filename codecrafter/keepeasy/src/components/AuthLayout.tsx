import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase";

export default function AuthLayout() {
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

    // const checkUserAndInsert = async () => {
    //   const { data: { user }, error: getUserError } = await supabase.auth.getUser();
    //   if (getUserError || !user) {
    //     setError(getUserError?.message || "Failed to get user data");
    //     return;
    //   }

    //   setUser(user);
    //   console.log("Authenticated user:", user);

    //   // Check if user already exists in the Users table
    //   const { data: existingUser, error: fetchError } = await supabase
    //     .from("Users")
    //     .select("*")
    //     .eq("id", user.id)
    //     .single();

    //   if (!existingUser) {
    //     const { error: dbError } = await supabase.from("Users").insert({
    //       id: user.id,
    //       email: user.email,
    //       username: user.user_metadata?.username || null, // adjust this if needed
    //     });

    //     if (dbError) {
    //       setError(dbError.message);
    //     } else {
    //       console.log("User inserted successfully");
    //     }
    //   } else {
    //     console.log("User already exists");
    //   }
    // };

    // checkUserAndInsert();

  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <Outlet />
    </div>
  );
}
