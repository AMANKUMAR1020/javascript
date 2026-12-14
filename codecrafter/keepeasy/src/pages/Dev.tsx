import { useEffect } from "react";
import { useGetUserQuery } from "../features/users/usersApiSlice";

export default function Dev() {

  const { data: user, isLoading: isFetchingLoginUser } = useGetUserQuery(undefined)

  useEffect(() => {
    const checkUser = async () => {
    if (Array.isArray(user) && user.length > 0 && !isFetchingLoginUser) {
        console.log(user, isFetchingLoginUser);
    } else {
        console.log("Go register first");
    }
  };
    checkUser();
  }, [user]);
  
  return (
    <div className="container mx-auto p-4 mt-10 max-w-lg flex justify-between">
      <button onClick={()=>{window.location.href='/dev/new'}} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Create</button>
      <button onClick={()=>{window.location.href='/dev/blogs'}} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">View Blogs</button>
    </div>
  );
}




// import { useState, useEffect } from 'react'
// import { supabase } from '../utils/supabase'

// function Page() {
//   const [todos, setTodos] = useState([])

//   useEffect(() => {
//     function getTodos() {
//       const { data: todos } = await supabase.from('todos').select()

//       if (todos.length > 1) {
//         setTodos(todos)
//       }
//     }

//     getTodos()
//   }, [])

//   return (
//     <div>
//       {todos.map((todo) => (
//         <li key={todo}>{todo}</li>
//       ))}
//     </div>
//   )
// }
// export default Page





