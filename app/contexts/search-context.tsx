import { createContext, useEffect, useState, type ReactNode } from 'react';
import type { Video } from '../../types/youtube.ts';
import { getSearch } from '~/api/api-client.ts';
import { searchResultToVideoList } from '~/pages/home/utils.ts';

export type SearchContextType = {
  pickableSearchResults: Video[];
  setPickableSearchResults: React.Dispatch<React.SetStateAction<Video[]>>;
  youtubeSearch: (query: string) => Promise<void>;
};

export const SearchContext = createContext<SearchContextType | null>(null);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [pickableSearchResults, setPickableSearchResults] = useState<Video[]>(
    []
  );

  const youtubeSearch = async (query: string) => {
    const res = await getSearch(query);

    setPickableSearchResults(searchResultToVideoList(res));
  };

  return (
    <SearchContext
      value={{
        pickableSearchResults,
        setPickableSearchResults,
        youtubeSearch,
      }}
    >
      {children}
    </SearchContext>
  );
};
