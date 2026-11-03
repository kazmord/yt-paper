import { Button } from '~/components/button';
import type { Route } from '../../+types/root';
import { TextInput } from '~/components/text-input';
import { useState } from 'react';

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
  );
};

const PickView = (setSearchSubmission: any) => {
  return (
    <div className="flex flex-col justify-self-center h-full m-8">
      <div className="flex justify-center">
        <h1>Build your Playlist!</h1>
      </div>
      <div className="h-full"></div>
      <div className="flex justify-center align-middle gap-4">
        <Button
          onClick={() => {
            setSearchSubmission('');
          }}
        >
          Submit
        </Button>
      </div>
      <div className="h-full"></div>
      <div className="flex text-3xl align-bottom justify-between">
        <Button onClick={() => {}}>Review Playlist</Button>
        <Button onClick={() => {}}>More Recs</Button>
      </div>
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
    <div className="flex flex-col justify-self-center h-full m-8">
      <div className="h-full"></div>
      <div className="flex justify-center self-center text-3xl align-middle">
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
      <div className="h-full"></div>
    </div>
  );
};

export default Home;
