import { useEffect, useState } from 'react';

const contentCache = new Map();
const pendingRequests = new Map();

export function fetchJsonCached(path) {
  if (contentCache.has(path)) {
    return Promise.resolve(contentCache.get(path));
  }
  if (pendingRequests.has(path)) {
    return pendingRequests.get(path);
  }

  const promise = fetch(path)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to load ${path}`);
      }
      const payload = await response.json();
      contentCache.set(path, payload);
      return payload;
    })
    .finally(() => {
      pendingRequests.delete(path);
    });

  pendingRequests.set(path, promise);
  return promise;
}

export default function useContentData(path, initialValue = []) {
  const cached = contentCache.get(path);
  const [data, setData] = useState(cached ?? initialValue);
  const [isLoading, setIsLoading] = useState(!cached);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      if (!contentCache.has(path)) {
        setIsLoading(true);
      }
      setError('');
      try {
        const payload = await fetchJsonCached(path);
        if (!cancelled) {
          setData(payload);
          requestAnimationFrame(() => {
            window.dispatchEvent(new Event('kalpa:content-loaded'));
          });
        }
      } catch (fetchError) {
        if (!cancelled) {
          setError(fetchError.message || 'Unable to load content right now.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [path]);

  return { data, isLoading, error };
}
