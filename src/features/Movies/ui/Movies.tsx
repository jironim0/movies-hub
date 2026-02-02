import { IoIosArrowRoundForward } from 'react-icons/io'
import s from './Movies.module.scss'
import { useFetchMoviesQuery } from '../api/moviesApi'
import Slider from '../../../widgets/Slider/Slider'




export function Movies(){

  const {data, isLoading} = useFetchMoviesQuery({
    theme: 'ZOMBIE_THEME',
    page: 1
  })

  console.log("MOVIES: ", data?.items)

  if(isLoading) return <div>Loader...</div>

  if(!data) return <div>Error</div>

  return (
    <div className={s.container}>
      <div className={s.head}>
        <span>Movies</span>
        <span>See More<IoIosArrowRoundForward/></span>
      </div>

      <div className={s.selected__section}>

      </div>

      <div className={s.slider__container}>
        <Slider items={data.items}/>
      </div>
    </div>
  )
}
