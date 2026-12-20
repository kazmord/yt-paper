import { createContext, useState, type ReactNode } from 'react';
import type { Video } from '../../types/youtube.ts';
import { getSearch } from '~/api/api-client.ts';
import { searchResultToVideoList } from '~/pages/home/utils.ts';

export type SearchContextType = {
  pickableSearchResults: Video[];
  setPickableSearchResults: React.Dispatch<React.SetStateAction<Video[]>>;
  youtubeSearch: (query: string) => Promise<void>;
  searchLoading: boolean;
};

export const SearchContext = createContext<SearchContextType | null>(null);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [pickableSearchResults, setPickableSearchResults] = useState<Video[]>(
    []
  );
  const [searchLoading, setSearchLoading] = useState<boolean>(false);

  const youtubeSearch = async (query: string) => {
    setSearchLoading(true);
    try {
      const res = await getSearch(query);
      setPickableSearchResults(searchResultToVideoList(res));
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <SearchContext
      value={{
        pickableSearchResults,
        setPickableSearchResults,
        youtubeSearch,
        searchLoading,
      }}
    >
      {children}
    </SearchContext>
  );
};
