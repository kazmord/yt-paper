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
    hoverBg: 'bg-blue-700',
  },
  Save: {
    background: 'bg-yellow-500',
    hoverBg: 'bg-yellow-700',
  },
  Trash: {
    background: 'bg-red-500',
    hoverBg: 'bg-red-700',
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

// pass a state variable into this card
// states = NORMAL / SAVE / TRASH
// state influences styling

// pass functions into this card to change the state of this card
// hopefully this will impact the parent component and allow us to change the appropriate arrays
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
    <button
      className={`flex-1 grow ${stateStyles[state]?.background ?? 'bg-blue-500'} hover:${stateStyles[state]?.hoverBg ?? 'bg-blue-700'} text-white p-4 rounded`}
      onClick={() => toggleSaveState(state, setState)}
      {...props}
    >
      <div className="flex flex-col h-full justify-start">
        <img className="w-full aspect-16/9" src={video.thumbnailUrl}></img>
        <p className="text-left font-bold line-clamp-1">{video.channelTitle}</p>
        <p className="text-left line-clamp-3 h-[3lh]">{video.title}</p>
      </div>
    </button>
  );
};

export default VideoPickerCard;
