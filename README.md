# Book Search App

## Overview

Book Search App is a React Native mobile application that enables users to search for books and view detailed book information. The application integrates with the [Open Library API](https://openlibrary.org/dev/docs/api/books) to provide comprehensive search functionality.

## Technical Stack

- **Framework:** React Native 0.89.1 (bootstrapped with [`@react-native-community/cli`](https://github.com/react-native-community/cli))
- **React:** 19.3.0
- **Language:** TypeScript
- **Testing:** Jest
- **Networking:** Fetch API
- **Data Source:** [Open Library API](https://openlibrary.org/dev/docs/api/books)
- **iOS Native Dependencies:** Swift Package Manager

## Features

- Search results sorted by title
- Paginated responses (50 results per request)
- Book detail view

## Prerequisites

- Node.js >= 22.13.0
- npm
- Android Studio and Android SDK
- Xcode and iOS Simulator (iOS only)

## Installation

Install the JavaScript dependencies from the lockfile:

```sh
npm ci
```

## Folder Structure

```
src/
├── App.tsx                           # Application entry point
├── api/
│   ├── books.ts                      # Book search API hook
│   ├── book.ts                       # Book details API hook
│   └── index.ts                      # API exports
├── components/                       # Shared UI components
│   ├── __tests__/                    # Component tests
│   ├── Button.tsx
│   ├── Loader.tsx
│   ├── NetworkAlert.tsx
│   └── index.ts
├── enums/                            # Enum definitions
├── hooks/
│   ├── useFetchDataApi.ts            # Shared data fetching hook
│   └── index.ts                      # Hook exports
├── navigation/
│ └── RootNavigator.tsx               # Navigation stack configuration
├── screens/
│ ├── book-details/
│ │   ├── __tests__/                  # Book details tests
│ │   └── BookDetailsScreen.tsx       # Book details view
│ └── home/
│   ├── __tests__/                    # Home screen tests
│   ├── components/
│   │   ├── BooksList.tsx             # Search results list
│   │   ├── SearchContainer.tsx       # Search input container
│   │   └── index.ts
│   └── HomeScreen.tsx                # Main search screen
├── styles/                            # Shared colors and typography
└── types/                             # TypeScript type definitions
```

## Getting Started

### Starting the Metro Bundler

```sh
npm start
```

### Running on Android

```sh
npm run android
```

### Running on iOS

iOS native dependencies use Swift Package Manager. Launch the application from the project root:

```sh
npm run ios
```

## Running Tests

```sh
npm run test
```

## Demo

### iOS

<details>
<summary>Show iOS demo</summary>

![iOS demo](./resources/ios.gif)

</details>

### Android

<details>
<summary>Show Android demo</summary>

![Android demo](./resources/android.gif)

</details>

## TODO and Potential Improvements

- Add persistence with `@react-native-async-storage/async-storage`.
  - Cache search responses by query and page.
  - Cache book-detail responses by book key.
  - Display cached results when the device is offline.
  - Add cache expiration and invalidation rules.
- Add request timeouts and explicit retry behavior for slow or unavailable network connections.
- Render additional book-detail fields returned by the Books API.
- Add pagination and API-hook tests for cached and offline states.
