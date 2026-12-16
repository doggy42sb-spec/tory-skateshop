import React from 'react';

type AnnouncementBarProps = {
  text?: string;
  enabled?: boolean;
};

const AnnouncementBar = ({
  text = 'ENTREGA INMEDIATA EN BOGOTÁ Y CALI · ENVÍOS A TODO COLOMBIA · ¡NO SE QUEDEN SIN PATINAR!',
  enabled = true
}: AnnouncementBarProps) => {
  if (!enabled) {
    return null;
  }

  return (
    <div className="bg-rose-600 text-white text-[11px] sm:text-xs font-bold h-9 w-full border-b border-rose-700">
      <div className="h-full flex justify-center items-center text-center px-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 truncate">
          <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" aria-hidden="true" />
          <span className="uppercase tracking-[0.14em] truncate">
            {text}
          </span>
          <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
