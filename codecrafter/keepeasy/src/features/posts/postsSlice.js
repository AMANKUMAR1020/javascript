import { createEntityAdapter } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";
import { supabase } from "../../utils/supabase";

const blogsAdapter = createEntityAdapter({
  sortComparer: (a, b) => b.date.localeCompare(a.date),
});

const initialState = blogsAdapter.getInitialState();

export const extendedApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBlogs: builder.query({
      queryFn: async ({ from = 0, to = 10 }) => {
        const { data, error } = await supabase
          .from("blogsdev")
          .select("*")
          .range(from, to);

        if (error) return { error };
        return { data };
      },
      transformResponse: (responseData) => {
        const loadedBlogs = responseData.map((blog) => ({
          ...blog,
          reactions: blog.reactions || {
            thumbsUp: 0,
            wow: 0,
            heart: 0,
            rocket: 0,
            coffee: 0,
          },
        }));
        return blogsAdapter.setAll(initialState, loadedBlogs);
      },
      providesTags: (result) =>
        result?.ids
          ? [
              { type: "Blog", id: "LIST" },
              ...result.ids.map((id) => ({ type: "Blog", id })),
            ]
          : [{ type: "Blog", id: "LIST" }],
    }),

    getBlogById: builder.query({
      queryFn: async (id) => {
        const { data, error } = await supabase
          .from("blogsdev")
          .select("*")
          .eq("id", id)
          .single();

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, id) => [{ type: "Blog", id }],
    }),

    getBlogsByUserId: builder.query({
      queryFn: async ({ id, from = 0, to = 10 }) => {
        const { data:Blogs, error } = await supabase
          .from("blogsdev")
          .select("*")
          .eq("author_id", id)
          .range(from, to);

        if (error) return { error };
        return { data:Blogs };
      },
      transformResponse: (responseData) => {
        const loadedBlogs = responseData.map((blog) => ({
          ...blog,
          reactions: blog.reactions || {
            thumbsUp: 0,
            wow: 0,
            heart: 0,
            rocket: 0,
            coffee: 0,
          },
        }));
        return blogsAdapter.setAll(initialState, loadedBlogs);
      },
      providesTags: (result) =>
        result?.ids
          ? result.ids.map((id) => ({ type: "Blog", id }))
          : [],
    }),

    addNewBlog: builder.mutation({
      queryFn: async ({ author_id, title, content, github_link }) => {
        const { error } = await supabase.from("blogsdev").insert([
          {
            author_id,
            title,
            content,
            github_link,
            date: new Date().toISOString(),
          },
        ]);
        if (error) return { error };
        return { data: { success: true } };
      },
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),

    updateBlog: builder.mutation({
      queryFn: async ({ id, data }) => {
        const { error } = await supabase
          .from("blogsdev")
          .update(data)
          .eq("id", id);
        if (error) return { error };
        return { data: { success: true } };
      },
      invalidatesTags: (result, error, { id }) => [{ type: "Blog", id }],
    }),

    deleteBlog: builder.mutation({
      queryFn: async (id) => {
        const { error } = await supabase
          .from("blogsdev")
          .delete()
          .eq("id", id);
        if (error) return { error };
        return { data: { success: true } };
      },
      invalidatesTags: (result, error, id) => [{ type: "Blog", id }],
    }),

    addReaction: builder.mutation({
      queryFn: async ({ id, reactions }) => {
        const { error } = await supabase
          .from("blogsdev")
          .update({ reactions })
          .eq("id", id);
        if (error) return { error };
        return { data: { success: true } };
      },
      onQueryStarted: async ({ id, reactions }, { dispatch, queryFulfilled }) => {
        const patchResult = dispatch(
          extendedApiSlice.util.updateQueryData("getBlogs", undefined, (draft) => {
            const blog = draft.entities[id];
            if (blog) blog.reactions = reactions;
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: (result, error, { id }) => [{ type: "Blog", id }],
    }),
  }),
});

export const {
  useGetBlogsQuery,
  useGetBlogByIdQuery,
  useGetBlogsByUserIdQuery,
  useAddNewBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation,
  useAddReactionMutation,
} = extendedApiSlice;

























// import { createEntityAdapter } from "@reduxjs/toolkit";
// import { sub } from 'date-fns';
// import { apiSlice } from "../api/apiSlice";

// const postsAdapter = createEntityAdapter({
//     sortComparer: (a, b) => b.date.localeCompare(a.date)
// })

// const initialState = postsAdapter.getInitialState()

// export const extendedApiSlice = apiSlice.injectEndpoints({
//     endpoints: builder => ({
//         getPosts: builder.query({
//             query: () => '/posts',
//             transformResponse: responseData => {
//                 let min = 1;
//                 const loadedPosts = responseData.map(post => {
//                     if (!post?.date) post.date = sub(new Date(), { minutes: min++ }).toISOString();
//                     if (!post?.reactions) post.reactions = {
//                         thumbsUp: 0,
//                         wow: 0,
//                         heart: 0,
//                         rocket: 0,
//                         coffee: 0
//                     }
//                     return post;
//                 });
//                 return postsAdapter.setAll(initialState, loadedPosts)
//             },
//             providesTags: (result, error, arg) => [
//                 { type: 'Blog', id: "LIST" },
//                 ...result.ids.map(id => ({ type: 'Blog', id }))
//             ]
//         }),
//         getPostsByUserId: builder.query({
//             query: id => `/posts/?userId=${id}`,
//             transformResponse: responseData => {
//                 let min = 1;
//                 const loadedPosts = responseData.map(post => {
//                     if (!post?.date) post.date = sub(new Date(), { minutes: min++ }).toISOString();
//                     if (!post?.reactions) post.reactions = {
//                         thumbsUp: 0,
//                         wow: 0,
//                         heart: 0,
//                         rocket: 0,
//                         coffee: 0
//                     }
//                     return post;
//                 });
//                 return postsAdapter.setAll(initialState, loadedPosts)
//             },
//             providesTags: (result, error, arg) => [
//                 ...result.ids.map(id => ({ type: 'Blog', id }))
//             ]
//         }),
//         addNewPost: builder.mutation({
//             query: initialPost => ({
//                 url: '/posts',
//                 method: 'POST',
//                 body: {
//                     ...initialPost,
//                     userId: Number(initialPost.userId),
//                     date: new Date().toISOString(),
//                     reactions: {
//                         thumbsUp: 0,
//                         wow: 0,
//                         heart: 0,
//                         rocket: 0,
//                         coffee: 0
//                     }
//                 }
//             }),
//             invalidatesTags: [
//                 { type: 'Blog', id: "LIST" }
//             ]
//         }),
//         updatePost: builder.mutation({
//             query: initialPost => ({
//                 url: `/posts/${initialPost.id}`,
//                 method: 'PUT',
//                 body: {
//                     ...initialPost,
//                     date: new Date().toISOString()
//                 }
//             }),
//             invalidatesTags: (result, error, arg) => [
//                 { type: 'Blog', id: arg.id }
//             ]
//         }),
//         deletePost: builder.mutation({
//             query: ({ id }) => ({
//                 url: `/posts/${id}`,
//                 method: 'DELETE',
//                 body: { id }
//             }),
//             invalidatesTags: (result, error, arg) => [
//                 { type: 'Blog', id: arg.id }
//             ]
//         }),
//         addReaction: builder.mutation({
//             query: ({ postId, reactions }) => ({
//                 url: `posts/${postId}`,
//                 method: 'PATCH',
//                 // In a real app, we'd probably need to base this on user ID somehow
//                 // so that a user can't do the same reaction more than once
//                 body: { reactions }
//             }),
//             async onQueryStarted({ postId, reactions }, { dispatch, queryFulfilled }) {
//                 // `updateQueryData` requires the endpoint name and cache key arguments,
//                 // so it knows which piece of cache state to update
//                 const patchResult = dispatch(
//                     // updateQueryData takes three arguments: the name of the endpoint to update, the same cache key value used to identify the specific cached data, and a callback that updates the cached data.
//                     extendedApiSlice.util.updateQueryData('getPosts', 'getPosts', draft => {
//                         // The `draft` is Immer-wrapped and can be "mutated" like in createSlice
//                         const post = draft.entities[postId]
//                         if (post) post.reactions = reactions
//                     })
//                 )
//                 try {
//                     await queryFulfilled
//                 } catch {
//                     patchResult.undo()
//                 }
//             }
//         })
//     })
// })

// export const {
//     useGetPostsQuery,
//     useGetPostsByUserIdQuery,
//     useAddNewPostMutation,
//     useUpdatePostMutation,
//     useDeletePostMutation,
//     useAddReactionMutation
// } = extendedApiSlice
