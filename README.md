# Mini Full-Stack Search

A compact search user interface with a backend API that retrieves and displays top matches from a local FAQ dataset.

## Features

- **Modern React Frontend** with TypeScript and Vite
- **Express Backend API** with TypeScript
- **Smart Keyword Scoring Algorithm** for relevant search results
- **Beautiful UI** with loading, empty, and error states
- **Bonus Features**: Combined summary of results and source tracking

##  Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Data**: Local JSON file (no database required)

## Project Structure

```
mini-fullstack-search/
├── backend/              # Express API server
│   ├── src/
│   │   ├── server.ts     # Main server file
│   │   ├── routes/       # API routes
│   │   │   └── search.ts # Search endpoint
│   │   └── services/     # Business logic
│   │       └── searchService.ts  # Search algorithm
│   ├── package.json
│   └── tsconfig.json
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── SearchBar.tsx
│   │   │   └── SearchResults.tsx
│   │   ├── services/     # API client
│   │   │   └── api.ts
│   │   ├── types.ts      # TypeScript types
│   │   ├── App.tsx       # Main app component
│   │   └── main.tsx      # Entry point
│   ├── package.json
│   └── vite.config.ts
├── data/
│   └── faqs.json         # FAQ dataset
├── package.json          # Root package with scripts
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Installation & Running

1. **Clone or download this repository**

2. **Install all dependencies** (root, backend, and frontend)

```bash
npm run install:all
```

Alternatively, we can use the shorthand:

```bash
npm i && cd backend && npm i && cd ../frontend && npm i && cd ..
```

3. **Create a `.env` file in the backend directory** (optional)

```bash
# backend/.env
PORT=3001
NODE_ENV=development
```

If you don't create this file, the backend will use default values.

4. **Run the development servers**

```bash
npm run dev
```

This command will start both the backend and frontend servers concurrently:
- **Backend**: http://localhost:3001
- **Frontend**: http://localhost:3000

The frontend will automatically proxy API requests to the backend.

##  API Documentation

### POST /api/search

Search for FAQs based on a keyword query.

**Request:**

```json
{
  "query": "trust badges"
}
```

**Response (Success - 200):**

```json
{
  "results": [
    {
      "id": "1",
      "title": "Trust badges near CTA",
      "body": "Adding trust badges near the primary CTA increased signups by 12%.",
      "snippet": "Adding trust badges near the primary CTA increased signups by 12%."
    }
  ],
  "summary": "Adding trust badges near the primary CTA increased signups by 12%.",
  "sources": ["1"],
  "message": "Found 1 result"
}
```

**Response (Empty Query - 400):**

```json
{
  "error": "Query parameter is required and cannot be empty",
  "results": []
}
```

**Response (No Matches - 200):**

```json
{
  "message": "No matches found for your query. Try different keywords.",
  "results": [],
  "summary": "",
  "sources": []
}
```
## Search Algorithm

The search algorithm uses a **keyword scoring system** with the following logic:

1. **Exact phrase match in title**: +100 points
2. **Exact phrase match in body**: +50 points
3. **Individual term in title**: +10 points per occurrence
4. **Individual term in body**: +2 points per occurrence
5. **All terms present in title**: +30 bonus points
6. **All terms present in body**: +15 bonus points

Results are sorted by score (descending) and limited to top 3 matches.

## UI States

The frontend handles all required states beautifully:

1. **Initial State**: Welcome message prompting user to search
2. **Loading State**: Spinner with "Searching..." message
3. **Results State**: Cards showing title, snippet, and expandable full content
4. **Empty Results State**: Friendly "No Results Found" message
5. **Error State**: Red alert box with error message

## Assumptions

1. **Case-insensitive search**: All searches are case-insensitive for better UX
2. **Snippet generation**: Automatically generates 150-character snippets centered around matching keywords
3. **Multiple term handling**: Queries with multiple words score higher when all terms appear together
4. **Port numbers**: Backend uses port 3001, frontend uses port 3000 (configurable in .env)
5. **No authentication**: Public API endpoint (as per requirements)

## Testing the Application

### Test Query 1: "trust badges"
- Should return FAQ ID "1" as the top result ("Trust badges near CTA")
- This is the critical acceptance test

### Test Query 2: "form"
- Should return FAQ ID "2" about above-the-fold form

### Test Query 3: "funnel"
- Should return FAQ ID "5" about down-funnel icon

### Test Query 4: "" (empty)
- Should return 400 error

### Test Query 5: "xyzabc123nonexistent"
- Should return empty array with friendly message

### Test Query 6: "test"
- Should return FAQ ID "4" about test ID visibility


## Available Scripts

```bash
# Install all dependencies (root, backend, frontend)
npm run install:all

# Run both backend and frontend in development mode
npm run dev

# Run only backend
npm run dev:backend

# Run only frontend
npm run dev:frontend
```
