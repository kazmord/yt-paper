import type { Dispatch, SetStateAction } from 'react';
import type { Video } from '../../../types/youtube.ts';

export const VideoPickerCardState = {
  NORMAL: 'Normal',
  SAVE: 'Save',
  TRASH: 'Trash',
} as const;

export type VideoPickerCardStatesType =
  (typeof VideoPickerCardState)[keyof typeof VideoPickerCardState];

const stateStyles = {
  Normal: {
    background: 'bg-blue-500',
    hoverBg: 'hover:bg-blue-700',
  },
  Save: {
    background: 'bg-yellow-500',
    hoverBg: 'hover:bg-yellow-600',
  },
  Trash: {
    background: 'bg-red-500',
    hoverBg: 'hover:bg-red-700',
  },
};

const toggleSaveState = (
  state: VideoPickerCardStatesType,
  setState: Dispatch<SetStateAction<VideoPickerCardStatesType>>
) => {
  if (state === 'Save') {
    setState('Normal');
  } else {
    setState('Save');
  }
  console.log('setting state to', state);
  console.log('color:', stateStyles[state]?.background ?? 'bg-blue-500');
  console.log('hover color:', stateStyles[state]?.hoverBg ?? 'bg-blue-700');
};

const toggleTrashState = (
  state: VideoPickerCardStatesType,
  setState: Dispatch<SetStateAction<VideoPickerCardStatesType>>
) => {
  if (state === 'Trash') {
    setState('Normal');
  } else {
    setState('Trash');
  }
  console.log('setting state to', state);
  console.log('color:', stateStyles[state]?.background ?? 'bg-blue-500');
  console.log('hover color:', stateStyles[state]?.hoverBg ?? 'bg-blue-700');
};

const VideoPickerCard = ({
  video,
  state,
  setState,
  ...props
}: {
  video: Video;
  state: VideoPickerCardStatesType;
  setState: Dispatch<SetStateAction<VideoPickerCardStatesType>>;
  [prop: string]: any;
}) => {
  return (
    <div className="flex-1 grow">
      <button
        className={`${stateStyles[state]?.background ?? 'bg-blue-500'} ${stateStyles[state]?.hoverBg ?? 'hover:bg-blue-700'} text-white p-4 rounded`}
        onClick={() => toggleSaveState(state, setState)}
        {...props}
      >
        <div className="flex flex-col h-full justify-start">
          <img className="w-full aspect-16/9" src={video.thumbnailUrl}></img>
          <p className="text-left font-bold line-clamp-1">
            {video.channelTitle}
          </p>
          <p className="text-left line-clamp-3 h-[3lh]">{video.title}</p>
        </div>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleTrashState(state, setState);
        }}
        className="flex bg-red-800 justify-self-start p-2 rounded my-2"
      >
        Trash
      </button>
    </div>
  );
};

export default VideoPickerCard;
