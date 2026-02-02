import React, { useState, useRef, type FC } from "react";
import s from "./Slider.module.scss";
import type { MovieShortItem } from "../../features/Trends/api/trendsApi.types";
import type { FilmCollectionResponseItem } from "../../features/Movies/api/moviesApi.types";

interface SliderProps {
  items: MovieShortItem[] | FilmCollectionResponseItem[]
}

const Slider:FC<SliderProps> = ({items}) => {
  const [offsetX, setOffsetX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [startX, setStartX] = useState<number>(0);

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

  const filteredItems = items.filter(item => {
    return !item.posterUrl.endsWith('no-poster.png')
  })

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
        filteredItems.map((item) => {
          return (
            <div key={item.kinopoiskId} className={s.slideOuter}>
              <img src={item.posterUrl} className={s.slideImage} draggable='false'/>
            </div>
          )
        }
        )}

      </div>
    </div>
  );
};

export default Slider;
