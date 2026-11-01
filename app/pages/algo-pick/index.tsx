import { useState } from 'react';
import type { Route } from '../../+types/root';
import { Button } from '~/components/button';
import { TextInput } from '~/components/text-input';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'AlgoPick' }, { name: 'description', content: 'Welcome!' }];
}

const SearchBar = ({
  handleSearchChange,
  searchQuery,
  handleKeyDown,
  ...props
}: any) => {
  return (
    <TextInput
      key="search-bar"
      placeholder="Search a video"
      onChange={handleSearchChange}
      value={searchQuery}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
};

const SearchView = ({
  searchQuery,
  searchSubmission,
  setSearchSubmission,
  handleSearchChange,
  handleKeyDown,
}: any) => {
  console.log('search view render');
  return (
    <div
      key="search-view"
      className="flex flex-col justify-self-center h-full m-8"
    >
      <div key="main" className="flex justify-center">
        <h1>Algo Pick</h1>
      </div>
      <div className="h-full"></div>
      <div key="search" className="flex justify-center align-middle gap-4">
        <SearchBar
          key="bar"
          handleSearchChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            handleSearchChange(e)
          }
          handleKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
            handleKeyDown(e)
          }
          searchQuery={searchQuery}
        ></SearchBar>
        <Button onClick={() => setSearchSubmission(searchQuery)}>Submit</Button>
      </div>
      <div className="h-full"></div>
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

const AlgoPick = () => {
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log('input', e.key);
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return searchSubmission === '' ? (
    <SearchView
      searchQuery={searchQuery}
      searchSubmission={searchSubmission}
      setSearchSubmission={setSearchSubmission}
      handleSearchChange={handleSearchChange}
      handleKeyDown={handleKeyDown}
    />
  ) : (
    <PickView />
  );
};

export default AlgoPick;
