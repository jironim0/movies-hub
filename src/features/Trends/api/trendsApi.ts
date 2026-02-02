import type { FilmSearchByFiltersResponse, GetMoviesQueryParams } from "./trendsApi.types";
import { baseApi } from "../../../shared/api/baseApi";

export const trendsApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        fetchTrends: build.query<FilmSearchByFiltersResponse, GetMoviesQueryParams>({
            query: (params) => {
                return {
                    url: 'api/v2.2/films',
                    params: params,
                }
            }
        })
    })
})

export const {
    useFetchTrendsQuery
} = trendsApi