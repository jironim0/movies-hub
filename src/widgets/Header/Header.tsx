import s from './Header.module.scss'
import { GoListUnordered } from "react-icons/go";
import { HiOutlineSearch } from "react-icons/hi";
import logo from '@/assets/logo-light.svg'

export const Header = () => {
  return (
    <div className={s.container}>
        <div className={s.header}>
            <div className={s.iconGroup}>
                <GoListUnordered size={22} color='white'/>
                <HiOutlineSearch size={22} color='white'/>
            </div>
            <div className={s.logo}>
                <img src={logo} alt="LOGO" className={s.image}/>
            </div>
        </div>
    </div>
  )
}
