import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
// @ts-ignore
import remarkGfm from "remark-gfm";
// @ts-ignore
import rehypeRaw from "rehype-raw";
import { supabase } from "../utils/supabase";

export default function Blog() {
  const { id } = useParams();
  const [markdown, setMarkdown] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!id) return;

    const handleContent = async () => {
      const { data, error: postgrestError } = await supabase
        .from("blogsdev")
        .select("github_link")
        .eq("id", id)
        .single();

      if (postgrestError) {
        console.error("Supabase fetch error:", postgrestError);
        setError("Failed to fetch GitHub link from database.");
        return;
      }

      if (data && data.github_link) {
        fetch(data.github_link)
          .then((res) => {
            if (!res.ok) throw new Error("Markdown file not found");
            return res.text();
          })
          .then(setMarkdown)
          .catch((err) => {
            console.error("Failed to load markdown from GitHub:", err);
            setError("Failed to load markdown file.");
          });
      } else {
        setError("GitHub link not found.");
      }
    };

    handleContent();
  }, [id]);

  return (
    <div className="p-6 max-w-3xl mx-auto prose prose-lg prose-slate dark:prose-invert">
      {error && <div className="text-red-500">{error}</div>}
      <ReactMarkdown
        children={markdown}
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
      />
    </div>
  );
}








// import { useEffect, useState } from "react";
// import ReactMarkdown from "react-markdown";

// export default function Blog() {
//   const [markdown, setMarkdown] = useState<string>("");
//   console.log(window.location.pathname);

//   useEffect(() => {
//     const url = "https://raw.githubusercontent.com/AMANKUMAR1020/keepeasymdx/blob/main/first.mdx";

//     fetch(url)
//       .then((res) => res.text())
//       .then(setMarkdown)
//       .catch((err) => console.error("Failed to load markdown from GitHub:", err));
//   }, []);

//   return (
//     <div className="p-6 max-w-3xl mx-auto prose">
//       <div>Aman Kumar</div>
//       <ReactMarkdown>{markdown}</ReactMarkdown>
//     </div>
//   );
// }
