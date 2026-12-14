import { useState } from "react";
import Compressor from "compressorjs";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
// import { app } from "../utils/firebaseConfig";
import { storage } from "../utils/firebaseConfig";


export default function Images({ blog_id }: { blog_id: string }) {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadUrl, setUploadUrl] = useState<string>("");

  const handleAddImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    new Compressor(file, {
      quality: 0.3,
      success(result: File) {
        setImage(result);
        const url = URL.createObjectURL(result);
        setPreview(url);
      },
      error(err) {
        console.error("Compression Error:", err.message);
      },
    });
  };

  const handleCancel = () => {
    setImage(null);
    setPreview(null);
    setUploadUrl("");
  };

  // const handleSubmitToFirebase = async () => {
  //   if (!image) return;
  //   const storage = getStorage();
  //   const storageRef = ref(storage, `images/${image.name}`);
  //   const uploadTask = uploadBytesResumable(storageRef, image);

  //   uploadTask.on(
  //     "state_changed",
  //     (snapshot) => {
  //       const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
  //       console.log(`Upload is ${progress.toFixed(0)}% done`);
  //     },
  //     (error) => {
  //       console.error("Upload Error:", error.message);
  //     },
  //     () => {
  //       getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
  //         setUploadUrl(downloadURL);
  //         console.log("File available at:", downloadURL);
  //       });
  //     }
  //   );
  // };

  const handleSubmitToFirebase = async () => {
  if (!image) return;

  const storageRef = ref(storage, `images/${blog_id}/${image.name}`);
  const uploadTask = uploadBytesResumable(storageRef, image);

  uploadTask.on(
    "state_changed",
    (snapshot) => {
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      console.log(`Upload is ${progress.toFixed(0)}% done`);
    },
    (error) => {
      console.error("Upload Error:", error.message);
    },
    () => {
      getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
        setUploadUrl(downloadURL);
        console.log("File available at:", downloadURL);
      });
    }
  );
};

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!image) return;

    await handleSubmitToFirebase();
    setImage(null);
    setPreview(null);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Upload Blog Image</h2>

      {preview && (
        <div className="relative w-40 h-40 mb-4 rounded overflow-hidden shadow-md">
          <img src={preview} alt="Preview" className="object-cover w-full h-full rounded" />
          <button
            onClick={handleCancel}
            className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white text-sm px-2 py-1 rounded-full shadow-md"
            title="Remove Image"
          >
            ×
          </button>
        </div>
      )}

      {uploadUrl && (
        <div className="mb-4">
          <p className="text-green-600 text-sm">Image URL:</p>
          <a href={uploadUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 break-all text-sm underline">
            {uploadUrl}
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleAddImage}
          className="p-2 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />

        <button
          type="submit"
          disabled={!image}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Upload Image
        </button>
      </form>
    </div>
  );
}




// export default function Images({ blog_id}:{blog_id : string}){
//   const [images, setImages] = useState<Array<string>>(new Array());
//   const [image, setImage] = useState<string>("");


//   const handleAddImage = () => {
//     if(image.length){
//       setImages([...images, image])
//     }
//     setImage("")
//   };

//   const handleCancel = (removeImage: string) => {
//     setImages(images.filter(img => img !== removeImage))
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if(blog_id.length === 0){
//       alert("first create a title and content")
//     }

//     //const blog_id = '4f7369f6-5f67-4747-9f25-4ee39546199a';

//     // if (images.length > 0) {
//     //   const { data: existingImages } = await supabase
//     //     .from('images')
//     //     .select('image')
//     //     .eq('blog_id', blog_id);

//     //   const existingImageValues = existingImages?.map(({ image }) => image) || [];

//     //   const newImages = images.filter(image => !existingImageValues.includes(image));

//     //   if (newImages.length > 0) {
//       if (images.length > 0) {
//         const imageInserts = images.map((image) => ({
//           blog_id,
//           image,
//         }));

//         const { data, error } = await supabase.from('images').insert(imageInserts);

//         console.log(imageInserts);
//         if (error) {
//           console.error("image insert error:", error.message);
//         }
//       // } else {
//       //   console.log("No new images to add.");
//       // }
//     }
//   };

//   return (
//     <div className="flex flex-col p-4">
//       <div className="flex flex-wrap gap-2 mb-4">
//         {images.map((image, index) => (
//           <span
//             key={index}
//             className="bg-blue-300 text-slate-600 rounded-md py-1 px-2 flex items-center"
//           >
//             {image}
//             <button
//               onClick={() => handleCancel(image)}
//               className="ml-2 hover:bg-blue-400 rounded-full p-1"
//             >
//               X
//             </button>
//           </span>
//         ))}
//       </div>
//       <form onSubmit={handleSubmit} className="flex gap-2">
//         <input
//           type="text"
//           value={image}
//           onChange={(e) => setImage(e.target.value)}
//           className="p-2 border border-gray-300 rounded text-slate-700"
//           placeholder="Add image URL"
//           onKeyDown={(e) => {
//           if (e.key === 'Enter') {
//             e.preventDefault();
//             handleAddImage();
//           }
//         }}
//         />
//         <button
//           type="button"
//           onClick={handleAddImage}
//           className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//         >
//           Add
//         </button>
//         <button
//           type="submit"
//           className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

// export default function Images({blog_id}:{blog_id:string}){
//   const [images, setImages] = useState<Array<string>>(new Array());
//   const [image, setImage] = useState<string>("");


//   const handleAddImage = () => {
//     if(image.length){
//       setImages([...images, image])
//     }
//     setImage("")
//   };

//   const handleCancel = (removeImage: string) => {
//     setImages(images.filter(img => img !== removeImage))
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     //const blog_id = '4f7369f6-5f67-4747-9f25-4ee39546199a';

//     // if (images.length > 0) {
//     //   const { data: existingImages } = await supabase
//     //     .from('images')
//     //     .select('image')
//     //     .eq('blog_id', blog_id);

//     //   const existingImageValues = existingImages?.map(({ image }) => image) || [];

//     //   const newImages = images.filter(image => !existingImageValues.includes(image));

//     //   if (newImages.length > 0) {
//     //     const imageInserts = newImages.map((image) => ({
//     //       blog_id,
//     //       image,
//     //     }));

//     //     const { data, error } = await supabase.from('images').insert(imageInserts);

//     //     console.log(imageInserts);
//     //     if (error) {
//     //       console.error("image insert error:", error.message);
//     //     }
//     //   } else {
//     //     console.log("No new images to add.");
//     //   }
//     // }
//   };

//   return (
//     <div className="flex flex-col p-4">
//       <div className="flex flex-wrap gap-2 mb-4">
//         {images.map((image, index) => (
//           <span
//             key={index}
//             className="bg-blue-300 text-slate-600 rounded-md py-1 px-2 flex items-center"
//           >
//             {image}
//             <button
//               onClick={() => handleCancel(image)}
//               className="ml-2 hover:bg-blue-400 rounded-full p-1"
//             >
//               X
//             </button>
//           </span>
//         ))}
//       </div>
//       <form onSubmit={handleSubmit} className="flex gap-2">
//         <input
//           type="text"
//           value={image}
//           onChange={(e) => setImage(e.target.value)}
//           className="p-2 border border-gray-300 rounded text-slate-700"
//           placeholder="Add image URL"
//           onKeyDown={(e) => {
//           if (e.key === 'Enter') {
//             e.preventDefault();
//             handleAddImage();
//           }
//         }}
//         />
//         <button
//           type="button"
//           onClick={handleAddImage}
//           className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//         >
//           Add
//         </button>
//         <button
//           type="submit"
//           className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }


