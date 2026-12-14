import { createApi, fetchBaseQuery, fakeBaseQuery } from '@reduxjs/toolkit/query/react'

export const customBaseQuery = () => async ({ queryFn }:{queryFn:any}) => {
  try {
    const result = await queryFn();
    return { data: result };
  } catch (error) {
    return { error };
  }
};

export const apiSlice = createApi({
    reducerPath: 'api', // optional
    baseQuery:   fakeBaseQuery(),//customBaseQuery(),
    tagTypes: ['Post', 'User'],
    endpoints: builder => ({})
})









// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'


// export const apiSlice = createApi({
//     reducerPath: 'api', // optional
//     baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com/users' }),
//     tagTypes: ['Post', 'User'],
//     endpoints: builder => ({})
// })