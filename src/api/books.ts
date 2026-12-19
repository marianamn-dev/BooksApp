import { useCallback, useEffect, useRef, useState } from "react";
import { useFetchDataApi } from "../hooks";
import { BookSearchResponse } from "../types";
import { Book } from "../types";

const BASE_URL = "http://openlibrary.org/search.json";
const DEFAULT_LIMIT = 50;

export const useSearchBooks = () => {
  const {
    data,
    loading,
    error,
    fetchData,
    reset: resetFetch,
  } = useFetchDataApi<BookSearchResponse>();
  const [books, setBooks] = useState<Book[]>([]);
  const pageRef = useRef(1);
  const queryRef = useRef("");
  const hasMoreRef = useRef(true);
  const requestInFlightRef = useRef(false);

  const searchBooks = useCallback(
    (query: string) => {
      if (!query.trim()) {
        resetFetch();
        setBooks([]);
        pageRef.current = 1;
        queryRef.current = "";
        hasMoreRef.current = true;
        requestInFlightRef.current = false;
        return;
      }

      queryRef.current = query;
      pageRef.current = 1;
      hasMoreRef.current = true;
      requestInFlightRef.current = true;
      setBooks([]);
      const url = `${BASE_URL}?q=${encodeURIComponent(
        query,
      )}&page=1&limit=${DEFAULT_LIMIT}&sort=title`;

      fetchData(url, {
        headers: { Accept: "application/json" },
      });
    },
    [fetchData, resetFetch],
  );

  const loadMore = useCallback(() => {
    if (
      loading ||
      requestInFlightRef.current ||
      !hasMoreRef.current ||
      !queryRef.current
    ) {
      return;
    }

    const nextPage = pageRef.current + 1;
    pageRef.current = nextPage;
    requestInFlightRef.current = true;
    const url = `${BASE_URL}?q=${encodeURIComponent(
      queryRef.current,
    )}&page=${nextPage}&limit=${DEFAULT_LIMIT}&sort=title`;

    fetchData(url, {
      headers: { Accept: "application/json" },
    });
  }, [fetchData, loading]);

  useEffect(() => {
    if (!loading) {
      requestInFlightRef.current = false;
    }
  }, [loading]);

  useEffect(() => {
    if (data) {
      if (pageRef.current === 1) {
        setBooks(data.docs);
      } else {
        setBooks((prev) => [...prev, ...data.docs]);
      }

      const totalLoaded =
        (pageRef.current - 1) * DEFAULT_LIMIT + data.docs.length;
      hasMoreRef.current = totalLoaded < data.num_found;
    }
  }, [data]);

  const reset = useCallback(() => {
    resetFetch();
    setBooks([]);
    pageRef.current = 1;
    queryRef.current = "";
    hasMoreRef.current = true;
    requestInFlightRef.current = false;
  }, [resetFetch]);

  return {
    books,
    loading,
    error,
    hasMore: hasMoreRef.current,
    searchBooks,
    loadMore,
    reset,
  };
};
