import { Router, Request, Response } from 'express';
import { searchFAQs } from '../services/searchService';

const router = Router();
// POST /search
interface SearchRequest {
  query: string;
}

router.post('/search', (req: Request, res: Response) => {
  try {
    const { query } = req.body as SearchRequest;

    // Validating  query
    if (!query || query.trim() === '') {
      return res.status(400).json({
        error: 'Query parameter is required and cannot be empty',
        results: []
      });
    }

    // Performing search
    const results = searchFAQs(query);

    // Checking if no matches found
    if (results.length === 0) {
      return res.json({
        message: 'No matches found for your query. Try different keywords.',
        results: [],
        summary: '',
        sources: []
      });
    }

    // Generating summary from top results
    const summary = generateSummary(results);
    const sources = results.map(r => r.id);

    return res.json({
      results,
      summary,
      sources,
      message: `Found ${results.length} result${results.length > 1 ? 's' : ''}`
    });

  } catch (error) {
    console.error('Search error:', error);
    return res.status(500).json({
      error: 'An error occurred while processing your search',
      results: []
    });
  }
});

function generateSummary(results: any[]): string {
  if (results.length === 0) return '';

  // Taking first sentence or up to 100 chars from each result's body
  // and combining them into a concise summary could be improved with NLP techniques
  // for better coherence or add more advanced summarization.
  // here we keep it simple for tasks purposes.
  // I can make this more advanced for future improvements using GENERATIVE AI models or NLP libraries.
  const snippets = results.map(result => {
    const firstSentence = result.body.split('.')[0] + '.';
    return firstSentence.length > 100 
      ? result.body.substring(0, 100) + '...'
      : firstSentence;
  });

  // Combining into 2-3 sentences
  if (snippets.length === 1) {
    return snippets[0];
  } else if (snippets.length === 2) {
    return `${snippets[0]} Additionally, ${snippets[1].toLowerCase()}`;
  } else {
    return `${snippets[0]} ${snippets[1]} ${snippets[2]}`;
  }
}

export default router;

