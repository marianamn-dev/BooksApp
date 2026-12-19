import {useCallback} from 'react';
import {useFetchDataApi} from '../hooks/apiFetchData';
import {Book} from '../types';

const BASE_URL = 'https://openlibrary.org';

export const useGetBookDetails = () => {
  const {data, loading, error, fetchData, reset} =
    useFetchDataApi<Book>();

  const getBookDetails = useCallback(
    (key: string) => {
      if (!key.trim()) {
        reset();
        return;
      }

      const normalizedKey = key.startsWith('/') ? key : `/${key}`;
      fetchData(`${BASE_URL}${normalizedKey}.json`, {
        headers: {Accept: 'application/json'},
      });
    },
    [fetchData, reset],
  );

  return {bookDetails: data, loading, error, getBookDetails, reset};
};