



import { createSlice, createEntityAdapter } from '@reduxjs/toolkit';
import { User } from '../../utils/interface';

const usersAdapter = createEntityAdapter<User>();

const initialState = usersAdapter.getInitialState();

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: usersAdapter.setAll,
    clearUsers: usersAdapter.removeAll,
  },
});

export const { setUsers, clearUsers } = userSlice.actions;

export const userSelectors = usersAdapter.getSelectors(
  (state: any) => state.users
);

export default userSlice.reducer;

















// // features/users/usersApiSlice.ts
// import { createEntityAdapter } from '@reduxjs/toolkit';
// import { apiSlice } from '../api/apiSlice';
// import { supabase } from '../../utils/supabase';
// import { User } from '../../utils/interface';

// const usersAdapter = createEntityAdapter<User>();
// const initialState = usersAdapter.getInitialState();

// export const usersApiSlice = apiSlice.injectEndpoints({
//   endpoints: (builder) => ({
//     getUser: builder.query({
//       queryFn: async () => {
//         try {
//           console.log(initialState.entities)
//           return { data: initialState.entities }; // Must wrap in { data }

//         } catch (err: any) {
//           return { error: err };
//         }
//       },
//     }),

//     registerUser: builder.mutation({
//       queryFn: async ({ email, password, username }: { email: string; password: string; username: string }) => {
//         const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
//           email,
//           password,
//           options: {
//             data: {
//               username,
//               avatar: '',
//               is_admin: false,
//             },
//           },
//         });

//         if (signUpError) return { error: signUpError };
        
//         const user = signUpData?.user;
//         if (!user || !user.id) return { error: new Error('User not created') };

//         const normalizedData = {
//             id: user.id,
//             email: user.email ?? '',
//             username: username,
//             avatar: '',
//             is_admin: false,
//           };

//         return { data: normalizedData };
//       },
//       invalidatesTags: [{ type: 'User', id: 'LIST' }],
//     }),

//     authUser: builder.mutation({
//       queryFn: async () => {
//         try {
//           const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

//           if (sessionError) {
//             return { error: sessionError };
//           }
//           console.log(sessionData)

//           const session = sessionData.session;

//           if (!session || !session.user) {
//             return { error: "No active session found" };
//           }

//           const user = session.user;

//           // Check if user exists
//           const { data: existingUser, error: fetchError } = await supabase
//             .from("users")
//             .select("id")
//             .eq("id", user.id)
//             .single();

//           if (fetchError && fetchError.code !== "PGRST116") {
//             // Only handle actual fetch errors
//             return { error: fetchError };
//           }

//           if (!existingUser) {
//             const { error: dbError } = await supabase.from("users").insert({
//               id: user.id,
//               email: user.email,
//               username: user.user_metadata.username,
//             });

//             if (dbError) {
//               return { error: dbError };
//             }
//           }

//           const normalizedData = usersAdapter.setAll(initialState, [
//           {
//             id: user.id,
//             email: user.email ?? '',
//             username: user.user_metadata.username,
//             avatar: '',
//             is_admin: false,
//           },
//         ]);

//           return { data: normalizedData };
//         } catch (err: any) {
//           return { error: err };
//         }
//       },

//       invalidatesTags: [{ type: 'User', id: normalizedData.user.id }],
//     }),

//     loginUser: builder.mutation({
//       queryFn: async ({ email, password }: { email: string; password: string }) => {
//         const { data, error } = await supabase.auth.signInWithPassword({
//           email,
//           password,
//         });

//         if (error) return { error };
//         if (!data?.user) return { error: new Error('User not found') };

//         return { data: data.user };
//       },
//       invalidatesTags: [{ type: 'User', id: 'LIST' }],
//     }),

//     forgotPassword: builder.mutation({
//       queryFn: async ({ email }: { email: string }) => {
//         const { error } = await supabase.auth.resetPasswordForEmail(email);
//         if (error) return { error };
//         return { data: { success: true } };
//       },
//     }),

//     logoutUserLocally: builder.mutation({
//       queryFn: async () => {
//         const { error } = await supabase.auth.signOut({ scope: 'local' });
//         if (error) return { error };
//         return { data: { success: true } };
//       },
//       invalidatesTags: [{ type: 'User', id: 'LIST' }],
//     }),

//     logoutUserGlobally: builder.mutation({
//       queryFn: async () => {
//         const { error } = await supabase.auth.signOut();
//         if (error) return { error };
//         return { data: { success: true } };
//       },
//       invalidatesTags: [{ type: 'User', id: 'LIST' }],
//     }),
//   }),
// });

// export const {
//   useGetUserQuery,
//   useRegisterUserMutation,
//   useAuthUserMutation,
//   useLoginUserMutation,
//   useForgotPasswordMutation,
//   useLogoutUserLocallyMutation,
//   useLogoutUserGloballyMutation,
// } = usersApiSlice;










// import { createEntityAdapter } from "@reduxjs/toolkit";
// import { apiSlice } from "../api/apiSlice";

// const usersAdapter = createEntityAdapter()

// const initialState = usersAdapter.getInitialState()

// export const usersApiSlice = apiSlice.injectEndpoints({
//     endpoints: builder => ({
//         getUsers: builder.query({
//             query: () => '/users',
//             transformResponse: responseData => {
//                 return usersAdapter.setAll(initialState, responseData)
//             },
//             providesTags: (result, error, arg) => [
//                 { type: 'User', id: "LIST" },
//                 ...result.ids.map(id => ({ type: 'User', id }))
//             ]
//         })
//     })
// })

// export const {
//     useGetUsersQuery
// } = usersApiSlice