// BlogListComponent.tsx
import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase";
import { Link } from "react-router-dom";
import { CalendarSync, Send } from "lucide-react";

export interface BlogList {
  id: string;
  title: string;
  content: string;
  created_at: string;
  author_id: string;
}

export default function BlogListComponent() {
  const [blogs, setBlogs] = useState<BlogList[]>([]);
  const [pageNumber, setPageNumber] = useState<number>(0);
  const limit = 10;

  const handleBlogs = async () => {
    const from = pageNumber * limit;
    const to = from + limit - 1;
    const { data: blogsdev, error } = await supabase
      .from("blogsdev")
      .select("*")
      .range(from, to);

    if (error) console.error("Error fetching blogs:", error);
    if (blogsdev) setBlogs(blogsdev);
  };

  const handleNext = () => setPageNumber(pageNumber + 1);
  const handlePrev = () => setPageNumber((prev) => Math.max(0, prev - 1));

  useEffect(() => {
    handleBlogs();
  }, [pageNumber]);

  return (
    <div className="container mx-auto p-4 mt-4">
      <div className="flex justify-between mb-4">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={handlePrev}
          disabled={pageNumber === 0}
        >
          Back
        </button>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={handleNext}
        >
          Next
        </button>
      </div>

      <div>
        {blogs.map((blog) => (
          <Blog key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}

function Blog({ blog }: { blog: BlogList }) {
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);
  const [onEdit, setOnEdit] = useState<boolean>(false);
  const [hashTag, setHashTag] = useState<string[]>([]);

  const handleEdit = async () => {
    const { error } = await supabase
      .from("blogsdev")
      .update({ title, content })
      .eq("id", blog.id);

    if (error) {
      console.error("Update failed", error);
    } else {
      setOnEdit(false);
    }
  };

  useEffect(() => {
    const fetchTags = async () => {
      const { data, error } = await supabase
        .from("hashtags")
        .select("tag")
        .eq("blog_id", blog.id);

      if (error) {
        console.error("Error fetching hashtags:", error);
      } else if (data) {
        setHashTag(data.map((d: { tag: string }) => d.tag));
      }
    };

    fetchTags();
  }, [blog.id]);

  return (
    <div className="bg-white shadow-md p-4 mb-4 rounded-lg">
      <div>
        {onEdit ? (
          <>
            <input
              className="text-2xl font-bold mb-2 text-slate-600 w-full"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className="text-gray-600 mb-4 w-full"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </>
        ) : (
          <Link to={`/dev/blogs/${blog.id}`}>
            <h2 className="text-2xl font-bold mb-2 text-slate-600">{title}</h2>
            <p className="text-gray-600 mb-4">{content}</p>
          </Link>
        )}
      </div>

      <p className="text-gray-500 font-semibold">
        {new Intl.DateTimeFormat("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date(blog.created_at))}
      </p>

      <p className="text-blue-500 font-thin flex flex-wrap gap-2">
        {hashTag.map((tag, index) => (
          <span key={index}>#{tag}</span>
        ))}
      </p>

      <div className="flex justify-end w-full">
        {onEdit ? (
          <CalendarSync
            onClick={handleEdit}
            className="m-2 p-1 size-10 text-green-600 hover:bg-slate-200 hover:rounded-lg cursor-pointer"
          />
        ) : (
          <Send
            onClick={() => setOnEdit(true)}
            className="m-2 p-1 size-10 text-gray-500 hover:bg-slate-200 hover:rounded-lg cursor-pointer"
          />
        )}
      </div>
    </div>
  );
}
