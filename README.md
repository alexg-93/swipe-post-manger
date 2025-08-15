# Swipe Posts Manager App

A modern mobile application built with Expo and React Native, featuring a clean architecture for managing and displaying posts. This app demonstrates effective state management with Zustand, persistent storage with AsyncStorage, and smooth user interactions with `react-native-gesture-handler` and `react-native-reanimated`.

## ✨ Main Features

- **Browse All Posts**: View a comprehensive list of posts fetched from a remote API.
- **Save Posts**: Easily save interesting posts to a dedicated "Saved Posts" section.
- **Delete Posts**: Remove unwanted posts from your view with a simple swipe gesture.
- **Swipe Gestures**: Intuitive swipe-to-delete (left) and swipe-to-save (right) functionality on post cards.
- **Pull-to-Refresh**: Refresh the list of posts with a pull-down gesture to get the latest content.
- **Persistent Storage**: Saved and deleted post states are persisted locally using `AsyncStorage`, ensuring your preferences are remembered across sessions.
- **Loading & Error States**: Clear visual feedback for data loading and error handling, with a retry mechanism.
- **Responsive UI**: Designed to work seamlessly across different mobile devices.

## 🏗️ Project Architecture

The project follows a modular and scalable architecture, leveraging key React Native and Expo features:

- **Expo Router**: Handles navigation between different screens and tabs (`All Posts` and `Saved Posts`).
- **Zustand for State Management**: A lightweight and flexible state management solution used to manage `allPosts`, `savedPosts`, and `deletedPostIds`.
- **Zustand Persist Middleware**: Integrates `AsyncStorage` to persist `savedPosts` and `deletedPostIds` locally, ensuring data survives app restarts.
- **Custom Hooks (`usePosts`)**: Encapsulates data fetching logic and state interactions, promoting reusability and cleaner components.
- **Service Layer (`postService.ts`)**: Manages API calls to `jsonplaceholder.typicode.com`, separating data fetching concerns from UI components.
- **UI Components**: Reusable React Native components (`PostCard`, `EmptyState`, `ErrorMessage`, `LoadingSpinner`) for consistent UI and better maintainability.
- **React Native Reanimated & Gesture Handler**: Powers the smooth and interactive swipe gestures for saving and deleting posts.
- **TypeScript**: Ensures type safety throughout the codebase, improving code quality and reducing bugs.

## Folder Structure

```
.
├── app/                # Main application code
│   ├── (tabs)/         # Tab navigation layout
│   └── ...
├── assets/             # Images and other assets
├── components/         # Reusable components
├── hooks/              # Custom React hooks
├── services/           # Services for data fetching
├── store/              # State management (Zustand)
└── types/              # TypeScript type definitions
```

## 🚀 Installation Guide

Follow these steps to get the project up and running on your local machine.

### Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (LTS version recommended)
- npm or Yarn
- Expo CLI:
  ```bash
  npm install -g expo-cli
  # or
  yarn global add expo-cli
  ```

### Steps

1.  **Clone the repository**:

    ```bash
    git clone https://github.com/alexg-93/swipe-post-manger.git
    cd swipe-post-manger
    ```


2.  **Install dependencies**:

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the Expo development server**:

    ```bash
    npm run dev
    # or
    npx expo start --clear
    ```

    This will open a new tab in your browser with the Expo Dev Tools. You can then:
    - Scan the QR code with the Expo Go app (iOS or Android) to run on your device.
    - Press `w` to run the app in your web browser.
    - Press `a` to run on Android emulator.
    - Press `i` to run on iOS simulator.

## 📱 Usage

- **All Posts Tab**: Displays a list of posts.
  - **Swipe Left**: Swipe a post card to the left to mark it as deleted.
  - **Swipe Right**: Swipe a post card to the right to save it to your "Saved Posts".
  - **Pull Down**: Pull down on the list to refresh and fetch new posts.
- **Saved Posts Tab**: Shows all the posts you have saved.
  - **Trash Icon**: Tap the trash icon on a saved post to unsave it.
