import { Button } from '~/components/button/index.js';
import type { Route } from './+types/index.js';
import { TextInput } from '~/components/text-input/index.js';
import { useCallback, useEffect, useRef, useState } from 'react';
import MockData from '../../../mock/mock-search.json' with { type: 'json' };
import VideoPickerCard, {
  VideoPickerCardState,
  type VideoPickerCardStatesType,
} from '~/components/video-picker-card/index.tsx';
import { defaultVideo, searchResultToVideoList } from './utils.js';
import type { Video } from '../../../types/youtube.ts';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Home' }, { name: 'description', content: 'Welcome!' }];
}

interface SearchBarProps {
  searchQuery: string;
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
}

const SearchBar = ({ ...props }) => {
  return (
    <TextInput
      key="search-bar"
      placeholder="Search a video"
      onChange={props.handleSearchChange}
      value={props.searchQuery}
      onKeyDown={props.handleKeyDown}
      {...props}
    />
  );
};

const SearchView = ({
  searchQuery,
  handleSearchChange,
  handleSubmit,
}: SearchBarProps) => {
  return (
    <div className="flex flex-col">
      <div className="h-full"></div>
      <div key="search" className="flex justify-center align-middle gap-4">
        <SearchBar
          key="bar"
          handleSearchChange={handleSearchChange}
          handleKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') {
              handleSubmit();
            }
          }}
          searchQuery={searchQuery}
        ></SearchBar>
        <Button onClick={() => handleSubmit()}>Submit</Button>
      </div>
      <div className="h-full"></div>
    </div>
  );
};

const PickView = () => {
  const pickableVideos = useRef<Video[]>([]);
  const savedVideos = useRef<Video[]>([]);
  const trashedVideos = useRef<Video[]>([]);

  const [leftCardVideo, setLeftCardVideo] = useState<Video>(defaultVideo);
  const [middleCardVideo, setMiddleCardVideo] = useState<Video>(defaultVideo);
  const [rightCardVideo, setRightCardVideo] = useState<Video>(defaultVideo);

  const [leftCardState, setLeftCardState] = useState<VideoPickerCardStatesType>(
    VideoPickerCardState.NORMAL
  );
  const [middleCardState, setMiddleCardState] =
    useState<VideoPickerCardStatesType>(VideoPickerCardState.NORMAL);
  const [rightCardState, setRightCardState] =
    useState<VideoPickerCardStatesType>(VideoPickerCardState.NORMAL);

  const pickVideo = useCallback((list: Video[]) => {
    if (!pickableVideos.current.length) {
      return defaultVideo;
    }
    const resIndex = Math.floor(Math.random() * list.length);
    const res = list[resIndex];
    pickableVideos.current.splice(resIndex, 1);
    return res;
  }, []);

  const pickCardVideos = useCallback(() => {
    setLeftCardVideo(pickVideo(pickableVideos.current));
    setMiddleCardVideo(pickVideo(pickableVideos.current));
    setRightCardVideo(pickVideo(pickableVideos.current));
    setLeftCardState('Normal');
    setMiddleCardState('Normal');
    setRightCardState('Normal');
    console.log('picked!');
  }, []);

  const handleSelections = () => {
    const handleState = (state: VideoPickerCardStatesType, video: Video) => {
      console.log('handling, state is', state);
      switch (state) {
        case 'Save':
          savedVideos.current.push(video);
          break;
        case 'Trash':
          trashedVideos.current.push(video);
          break;
      }
    };

    handleState(leftCardState, leftCardVideo);
    handleState(middleCardState, middleCardVideo);
    handleState(rightCardState, rightCardVideo);
  };

  const rerollCards = () => {
    console.log('reroll card left state', leftCardState);
    handleSelections();
    pickCardVideos();
    console.log(pickableVideos.current);
    console.log(savedVideos.current);
    console.log(trashedVideos.current);
  };

  useEffect(() => {
    pickableVideos.current = searchResultToVideoList(MockData);
    pickCardVideos();
  }, []);

  return (
    <div className="flex flex-col justify-self-center h-full m-8">
      <div className="flex flex-row justify-center align-middle gap-4 h-full">
        <VideoPickerCard
          video={leftCardVideo}
          state={leftCardState}
          setState={setLeftCardState}
        ></VideoPickerCard>
        <VideoPickerCard
          video={middleCardVideo}
          state={middleCardState}
          setState={setMiddleCardState}
        ></VideoPickerCard>
        <VideoPickerCard
          video={rightCardVideo}
          state={rightCardState}
          setState={setRightCardState}
        ></VideoPickerCard>
      </div>
      <div>
        <p>{savedVideos.current.length + (leftCardState === 'Save' ? 1 : 0)}</p>
      </div>
      <div className="flex justify-end my-4">
        <Button onClick={rerollCards}>hi</Button>
      </div>

      <div className="h-full"></div>
    </div>
  );
};

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSubmission, setSearchSubmission] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    console.log('query is now', searchQuery);
  };

  const handleSubmit = () => {
    setSearchSubmission(searchQuery);
    console.log('searching', searchSubmission);
  };

  return (
    <div className="flex flex-col justify-self-center h-full">
      <div className="flex justify-center self-center text-3xl align-middle h-full">
        {searchSubmission === '' ? (
          <SearchView
            searchQuery={searchQuery}
            handleSearchChange={handleSearchChange}
            handleSubmit={handleSubmit}
          />
        ) : (
          <PickView />
        )}
      </div>
    </div>
  );
};

export default Home;
