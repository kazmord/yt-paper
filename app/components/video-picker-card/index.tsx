import { useEffect, type Dispatch, type SetStateAction } from 'react';
import type { Video } from '../../../types/youtube.ts';
import ThumbnailNotFound from '../../../assets/images/thumbnail-not-found.png';

export const VideoPickerCardState = {
  NORMAL: 'Normal',
  SAVE: 'Save',
  TRASH: 'Trash',
  UNSELECTABLE: 'Unselectable',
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
  Unselectable: {
    background: 'bg-gray-500',
    hoverBg: 'bg-gray-500',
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

const unactionedState = (selectable: boolean) => {
  return selectable
    ? VideoPickerCardState.NORMAL
    : VideoPickerCardState.UNSELECTABLE;
};

const toggleSaveState = (
  states: VideoPickerCardStatesType[],
  cardIndex: number,
  setStates: Dispatch<SetStateAction<VideoPickerCardStatesType[]>>,
  selectable: boolean
) => {
  const state = states[cardIndex];
  if (state === 'Save') {
    setState(states, cardIndex, () => VideoPickerCardState.NORMAL, setStates);
  } else if (selectable) {
    setState(states, cardIndex, () => VideoPickerCardState.SAVE, setStates);
  }
};

const toggleTrashState = (
  states: VideoPickerCardStatesType[],
  cardIndex: number,
  setStates: Dispatch<SetStateAction<VideoPickerCardStatesType[]>>,
  selectable: boolean
) => {
  const state = states[cardIndex];
  if (state === 'Trash') {
    setState(states, cardIndex, () => unactionedState(selectable), setStates);
  } else {
    setState(states, cardIndex, () => VideoPickerCardState.TRASH, setStates);
  }
};

const NoVideoFoundCard = ({ cardIndex }: { cardIndex: number }) => {
  return (
    <div
      id={`video-picker-card-no-video-${cardIndex}`}
      className={`w-full text-white p-4 rounded ${stateStyles[VideoPickerCardState.UNSELECTABLE].background}`}
    >
      <div className="flex flex-col h-full justify-start">
        <img className="aspect-video" src={ThumbnailNotFound}></img>
        <p className="text-left font-bold line-clamp-1">&nbsp;</p>
        <p className="text-left line-clamp-3 h-[3lh]">No Video</p>
      </div>
    </div>
  );
};

const VideoPickerCard = ({
  video,
  cardIndex,
  states,
  setStates,
  selectable,
  ...props
}: {
  video: Video;
  cardIndex: number;
  states: VideoPickerCardStatesType[];
  setStates: Dispatch<SetStateAction<VideoPickerCardStatesType[]>>;
  [prop: string]: any;
}) => {
  const state = states[cardIndex];

  useEffect(() => {
    if (selectable && state === VideoPickerCardState.UNSELECTABLE) {
      setState(states, cardIndex, () => VideoPickerCardState.NORMAL, setStates);
    } else if (!selectable && state === VideoPickerCardState.NORMAL) {
      setState(
        states,
        cardIndex,
        () => VideoPickerCardState.UNSELECTABLE,
        setStates
      );
    }
  });

  return (
    <div className="flex-1 grow">
      {video.url === 'NOVIDEOFOUND' ? (
        <NoVideoFoundCard cardIndex={cardIndex} />
      ) : (
        <div id={`video-picker-card-${cardIndex}`}>
          <button
            id={`video-picker-card-main-${cardIndex}`}
            className={`${stateStyles[state]?.background ?? 'bg-blue-500'} ${stateStyles[state]?.hoverBg ?? 'hover:bg-blue-700'} ${state === VideoPickerCardState.UNSELECTABLE ? 'saturate-30 contrast-80' : ''} w-full text-white p-4 rounded`}
            onClick={() =>
              toggleSaveState(states, cardIndex, setStates, selectable)
            }
            {...props}
          >
            <div className="flex flex-col h-full justify-start">
              <img className="aspect-video" src={video.thumbnailUrl}></img>
              <p className="text-left font-bold line-clamp-1">
                {video.channelTitle}
              </p>
              <p className="text-left line-clamp-3 h-[3lh]">{video.title}</p>
            </div>
          </button>
          <button
            id={`video-picker-card-trash-${cardIndex}`}
            onClick={() => {
              toggleTrashState(states, cardIndex, setStates, selectable);
            }}
            className="flex bg-red-800 justify-self-start p-2 rounded my-2"
          >
            Trash
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoPickerCard;
