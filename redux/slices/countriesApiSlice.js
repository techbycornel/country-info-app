import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL, COUNTRIES, COUNTRY_DETAIL } from "../utils/apiConstant";

// Hardcoded token
const TOKEN = "2127|pAEKcLHSFopo0TzRuL6fzfo8V5A1RXPEubGLq3FG";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers) => {
    if (TOKEN) {
      headers.set("Authorization", `Bearer ${TOKEN}`);
    }

    return headers;
  },
});

export const countriesApiSlice = createApi({
  reducerPath: "countriesApi",
  baseQuery,
  tagTypes: ["all_countries", "all_states"],
  endpoints: (builder) => ({
    getCountries: builder.query({
      query: () => ({
        url: `${COUNTRIES}`,
      }),
      providesTags: ["all_countries"],
    }),
    getCountryByName: builder.query({
      query: (name) => ({
        url: `name/${name}`,
      }),
    }),
    getCountryByRegion: builder.query({
      query: (region) => ({
        url: `region/${region}`,
      }),
    }),
    getStates: builder.query({
      query: (name) => ({
        url: `${COUNTRIES}/${name}/states`,
      }),
      providesTags: ["all_states"],
    }),
    getSingleCountry: builder.query({
      query: ({name}) => ({
        url: `${COUNTRY_DETAIL}/${name}`,
      }),
    }),
  }),
});

export const {
  useGetCountriesQuery,
  useGetCountryByNameQuery,
  useGetCountryByRegionQuery,
  useGetStatesQuery,
  useGetSingleCountryQuery,
} = countriesApiSlice;
