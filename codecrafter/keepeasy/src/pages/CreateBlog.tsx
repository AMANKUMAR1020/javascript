import { useState, useEffect } from "react"
import { supabase } from "../utils/supabase"
import Images from "../components/Images"
import { useGetUserQuery } from "../features/users/usersApiSlice"


export default function CreateBlog(){

  const [author_id, setAuthor_id] = useState<string>()
  const [title, setTitle] = useState<string>("")
  const [content, setContent] = useState<string>("")
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [blog_id, setBlog_id] = useState<string>("")
  const [github_link, setGithub_link] = useState<string>("")



  const { data: user, isLoading: isFetchingLoginUser } = useGetUserQuery(undefined)


  useEffect(() => {
    if (user && user.user && user.user.user_metadata) {
      setAuthor_id(user.user.id);
    }
  }, [user]);


  const handleCreate = async (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if (!title || !content || !author_id) {
      setError("All fields are required.");
      return;
    }
    console.log(title, content, author_id)

    const { data, error: dbError } = await supabase.from("blogsdev").insert({
        author_id,
        title,
        content,
        github_link
      }).select('id');

      if (dbError) {
        setError(dbError.message);
      } else {
        // const blog_id = data[0].id;
        // console.log(blog_id);
        setBlog_id(data[0].id)
        setSuccess("New Blog created successfully");
        setTitle("");
        setContent("");
        setGithub_link("");
      }
    
  }



    return(<>
        <h1 className="text-3xl font-bold mb-4">Create a new blog post</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-500 mb-4">{success}</p>}
        <form onSubmit={handleCreate} className="flex flex-col">
        <label className="mb-2">Title:</label>
        <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Enter title"
            className="p-2 mb-4 border border-gray-300 rounded text-slate-600"
        />
        <label className="mb-2">Github Link in "row" :</label>
        <input 
            type="text" 
            value={github_link} 
            onChange={(e) => setGithub_link(e.target.value)} 
            placeholder="Enter Github_link 'Blog Link'"
            className="p-2 mb-4 border border-gray-300 rounded text-slate-600"
        />
        <label className="mb-2">Content:</label>
        <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            placeholder="Enter content"
            className="p-2 mb-4 border border-gray-300 rounded h-40  text-slate-600"
        />
        <button onClick={()=>{window.location.href='/login'}} className="p-2 m-2 w-20 h-25 text-slate-600 rounded-lg border border-sky-500 bg-transparent hover:bg-slate-900 hover:text-white delay-150 duration-200">Back</button>
        <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Create</button>
        </form>
        <Tags blog_id={blog_id}/>
        <Iframe blog_id={blog_id}/>
        <Images blog_id={blog_id}/>
    </>)
}










function Iframe({ blog_id}:{blog_id : string}){
  const [iframes, setIframes] = useState<Array<string>>(new Array());
  const [iframe, setIframe] = useState<string>("");


  const handleAddTag = () => {
    if(iframe.length){
      setIframes([...iframes, iframe])
    }
    setIframe("")
  };

  const handleCancel = (removeIframe: string) => {
    setIframes(iframes.filter(iframe => iframe !== removeIframe))
  };

  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  // e.preventDefault();

  // const blog_id = '4f7369f6-5f67-4747-9f25-4ee39546199a';

  // if (iframes.length > 0) {
  //   const { data: existingIframes } = await supabase
  //     .from('iframes')
  //     .select('iframe')
  //     .eq('blog_id', blog_id);

  //   const existingIframeValues = existingIframes?.map(({ iframe }) => iframe) || [];

  //   const newIframes = iframes.filter(iframe => !existingIframeValues.includes(iframe));

  //   if (newIframes.length > 0) {
  //     const iframeInserts = newIframes.map((iframe) => ({
  //       blog_id,
  //       iframe,
  //     }));

  //     const { data, error } = await supabase.from('iframes').insert(iframeInserts);

  //     console.log(iframeInserts);
  //     if (error) {
  //       console.error("iframe insert error:", error.message);
  //     }
  //   } else {
  //     console.log("No new iframes to add.");
  //   }
  // }
  // };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    //const blog_id = '4f7369f6-5f67-4747-9f25-4ee39546199a';
    if(blog_id.length === 0){
      alert("first create a title and content")
    }

    if (iframes.length > 0) {
      const iframeInserts = iframes.map((iframe) => ({
        blog_id,
        iframe,
      }));

      const { data, error } = await supabase.from('iframes').insert(iframeInserts);

      console.log(iframeInserts);
      if (error) {
        console.error("iframe insert error:", error.message);
      }
    }
  };

  return (
    <div className="flex flex-col p-4">
      <div className="flex flex-wrap gap-2 mb-4">
        {iframes.map((iframe, index) => (
          <span
            key={index}
            className="bg-blue-300 text-slate-600 rounded-md py-1 px-2 flex items-center"
          >
            {iframe}
            <button
              onClick={() => handleCancel(iframe)}
              className="ml-2 hover:bg-blue-400 rounded-full p-1"
            >
              X
            </button>
          </span>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={iframe}
          onChange={(e) => setIframe(e.target.value)}
          className="p-2 border border-gray-300 rounded text-slate-700"
          placeholder="Add Iframe"
          onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTag();
          }
        }}
        />
        <button
          type="button"
          onClick={handleAddTag}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add
        </button>
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

function Tags({ blog_id}:{blog_id : string}) {
  const [tags, setTags] = useState<Set<string>>(new Set());
  const [tag, setTag] = useState<string>("");

  const handleAddTag = () => {
    if (tag.trim() !== "") {
      setTags((prevTags) => {
        const newTags = new Set(prevTags);
        newTags.add(tag.trim());
        return newTags;
      });
      setTag("");
    }
  };

  const handleCancel = (removeTag: string) => {
    setTags((prevTags) => {
      const newTags = new Set(prevTags);
      newTags.delete(removeTag);
      return newTags;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(blog_id.length === 0){
      alert("first create a title and content")
    }


    //const blog_id = '4f7369f6-5f67-4747-9f25-4ee39546199a';

    if (tags.size > 0) {
    //  to store distinct tag only for every paticular blog_id
    // const existingTags = await supabase
    //   .from('hashtags')
    //   .select('tag')
    //   .eq('blog_id', blog_id);      

      // const newTags = Array.from(tags).filter((tag) => {
      //   return !existingTags.data?.some((existingTag) => existingTag.tag === tag);
      // });

      // if (newTags.length > 0) {
      // const tagInserts = newTags.map((tag) => ({
      const tagInserts = Array.from(tags).map((tag) => ({
        blog_id,
        tag,
      }));

      const { data, error } = await supabase.from('hashtags').insert(tagInserts);

      console.log(tagInserts);
      if (error) {
        console.error("Tag insert error:", error.message);
      }
    }
  // }else{
  //   console.log("No new tags to add.");
  // }
  // }
};

  return (
    <div className="flex flex-col p-4">
      <div className="flex flex-wrap gap-2 mb-4">
        {Array.from(tags).map((tag, index) => (
          <span
            key={index}
            className="bg-blue-300 text-slate-600 rounded-md py-1 px-2 flex items-center"
          >
            {tag}
            <button
              onClick={() => handleCancel(tag)}
              className="ml-2 hover:bg-blue-400 rounded-full p-1"
            >
              X
            </button>
          </span>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="p-2 border border-gray-300 rounded text-slate-700"
          placeholder="Add tag"
          onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTag();
          }
        }}
        />
        <button
          type="button"
          onClick={handleAddTag}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add
        </button>
        <button
          type="submit"
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
