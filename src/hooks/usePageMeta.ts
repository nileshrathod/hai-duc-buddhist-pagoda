import {useEffect} from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
}

export function usePageMeta({title, description}: PageMetaOptions) {
  useEffect(() => {
    const fullTitle = title.includes('Hai Duc Buddhist Pagoda')
      ? title
      : `${title} — Hai Duc Buddhist Pagoda`;
    document.title = fullTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', description);
  }, [title, description]);
}
