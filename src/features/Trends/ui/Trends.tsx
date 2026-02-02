import Slider from '../../../widgets/Slider/Slider'
import { useFetchTrendsQuery } from '../api/trendsApi'
import s from './Trends.module.scss'

export function Trends(){

  const {data, isLoading} = useFetchTrendsQuery({
    ratingTo: 10,
    yearTo: 2025,
    order: 'RATING',
    page: 1
  })

  console.log("TRENDS: ", data?.items)


  if(isLoading) return <div>LOADING</div>
  if (!data) return <div>No data available</div>

  return (
    <div className={s.container}>
        <span style={{paddingBottom: '16px', fontSize: '24px'}}>Trends</span>
        <div className={s.slider__container}>
            <Slider items={data.items}/>
        </div>
    </div>
  )
}
