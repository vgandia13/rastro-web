import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  Listing,
  ListingFilters,
  ListingSummary,
  NewListing,
  NewOffer,
  Offer,
} from "./types";

// Mi API de Express devuelve el id de MongoDB como _id. La web usa id
type WithMongoId<T> = Omit<T, "id"> & { _id: string };
function withId<T>({ _id, ...rest }: WithMongoId<T>): T {
  return { ...rest, id: _id } as T;
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ["Listing", "Offer"],
  endpoints: (builder) => ({
    // GET /listings?category=Cars&city=Valencia&maxPrice=500 (la API ya ordena por fecha)
    getListings: builder.query<ListingSummary[], ListingFilters>({
      query: ({ category, city, maxPrice }) => ({
        url: "/listings",
        // params: RTK Query monta el ?category=...&city=... (y se salta los que son undefined)
        params: { category, city, maxPrice },
      }),
      transformResponse: (response: WithMongoId<ListingSummary>[]) => response.map(withId),
      providesTags: ["Listing"],
    }),

    // GET /listings/:id
    getListing: builder.query<Listing, string>({
      query: (id) => `/listings/${id}`,
      transformResponse: (response: WithMongoId<Listing>) => withId(response),
      providesTags: ["Listing"],
    }),

    // GET /listings/:id/offers (la API ya las da de la más nueva a la más vieja)
    getOffers: builder.query<Offer[], string>({
      query: (listingId) => `/listings/${listingId}/offers`,
      transformResponse: (response: WithMongoId<Offer>[]) => response.map(withId),
      providesTags: ["Offer"],
    }),

    // POST /offers. La lista de ofertas está vieja: se vuelve a pedir
    createOffer: builder.mutation<Offer, NewOffer>({
      query: (offer) => ({ url: "/offers", method: "POST", body: offer }),
      transformResponse: (response: WithMongoId<Offer>) => withId(response),
      invalidatesTags: ["Offer"],
    }),

    // POST /listings. El listado está viejo: se vuelve a pedir
    createListing: builder.mutation<Listing, NewListing>({
      query: (listing) => ({ url: "/listings", method: "POST", body: listing }),
      transformResponse: (response: WithMongoId<Listing>) => withId(response),
      invalidatesTags: ["Listing"],
    }),

    // PATCH /listings/:id  (solo el precio)
    updatePrice: builder.mutation<Listing, { id: string; price: number }>({
      query: ({ id, price }) => ({ url: `/listings/${id}`, method: "PATCH", body: { price } }),
      transformResponse: (response: WithMongoId<Listing>) => withId(response),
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
