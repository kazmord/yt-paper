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

const setState = (
  states: VideoPickerCardStatesType[],
  cardIndex: number,
  stateLogic: (...any: any) => VideoPickerCardStatesType,
  setStates: Dispatch<SetStateAction<VideoPickerCardStatesType[]>>
) => {
  setStates(
    states.map((s: VideoPickerCardStatesType, idx: number) => {
      if (idx === cardIndex) {
        return stateLogic();
      } else {
        return states[idx];
      }
    })
  );
};

const toggleSaveState = (
  states: VideoPickerCardStatesType[],
  cardIndex: number,
  setStates: Dispatch<SetStateAction<VideoPickerCardStatesType[]>>
) => {
  const state = states[cardIndex];
  if (state === 'Save') {
    setState(states, cardIndex, () => 'Normal', setStates);
  } else {
    setState(states, cardIndex, () => 'Save', setStates);
  }
};

const toggleTrashState = (
  states: VideoPickerCardStatesType[],
  cardIndex: number,
  setStates: Dispatch<SetStateAction<VideoPickerCardStatesType[]>>
) => {
  const state = states[cardIndex];
  if (state === 'Trash') {
    setState(states, cardIndex, () => 'Normal', setStates);
  } else {
    setState(states, cardIndex, () => 'Trash', setStates);
  }
};

const VideoPickerCard = ({
  video,
  cardIndex,
  states,
  setStates,
  ...props
}: {
  video: Video;
  cardIndex: number;
  states: VideoPickerCardStatesType[];
  setStates: Dispatch<SetStateAction<VideoPickerCardStatesType[]>>;
  [prop: string]: any;
}) => {
  const state = states[cardIndex];
  return (
    <div className="flex-1 grow">
      <button
        className={`${stateStyles[state]?.background ?? 'bg-blue-500'} ${stateStyles[state]?.hoverBg ?? 'hover:bg-blue-700'} text-white p-4 rounded`}
        onClick={() => toggleSaveState(states, cardIndex, setStates)}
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
        onClick={() => {
          toggleTrashState(states, cardIndex, setStates);
        }}
        className="flex bg-red-800 justify-self-start p-2 rounded my-2"
      >
        Trash
      </button>
    </div>
  );
};

export default VideoPickerCard;
