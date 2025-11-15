export interface FAQ {
  id: string;
  title: string;
  body: string;
  snippet: string;
}

export interface SearchResponse {
  results: FAQ[];
  message?: string;
  summary?: string;
  sources?: string[];
}

