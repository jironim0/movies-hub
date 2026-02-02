import type { FC } from 'react'
import s from './SelectedSection.module.scss'

interface SelectedSectionProps {
    items: string;
}


export const SelectedSection: FC<SelectedSectionProps> = () => {
  return (
    <div className={s.container}>
        SelectedSection
    </div>
  )
}
