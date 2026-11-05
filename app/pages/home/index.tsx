import { Button } from '~/components/button/index.js';
import type { Route } from './+types/index.js';
import { TextInput } from '~/components/text-input/index.js';
import { useState } from 'react';
import MockData from '../../../mock/mock-search.json' with { type: 'json' };
import VideoPickerCard from '~/components/video-picker-card/index.js';
import { parseSearchVideo } from './utils.js';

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
  return (
    <div className="flex flex-col justify-self-center h-full m-8">
      <div className="flex flex-row justify-center align-middle gap-4 h-full">
        <VideoPickerCard
          video={parseSearchVideo(MockData.items[0].snippet)}
          onClick={() => {}}
        ></VideoPickerCard>
        <VideoPickerCard
          video={parseSearchVideo(MockData.items[1].snippet)}
          onClick={() => {}}
        ></VideoPickerCard>
        <VideoPickerCard
          video={parseSearchVideo(MockData.items[2].snippet)}
          onClick={() => {}}
        ></VideoPickerCard>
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
