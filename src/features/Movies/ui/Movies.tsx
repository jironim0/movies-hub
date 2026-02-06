import { IoIosArrowRoundForward } from 'react-icons/io'
import s from './Movies.module.scss'
import { useFetchMoviesQuery, useLazyFetchMoviesQuery } from '../api/moviesApi'
import Slider from '../../../widgets/Slider/Slider'
import { SelectedSection } from '../../../widgets/SelectedSection/SelectedSection'
import { moviesCollection } from '../module/mockData'
import type { MovieThemeParam } from '../api/moviesApi.types'

export function Movies(){

  const {data, isLoading} = useFetchMoviesQuery({
    theme: 'ZOMBIE_THEME',
    page: 1
  })

  const [fetchMovies, {data: updatedData, isFetching}]= useLazyFetchMoviesQuery()
  console.log("DATA :", updatedData)
  
  const handleFetchMovies = (theme: MovieThemeParam) => {
    fetchMovies({
      theme: theme,
      page: 1
    })
  }

  if(isLoading) return <div>Loader...</div>

  if(!data) return <div>Error</div>

  return (
    <div className={s.container}>
      <div className={s.head}>
        <span>Movies</span>
        <span>See More<IoIosArrowRoundForward/></span>
      </div>

      <div className={s.selected__section}>
        <SelectedSection items={moviesCollection} fetchMovies={handleFetchMovies}/>
      </div>

      <div className={s.slider__container}>
        <Slider items={data.items}/>
      </div>
    </div>
  )
}
