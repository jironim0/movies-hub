import { MyButton } from '../../shared/ui/MyButton/MyButton'
import s from './Home.module.scss'
import witcher from "@/assets/witcher.png"
import { FaPlay } from "react-icons/fa";
import { IoIosArrowRoundForward } from "react-icons/io";

export const Home = () => {
  return (
        <div className={s.container}>
            <div className={s.dynamicBackground}
            style={{backgroundImage: `url(${witcher})`}}
            >
            </div>
            <div className={s.content}>
                <span style={{fontSize: '58px', whiteSpace: 'nowrap'}}>The Witcher</span>
                <span>Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts</span>
                <div className={s.button_group}>
                    <MyButton startIcon={<FaPlay size={10}/>}>Watch Movie</MyButton>
                    <MyButton className={s.button__variant} endIcon={<IoIosArrowRoundForward size={26}/>} variant='outlined'>More info</MyButton>
                </div>
            </div>
        </div>

  )
}
