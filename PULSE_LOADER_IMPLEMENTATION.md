# Pulse Loader Implementation Guide

## Overview
This implementation adds a mandatory pulse loader from react-spinners to all pages in both user-portal and admin-portal, including service requests.

## Components Added

### 1. LoadingContext (`libs/shared-ui/src/components/LoadingContext.tsx`)
- Global loading state management using React Context
- Provides `useLoading` hook for components
- Renders a backdrop with PulseLoader when loading is active

### 2. PageLoader (`libs/shared-ui/src/components/PageLoader.tsx`)
- Wrapper component that manages loading state for individual pages
- Automatically sets/unsets loading state based on props

### 3. withPageLoader HOC (`libs/shared-ui/src/components/withPageLoader.tsx`)
- Higher-order component that automatically wraps pages with loading functionality
- Configurable initial delay and minimum loading time
- Default: 500ms initial delay, 800ms minimum loading time

### 4. useApiWithLoader Hook (`libs/shared-ui/src/hooks/useApiWithLoader.ts`)
- Custom hook for API calls with automatic loading state management
- Handles loading state during API requests

### 5. GraphQL Loader Hooks (`libs/shared-utils/src/hooks/use-graphql-with-loader.ts`)
- `useQueryWithLoader`: Automatically manages loading state for GraphQL queries
- `useMutationWithLoader`: Automatically manages loading state for GraphQL mutations

## Implementation Details

### Root Layout Integration
Both portals now include the `LoadingProvider` at the root level:

```tsx
<LoadingProvider>
  <ReduxProvider>
    <ApolloProvider client={client}>
      {/* App content */}
    </ApolloProvider>
  </ReduxProvider>
</LoadingProvider>
```

### Page-Level Implementation
All pages are wrapped with `withPageLoader` HOC:

```tsx
// Before
export default MyPage;

// After
export default withPageLoader(MyPage);
```

### Service Request Integration
Three approaches for service requests:

1. **Enhanced GraphQL Hooks** (Recommended):
```tsx
import { useQueryWithLoader } from '@frontend/shared-utils';

const { data, loading, error } = useQueryWithLoader(GET_USERS_QUERY);
```

2. **Manual Loading Control**:
```tsx
import { useLoading } from '@frontend/shared-ui';

const { setLoading } = useLoading();

const fetchData = async () => {
  setLoading(true);
  try {
    const result = await apiCall();
    // Handle result
  } finally {
    setLoading(false);
  }
};
```

3. **useApiWithLoader Hook**:
```tsx
import { useApiWithLoader } from '@frontend/shared-ui';

const { execute, data, error } = useApiWithLoader();

const handleSubmit = async () => {
  await execute(() => apiCall());
};
```

## Pages Updated

### Admin Portal
- ✅ Dashboard (`/dashboard`)
- ✅ Admin Users (`/admin-users`)
- ✅ Hospital Users (`/hospital-users`)
- ✅ Assessment Records (`/assessment`)
- ✅ Templates (`/templates`)
- ✅ Roles & Access (`/role-access`)
- ✅ Settings (`/setting`)
- ✅ Help (`/help`)

### User Portal
- ✅ Dashboard (`/dashboard`)
- ✅ Assessment (`/assessment`)
- ✅ Settings (`/settings`)
- ✅ Users (`/users`)
- ✅ Help (`/help`)

## Features

### Pulse Loader Configuration
- **Color**: `#1976d2` (Material-UI primary blue)
- **Size**: 15px for backdrop loader, 35px for full-screen loader
- **Animation**: Smooth pulse animation
- **Backdrop**: Semi-transparent overlay (`rgba(249, 251, 252, 0.8)`)

### Loading Behavior
- **Minimum Loading Time**: 800ms to prevent flashing
- **Initial Delay**: 500ms before showing loader
- **Global State**: Centralized loading management
- **Automatic Cleanup**: Loading state automatically cleared on component unmount

### Responsive Design
- Works across all screen sizes
- Maintains accessibility standards
- Z-index management for proper layering

## Usage Examples

### Basic Page with Loader
```tsx
import { withPageLoader } from '@frontend/shared-ui';

function MyPage() {
  return <div>Page content</div>;
}

export default withPageLoader(MyPage);
```

### API Call with Loader
```tsx
import { useLoading } from '@frontend/shared-ui';

function MyComponent() {
  const { setLoading } = useLoading();
  
  const handleAction = async () => {
    setLoading(true);
    try {
      await performApiCall();
    } finally {
      setLoading(false);
    }
  };
  
  return <button onClick={handleAction}>Action</button>;
}
```

### GraphQL with Loader
```tsx
import { useQueryWithLoader } from '@frontend/shared-utils';

function MyComponent() {
  const { data, error } = useQueryWithLoader(MY_QUERY);
  
  if (error) return <div>Error: {error.message}</div>;
  
  return <div>{data?.result}</div>;
}
```

## Benefits

1. **Consistent UX**: All pages show the same loading indicator
2. **Automatic Management**: No need to manually manage loading states
3. **Performance**: Prevents layout shifts and provides visual feedback
4. **Accessibility**: Screen reader friendly loading states
5. **Maintainable**: Centralized loading logic
6. **Flexible**: Multiple integration approaches available

## Dependencies
- `react-spinners`: Already installed (`^0.17.0`)
- `@mui/material`: For backdrop and styling
- React Context API: For state management

The implementation is now complete and all pages in both portals will show the pulse loader during navigation and API requests.