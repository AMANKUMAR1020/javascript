import { Suspense, useEffect, useState } from "react";
import { useGetUserQuery } from "../features/users/usersApiSlice";
import { useDeleteBlogMutation, useGetBlogsByUserIdQuery, useUpdateBlogMutation } from "../features/posts/postsSlice";

export interface User {
  id: string;
  email: string;
  username?: string;
  avatar?: string;
  is_admin?: boolean;
}
interface CustomUser extends User {
  user_metadata: {
    email: string;
    username: string;
    avatar: string;
    is_admin: boolean;
  };
}
type Blog = {
  content: string;
  created_at: string;
  github_link: string;
  id: string;
  title: string;
}
export default function Profile() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);

  const { data: user, isLoading: isFetchingLoginUser } = useGetUserQuery(undefined)


  useEffect(() => {
    if (user && user.user && user.user.user_metadata) {
      setIsAuthenticated(true);

      setUserInfo({
        id: user.user.id,
        email: user.user.user_metadata.email,
        username: user.user.user_metadata.username,
        avatar: user.user.user_metadata.avatar,
        is_admin: user.user.user_metadata.is_admin
      });
      console.log(userInfo);
    }
  }, [user]);


  if (!isAuthenticated || !userInfo) {
    return (
      <div className="flex flex-col justify-center items-center mt-10">
        <p className="mb-4">You are not authenticated. Please register or log in first. 🚫</p>
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => window.history.back()}
        >
          Go Back 🔙
        </button>
      </div>
    );
  }


  return (
    <div className="w-full h-full relative">
      <h1 className="text-2xl font-bold mb-4">👤 Welcome to your profile, {userInfo.username}!</h1>
      <div>
        <h2>{userInfo.id}</h2>
        <h2>{userInfo.username}</h2>
        <h2>{userInfo.email}</h2>
        <h2>{userInfo.avatar}</h2>
        <h2>{userInfo.is_admin}</h2>
      </div>
      <Suspense fallback={<div>Loading...⏳</div>}>
        <MyBloglist id={userInfo.id} />
      </Suspense>
    </div>
  );
}

function MyBloglist({ id } : { id : string}) {
  const limit = 10;
  const [pageNumber, setPageNumber] = useState(0);
  const from = pageNumber * limit;
  const to = from + limit - 1;

  const { data:Blogs, isLoading } = useGetBlogsByUserIdQuery({ id, from, to });

  const handleNext = () => setPageNumber((prev) => prev + 1);
  const handlePrev = () => setPageNumber((prev) => Math.max(0, prev - 1));

  if (isLoading) return <div>Loading...🌀</div>;
 
  return (
    <div className="space-y-4">
      {Blogs.map((blogId: any) => (
        <Blog key={blogId.id} blogId={blogId} />        
      ))}
      <div className="space-x-2">
        <button onClick={handlePrev} className="px-3 py-1 bg-gray-300 rounded">⬅️ Prev</button>
        <button onClick={handleNext} className="px-3 py-1 bg-gray-300 rounded">Next ➡️</button>
      </div>
    </div>
  );
}


function Blog({ blogId }: { blogId : Blog}) {
  const [editBlog, setEditBlog] = useState(false);
  const [form, setForm] = useState({ title: blogId.title, content: blogId.content });

  const [updateBlog] = useUpdateBlogMutation();
  const [deleteBlog] = useDeleteBlogMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditBlog = () => {
    updateBlog({ id: blogId.id, data: form });
    setEditBlog(false);
  };

  const handleDelete = () => {
    deleteBlog(blogId.id);
  };


  return (
    <div className="border p-4 rounded shadow">
      {editBlog ? (
        <div className="space-y-2">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full border px-2 py-1 text-slate-700"
          />
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="Content"
            className="w-full border px-2 py-1 text-slate-600"
          />
          <button onClick={handleEditBlog} className="bg-green-500 text-white px-3 py-1 rounded">✅ Save</button>
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-semibold">📝 {form.title || "Untitled"}</h3>
          <p>{form.content || "No content"}</p>
          <div className="mt-2 space-x-2">
            <button onClick={() => setEditBlog(true)} className="bg-yellow-400 px-3 py-1 rounded">✏️ Edit</button>
            <button onClick={handleDelete} className="bg-red-500 text-white px-3 py-1 rounded">🗑️ Delete</button>
          </div>
        </div>
      )}
    </div>
  );
}
