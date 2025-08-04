import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: `${BASE_URL}/bashboard_products` }),
  tagTypes: ['Product'],
  endpoints: (build) => ({
    listPosts: build.query({
      query: (page = 1) => `?_page=${page}`,
      providesTags: ['Product'],
    }),
    addPost: build.mutation({
      query: (newPost) => ({
        url: `${BASE_URL}/insert`,
        method: 'POST',
        body: newPost,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: ['Product'],
    }),
    updatePost: build.mutation({
      query: ({ currentTitle, newTitle, currentState, newState, newPrice }) => ({
        url: `${BASE_URL}/update/_title`,
        method: 'PUT',
        body: { currentTitle, newTitle, currentState, newState, newPrice },
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: ['Product'],
    }),
    deletePost: build.mutation({
      query: ({ deleteTitle }) => ({
        url: `${BASE_URL}/delete/_title`,
        method: 'DELETE',
        body: { deleteTitle },
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useListPostsQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = api;
