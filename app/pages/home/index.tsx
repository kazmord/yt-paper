import { Button } from '~/components/button/index.js';
import type { Route } from './+types/index.js';
import { TextInput } from '~/components/text-input/index.js';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import VideoPickerCard, {
  VideoPickerCardState,
  type VideoPickerCardStatesType,
} from '~/components/video-picker-card/index.tsx';
import { defaultVideo, playlistCreatedToday } from './utils.js';
import type { Video } from '../../../types/youtube.ts';
import { LinkButton } from '~/components/link-button/index.tsx';
import { pageRoutes } from '~/routes.ts';
import {
  PlaylistContext,
  type PlaylistContextType,
} from '../../contexts/playlist-context.tsx';
import {
  PrefsContext,
  type PrefsContextType,
} from '../../contexts/prefs-context.tsx';
import { SplashScreen } from '~/components/splash-screen/index.tsx';
import { Link } from 'react-router';
import {
  SearchContext,
  type SearchContextType,
} from '~/contexts/search-context.tsx';
import { ToastContainer, toast } from 'react-toastify';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Home' }, { name: 'description', content: 'Welcome!' }];
}

interface SearchBarProps {
  searchQuery: string;
  searchLoading: boolean;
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
  searchLoading,
  handleSearchChange,
  handleSubmit,
}: SearchBarProps) => {
  return (
    <div className="flex flex-col">
      <div className="h-full"></div>
      {searchLoading ? (
        <p>Loading...</p>
      ) : (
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
      )}

      <div className="h-full"></div>
    </div>
  );
};

const randomDisplayVideo = (list: Video[]) => {
  if (!list.length) {
    return defaultVideo;
  }
  const resIndex = Math.floor(Math.random() * list.length);
  const res = list[resIndex];
  list.splice(resIndex, 1);
  return res;
};

const randomDisplayVideos = (
  list: Video[],
  cardVideosLength: number,
  setCardVideos: React.Dispatch<React.SetStateAction<Video[]>>,
  setCardStates: React.Dispatch<
    React.SetStateAction<VideoPickerCardStatesType[]>
  >
) => {
  setCardVideos(
    Array.from({ length: cardVideosLength }, () => randomDisplayVideo(list))
  );
  setCardStates(new Array(cardVideosLength).fill(VideoPickerCardState.NORMAL));
  console.log('picked!');
};

const handleSelections = (
  cardVideos: Video[],
  cardStates: VideoPickerCardStatesType[],
  addSavedVideo: (video: Video | Video[]) => void,
  addTrashedVideo: (video: Video | Video[]) => void
) => {
  addSavedVideo(
    cardVideos.filter((video, idx) => {
      return cardStates[idx] === VideoPickerCardState.SAVE;
    })
  );

  addTrashedVideo(
    cardVideos.filter((video, idx) => {
      return cardStates[idx] === VideoPickerCardState.TRASH;
    })
  );
};

const getTotalSavingVideoCount = (
  savedVideos: Video[],
  cardStates: VideoPickerCardStatesType[]
) => {
  return (
    savedVideos.length +
    cardStates.filter((state) => state === VideoPickerCardState.SAVE).length
  );
};

const PickView = () => {
  const { draftVideos, addDraftVideo } = useContext(
    PlaylistContext
  ) as PlaylistContextType;

  const { pickableSearchResults, setPickableSearchResults } = useContext(
    SearchContext
  ) as SearchContextType;
  const { addTrashedVideo } = useContext(PrefsContext) as PrefsContextType;
  const pickableVideos = useRef<Video[]>([]);

  const [cardVideos, setCardVideos] = useState<Video[]>(
    new Array(3).fill(defaultVideo)
  );
  const [cardStates, setCardStates] = useState<VideoPickerCardStatesType[]>(
    new Array(3).fill(VideoPickerCardState.NORMAL)
  );
  const [totalSavingVideoCount, setTotalSavingVideoCount] = useState(0);

  const rerollCards = useCallback(() => {
    console.log('rerolling.', pickableSearchResults);
    setPickableSearchResults(pickableVideos.current);
    handleSelections(cardVideos, cardStates, addDraftVideo, addTrashedVideo);
    randomDisplayVideos(
      pickableVideos.current,
      cardVideos.length,
      setCardVideos,
      setCardStates
    );
  }, [
    setPickableSearchResults,
    pickableVideos.current,
    handleSelections,
    cardVideos,
    cardStates,
    addDraftVideo,
    addTrashedVideo,
    randomDisplayVideos,
    setCardVideos,
    setCardStates,
  ]);

  useEffect(() => {
    pickableVideos.current = [...pickableSearchResults];
    randomDisplayVideos(
      pickableVideos.current,
      cardVideos.length,
      setCardVideos,
      setCardStates
    );
  }, []);

  useEffect(() => {
    setTotalSavingVideoCount(getTotalSavingVideoCount(draftVideos, cardStates));
  });

  return (
    <div className="flex flex-col justify-self-center h-full m-8">
      <div className="flex flex-row justify-center align-middle gap-4 h-full">
        {cardVideos.map((video, idx) => {
          return (
            <VideoPickerCard
              key={idx}
              video={video}
              cardIndex={idx}
              states={cardStates}
              setStates={setCardStates}
              selectable={totalSavingVideoCount < 10}
            />
          );
        })}
      </div>
      <div>
        <p>{totalSavingVideoCount}</p>
      </div>
      <div className="flex justify-end my-4">
        {totalSavingVideoCount < 10 ? (
          <Button onClick={() => rerollCards()}>Show next</Button>
        ) : (
          <LinkButton
            to={pageRoutes.draftPlaylist}
            onClick={() => rerollCards()}
          >
            Save and complete
          </LinkButton>
        )}
      </div>

      <div className="h-full"></div>
    </div>
  );
};

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const { pickableSearchResults, youtubeSearch, searchLoading } = useContext(
    SearchContext
  ) as SearchContextType;

  const { createdPlaylists } = useContext(
    PlaylistContext
  ) as PlaylistContextType;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    console.log('query is now', searchQuery);
  };

  const handleSubmit = async () => {
    try {
      await youtubeSearch(searchQuery);
    } catch (error: any) {
      toast('An error occurred.', { type: 'error' });
    }
  };

  return (
    <div className="flex flex-col justify-self-center h-full">
      <div className="flex justify-center self-center text-3xl content-center h-full">
        <ToastContainer />
        {playlistCreatedToday(createdPlaylists) ? (
          <SplashScreen>
            <p>You've already created your playlist for today! Click&nbsp;</p>
            <Link to={pageRoutes.playlists}>here</Link>
            <p>&nbsp;to view it.</p>
          </SplashScreen>
        ) : pickableSearchResults?.length === 0 ? (
          <SearchView
            searchQuery={searchQuery}
            searchLoading={searchLoading}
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
