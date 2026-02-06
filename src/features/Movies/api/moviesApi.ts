import { baseApi } from "../../../shared/api/baseApi"
import type { FilmApiTypes, GetMovieParams } from "./moviesApi.types"


export const moviesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        fetchMovies: build.query<FilmApiTypes, GetMovieParams>({
            query: (params) => {
                return {
                    url: 'api/v2.2/films/collections',
                    params: params,
                }
            }
        })
    })
})

export const {
    useFetchMoviesQuery,
    useLazyFetchMoviesQuery
} = moviesApi