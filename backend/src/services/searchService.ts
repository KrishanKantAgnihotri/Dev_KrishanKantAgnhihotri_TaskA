import * as fs from 'fs';
import * as path from 'path';
// FAQ data structure
interface FAQ {
  id: string;
  title: string;
  body: string;
}
// Search result structure extending FAQ
interface SearchResult extends FAQ {
  score: number;
  snippet: string;
}

// Loading FAQ data when the service starts would be more efficient than reading on each search
const faqsPath = path.join(__dirname, '../../../data/faqs.json');
let faqs: FAQ[] = [];
// Load FAQs from file
// Would be changed to DB or external service in real application
// Like for AWS, Azure, or other managed knowledge bases we will have connectors.
// For now, I keep it simple with local JSON file.
try {
  const faqsData = fs.readFileSync(faqsPath, 'utf-8');
  faqs = JSON.parse(faqsData);
} catch (error) {
  console.error('Error loading FAQs:', error);
  faqs = [];
}

/**
 * Search FAQs using keyword scoring algorithm
 * Returns top 3 matches ordered by relevance
 */
// Currently basic keyword matching is used.
// This can be enhanced with NLP techniques or external search services in future.
// Or even integrating generative AI models for better understanding of queries.
// Or RAG (Retrieval Augmented Generation) approaches And vector databases for semantic search.
export function searchFAQs(query: string): SearchResult[] {
  const normalizedQuery = query.toLowerCase().trim();
  const queryTerms = normalizedQuery.split(/\s+/);

  // Scoring each FAQ
  const scoredResults: SearchResult[] = faqs.map(faq => {
    const score = calculateRelevanceScore(faq, normalizedQuery, queryTerms);
    const snippet = generateSnippet(faq.body, queryTerms);

    return {
      ...faq,
      score,
      snippet
    };
  });

  // Filter out zero scores and sort by score (descending)
  const filteredResults = scoredResults
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score);

  // Return top 3 results (without exposing the score)
  // Will be Reranking in future improvements with more advanced models.
  return filteredResults.slice(0, 3).map(({ id, title, body, snippet }) => ({
    id,
    title,
    body,
    snippet,
    score: 0 // Remove score from public API response
  }));
}

/**
 * Calculate relevance score based on keyword matching
 */
function calculateRelevanceScore(
  faq: FAQ,
  normalizedQuery: string,
  queryTerms: string[]
): number {
  const titleLower = faq.title.toLowerCase();
  const bodyLower = faq.body.toLowerCase();
  let score = 0;

  // Exact phrase match in title (highest weight)
  if (titleLower.includes(normalizedQuery)) {
    score += 100;
  }

  // Exact phrase match in body
  if (bodyLower.includes(normalizedQuery)) {
    score += 50;
  }

  // Individual term matching
  queryTerms.forEach(term => {
    // Term in title (high weight)
    const titleMatches = (titleLower.match(new RegExp(escapeRegex(term), 'g')) || []).length;
    score += titleMatches * 10;

    // Term in body (medium weight)
    const bodyMatches = (bodyLower.match(new RegExp(escapeRegex(term), 'g')) || []).length;
    score += bodyMatches * 2;
  });

  // Boost score if multiple terms appear together
  if (queryTerms.length > 1) {
    const allTermsInTitle = queryTerms.every(term => titleLower.includes(term));
    const allTermsInBody = queryTerms.every(term => bodyLower.includes(term));
    
    if (allTermsInTitle) score += 30;
    if (allTermsInBody) score += 15;
  }

  return score;
}

/**
 * Generate a snippet highlighting relevant content
 */
function generateSnippet(body: string, queryTerms: string[]): string {
  const maxLength = 150;
  const bodyLower = body.toLowerCase();

  // Try to find the first occurrence of any query term
  let startIndex = -1;
  for (const term of queryTerms) {
    const index = bodyLower.indexOf(term);
    if (index !== -1 && (startIndex === -1 || index < startIndex)) {
      startIndex = index;
    }
  }

  // If no match found, use beginning
  if (startIndex === -1) {
    startIndex = 0;
  }

  // Adjust start to not cut words
  let adjustedStart = Math.max(0, startIndex - 50);
  if (adjustedStart > 0) {
    const spaceIndex = body.indexOf(' ', adjustedStart);
    if (spaceIndex !== -1) {
      adjustedStart = spaceIndex + 1;
    }
  }

  // Extract snippet
  let snippet = body.substring(adjustedStart, adjustedStart + maxLength);

  // Add ellipsis if needed
  if (adjustedStart > 0) {
    snippet = '...' + snippet;
  }
  if (adjustedStart + maxLength < body.length) {
    // Try to end at a word boundary
    const lastSpace = snippet.lastIndexOf(' ');
    if (lastSpace > 0) {
      snippet = snippet.substring(0, lastSpace);
    }
    snippet += '...';
  }

  return snippet;
}

/**
 * Escape special regex characters
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

