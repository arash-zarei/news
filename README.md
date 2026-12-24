# ORBIT – SPACE NEWS

A modern and responsive space news platform built with React. Explore the latest spaceflight news, discover articles, read space blogs, and browse reports from different space news sources.

## Features

- **Homepage:** Featured news, latest articles, blogs, reports, and mission highlights.
- **Articles:** Browse and explore space news articles.
- **Blogs:** Discover space-related blogs and publications.
- **Reports:** Explore reports and research about space exploration.
- **Search:** Search articles by keywords.
- **Content Details:** Reusable details component for articles, blogs, and reports.
- **Reusable Skeletons:** Shared loading skeleton component for content details.
- **Pagination:** Navigate through content pages.
- **Search & Filtering:** Search, sort, and filter archived content.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## Tech Stack

- React
- Vite
- React Router DOM
- Axios
- CSS Modules
- React Icons
- Spaceflight News API v4

## API

This project uses the Spaceflight News API v4 to retrieve space-related content.

API Documentation:

https://api.spaceflightnewsapi.net/v4/docs

Available endpoints:

- `/articles/`
- `/articles/{id}/`
- `/blogs/`
- `/blogs/{id}/`
- `/reports/`
- `/reports/{id}/`

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd orbit
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

## Reusable Components

The project uses shared components to reduce code duplication and improve maintainability.

### ContentDetails

A reusable component for displaying detailed information about different content types.

```jsx
<ContentDetails data={article} type="article" />

<ContentDetails data={blog} type="blog" />

<ContentDetails data={report} type="report" />
```

### ContentDetailsSkeleton

A shared loading skeleton component used across all content detail pages.

```jsx
<ContentDetailsSkeleton type="article" />

<ContentDetailsSkeleton type="blog" />

<ContentDetailsSkeleton type="report" />
```

## License

This project is developed for educational and portfolio purposes.
