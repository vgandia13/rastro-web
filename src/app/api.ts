import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  Listing,
  ListingFilters,
  ListingSummary,
  NewListing,
  NewOffer,
  Offer,
} from "./types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ["Listing", "Offer"],
  endpoints: (builder) => ({
    // GET /listings?category=Cars&city=Valencia&price:lte=500&_sort=-publishedAt
    getListings: builder.query<ListingSummary[], ListingFilters>({
      query: ({ category, city, maxPrice }) => ({
        url: "/listings",
        // params: RTK Query monta el ?category=...&city=... (y se salta los que son undefined)
        // price:lte = precio menor o igual. _sort=-publishedAt = del más nuevo al más viejo
        params: { category, city, "price:lte": maxPrice, _sort: "-publishedAt" },
      }),
      providesTags: ["Listing"],
    }),

    // GET /listings/:id
    getListing: builder.query<Listing, string>({
      query: (id) => `/listings/${id}`,
      providesTags: ["Listing"],
    }),

    // GET /offers?listingId=listing-1, de la más nueva a la más vieja
    getOffers: builder.query<Offer[], string>({
      query: (listingId) => ({ url: "/offers", params: { listingId, _sort: "-createdAt" } }),
      providesTags: ["Offer"],
    }),

    // POST /offers. La lista de ofertas está vieja: se vuelve a pedir
    createOffer: builder.mutation<Offer, NewOffer>({
      query: (offer) => ({ url: "/offers", method: "POST", body: offer }),
      invalidatesTags: ["Offer"],
    }),

    // POST /listings. El listado está viejo: se vuelve a pedir
    createListing: builder.mutation<Listing, NewListing>({
      query: (listing) => ({ url: "/listings", method: "POST", body: listing }),
      invalidatesTags: ["Listing"],
    }),

    // PATCH /listings/:id  (solo el precio)
    updatePrice: builder.mutation<Listing, { id: string; price: number }>({
      query: ({ id, price }) => ({ url: `/listings/${id}`, method: "PATCH", body: { price } }),
      invalidatesTags: ["Listing"],
    }),

    // DELETE /listings/:id. No usamos lo que devuelve: void
    deleteListing: builder.mutation<void, string>({
      query: (id) => ({ url: `/listings/${id}`, method: "DELETE" }),
      invalidatesTags: ["Listing"],
    }),
  }),
});

export const {
  useGetListingsQuery,
  useGetListingQuery,
  useGetOffersQuery,
  useCreateOfferMutation,
  useCreateListingMutation,
  useUpdatePriceMutation,
  useDeleteListingMutation,
} = api;
