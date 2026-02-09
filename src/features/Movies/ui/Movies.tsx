import { IoIosArrowRoundForward } from 'react-icons/io'
import s from './Movies.module.scss'
import { useFetchMoviesQuery, useLazyFetchMoviesQuery } from '../api/moviesApi'
import Slider from '../../../widgets/Slider/Slider'
import { SelectedSection } from '../../../widgets/SelectedSection/SelectedSection'
import { moviesCollection } from '../module/mockData'
import type { MovieThemeParam, FilmApiTypes } from '../api/moviesApi.types'
import { useEffect, useState } from 'react'

//updatedData: FilmApiTypes
export function Movies(){
  const [actualData, setActualData] = useState<FilmApiTypes>()
  const {data, isLoading} = useFetchMoviesQuery({
    type: 'ZOMBIE_THEME',
    page: 1
  })

  useEffect(() => {
    setActualData(data)
  }, [data])

  const [fetchMovies, {data: updatedData, isFetching}]= useLazyFetchMoviesQuery()
  console.log(updatedData)

const handleFetchMovies = async (theme: MovieThemeParam) => {
  const result = await fetchMovies({
    type: theme,
    page: 1
  });
  
  if (result.data) {
    setActualData(result.data)
  }
}

  if(isLoading) return <div>Loader...</div>

  if(!data) return <div>Error</div>

  console.log('DATA: ',actualData?.items)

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
        {
          actualData && <Slider items={actualData.items}/>
        }
      </div>
    </div>
  )
}
