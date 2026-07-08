import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { shortenUrl, fetchUrls, deleteUrlById } from '../services/api';

export function useUrlShortener() {
  const [urls, setUrls] = useState([]);
  const [latest, setLatest] = useState(null);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadUrls = useCallback(async () => {
    try {
      setIsLoadingHistory(true);
      const data = await fetchUrls();
      setUrls(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    loadUrls();
  }, [loadUrls]);

  const createShortUrl = useCallback(
    async (originalUrl, customAlias) => {
      setIsSubmitting(true);
      try {
        const { data, reused } = await shortenUrl(originalUrl, customAlias || undefined);
        setLatest(data);
        toast.success(reused ? 'Found an existing short link for that URL' : 'Short link created');
        await loadUrls();
        return data;
      } catch (err) {
        toast.error(err.message);
        throw err;
      } finally {
        setIsSubmitting(false);
      }
    },
    [loadUrls]
  );

  const removeUrl = useCallback(
    async (id) => {
      try {
        await deleteUrlById(id);
        setUrls((prev) => prev.filter((u) => u.id !== id));
        if (latest?.id === id) setLatest(null);
        toast.success('Link deleted');
      } catch (err) {
        toast.error(err.message);
      }
    },
    [latest]
  );

  return {
    urls,
    latest,
    isLoadingHistory,
    isSubmitting,
    createShortUrl,
    removeUrl,
    refresh: loadUrls,
  };
}
