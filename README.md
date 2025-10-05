# Movie Search App

A simple React + TypeScript application for searching movies and TV shows using the OMDb API. Built to practice API integration, TypeScript type safety, and runtime data validation in React.

![React](https://img.shields.io/badge/React-19.x-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- Search for movies and TV shows by title
- Display detailed information including plot, cast, ratings, and runtime
- Runtime type validation for API responses
- Loading states and error handling

## Concepts

This project focuses on practicing key concepts in modern React development:

- **API Integration**: Fetching data from external APIs and handling responses
- **TypeScript Type Safety**: Implementing proper types and type guards for runtime validation
- **State Management**: Managing multiple states for loading, errors, and search results
- **Error Handling**: Graceful error handling with user feedback
- **Type Predicates**: Using TypeScript's type guard pattern with `data is Movie`
- **Async/Await**: Handling asynchronous operations in React

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OMDb API key (free at [omdbapi.com](http://www.omdbapi.com/apikey.aspx))

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/movie-search-app.git
cd movie-search-app
```

2. Install dependencies
```bash
npm install
```

3. Add your API key

Open `src/App.tsx` and replace the placeholder with your OMDb API key:
```typescript
const API_KEY = "your_api_key_here"
```

For production use, consider using environment variables instead.

4. Start the development server
```bash
npm run dev
```

## License

MIT

## Acknowledgments

- Movie data provided by [OMDb API](http://www.omdbapi.com/)