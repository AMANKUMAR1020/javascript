import { apiSlice } from '../api/apiSlice';
import { supabase } from '../../utils/supabase';
import { User } from '../../utils/interface';
import { setUsers } from './usersSlice';

export const usersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query({
      queryFn: () => {
        const getUser = localStorage.getItem("sb-nnzcvoduturdnqafxpcw-auth-token");
        if (!getUser) {
          return { error: { message: "Go and login first" } };
        }
        const parsedUser = JSON.parse(getUser);
        return { data: parsedUser };
      },
    }),

    isLoggedIn: builder.query<{ isLogged: boolean }, void>({
      queryFn: () => {
        const isLogged = localStorage.getItem("sb-nnzcvoduturdnqafxpcw-auth-token");
        if (!isLogged) {
          return { error: { message: "Go and login first" } };
        }
        return { data: { isLogged: true } };
      },
    }),

    authUser: builder.mutation<User, void>({
      async queryFn(_arg, { dispatch }) {
        try {
          const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
          const user = sessionData?.session?.user;

          if (sessionError || !user) {
            return { error: { message: sessionError?.message || 'No active session' } };
          }

          const { data: existingUser, error: fetchError } = await supabase
            .from('users')
            .select('id')
            .eq('id', user.id)
            .single();

          if (fetchError && fetchError.code !== 'PGRST116') {
            return { error: { message: fetchError.message } };
          }

          if (!existingUser) {
            const { error: insertError } = await supabase.from('users').insert({
              id: user.id,
              email: user.email,
              username: user.user_metadata?.username,
              avatar: '',
              is_admin: false,
            });

            if (insertError) return { error: { message: insertError.message } };
          }

          const normalizedUser: User = {
            id: user.id,
            email: user.email ?? '',
            username: user.user_metadata?.username,
            avatar: '',
            is_admin: false,
          };

          dispatch(setUsers([normalizedUser]));

          return { data: normalizedUser };
        } catch (error: any) {
          return { error: { message: error.message || 'Unknown error' } };
        }
      },
    }),

    registerUser: builder.mutation<User, { email: string; password: string; username: string }>({
      queryFn: async ({ email, password, username }) => {
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username,
              avatar: '',
              is_admin: false,
            },
          },
        });

        if (signUpError) return { error: signUpError };

        const user = signUpData?.user;
        if (!user?.id) return { error: { message: 'User not created' } };

        const normalizedUser: User = {
          id: user.id,
          email: user.email ?? '',
          username,
          avatar: '',
          is_admin: false,
        };

        return { data: normalizedUser };
      },
    }),

    loginUser: builder.mutation<User, { email: string; password: string }>({
      queryFn: async ({ email, password }) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });

        if (error) return { error };
        if (!data?.user) return { error: { message: 'User not found' } };

        const user = data.user;
        const normalizedUser: User = {
          id: user.id,
          email: user.email ?? '',
          username: user.user_metadata?.username,
          avatar: '',
          is_admin: false,
        };

        return { data: normalizedUser };
      },
    }),

    forgotPassword: builder.mutation<{ success: boolean }, { email: string }>({
      queryFn: async ({ email }) => {
        const { error } = await supabase.auth.resetPasswordForEmail(email);
        if (error) return { error };
        return { data: { success: true } };
      },
    }),

    logoutUser: builder.mutation<{ success: boolean }, void>({
      async queryFn() {
        const { error } = await supabase.auth.signOut();
        if (error) return { error };
        return { data: { success: true } };
      },
    }),
  }),
});

export const {
  useIsLoggedInQuery,
  useGetUserQuery,
  useAuthUserMutation,
  useRegisterUserMutation,
  useLoginUserMutation,
  useForgotPasswordMutation,
  useLogoutUserMutation,
} = usersApiSlice;
