import { useRef, useState, type FC } from 'react'
import s from './SelectedSection.module.scss'
import type { MockDataForSelectedSection } from '../../features/Movies/module/types';
import { MyButton } from '../../shared/ui/MyButton/MyButton';
import clsx from 'clsx';
import type { MovieThemeParam } from '../../features/Movies/api/moviesApi.types';

interface SelectedSectionProps {
    items: MockDataForSelectedSection[],
    fetchMovies: (type: MovieThemeParam) => void,
}


export const SelectedSection: FC<SelectedSectionProps> = ({items, fetchMovies}) => {
  const [offsetX, setOffsetX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);
  const [activeItemId, setActiveItemId] = useState<number | null>(null)



  const handleClick = (type: MovieThemeParam, id: number) => {
    setActiveItemId(id)

    fetchMovies(type)
    console.log('TYPE: ', type)
  }

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const onStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX - offsetX);
  };

  const onMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    let currentOffset = clientX - startX;

    if (currentOffset > 0) {
      currentOffset = 0;
    }

    if (viewportRef.current && trackRef.current) {
      const viewportWidth = viewportRef.current.clientWidth;
      const trackWidth = trackRef.current.scrollWidth;

      const minOffset = viewportWidth - trackWidth;

      if (trackWidth > viewportWidth) {
        if (currentOffset < minOffset) {
          currentOffset = minOffset;
        }
      } else {
        currentOffset = 0;
      }
    }

    setOffsetX(currentOffset);
  };

  const onEnd = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={s.viewport}
      ref={viewportRef}
      style={{ overflow: "hidden", userSelect: 'none'}}
    >
      <div
        className={s.track}
        ref={trackRef}
        style={{
          display: "flex",
          gap: '14px',
          transform: `translateX(${offsetX}px)`,
          cursor: isDragging ? "grabbing" : "grab",
          transition: isDragging ? "none" : "transform 0.3s ease-out",
          touchAction: "none",
        }}
        onMouseDown={onStart}
        onMouseMove={onMove}
        onMouseUp={onEnd}
        onMouseLeave={onEnd}
        onTouchStart={onStart}
        onTouchMove={onMove}
        onTouchEnd={onEnd}
      >
        {
        items.map((item) => {
          const isItemActive = activeItemId === item.id
          return (
            <div key={item.id} className={s.slide__outer}>
              <MyButton key={item.id} onClick={() => handleClick(item.type, item.id)} variant='outlined' className={clsx(s.slider__button, {[s.active]: isItemActive})}>{item.type}</MyButton>
            </div>
          )
        }
        )}

      </div>
    </div>
  );
}
