# Redux Toolkit Cheat Sheet 📋

Quick reference for Redux Toolkit patterns and syntax.

## 🏪 Store Setup

```javascript
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    feature: featureReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(customMiddleware),
  devTools: process.env.NODE_ENV !== 'production',
});
```

---

## 🍕 Create Slice

### Basic Slice
```javascript
import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'feature',
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    // Synchronous actions
    setData: (state, action) => {
      state.data = action.payload;
    },
    clearData: (state) => {
      state.data = null;
    },
  },
});

export const { setData, clearData } = slice.actions;
export default slice.reducer;
```

### With Prepare Callback
```javascript
reducers: {
  addItem: {
    reducer: (state, action) => {
      state.items.push(action.payload);
    },
    prepare: (text) => {
      return {
        payload: {
          id: nanoid(),
          text,
          createdAt: new Date().toISOString(),
        },
      };
    },
  },
}
```

---

## 🔄 Async Thunks

### Basic Async Thunk
```javascript
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchData = createAsyncThunk(
  'feature/fetchData',
  async (arg, thunkAPI) => {
    const response = await api.getData(arg);
    return response.data;
  }
);
```

### With Error Handling
```javascript
export const fetchData = createAsyncThunk(
  'feature/fetchData',
  async (arg, { rejectWithValue }) => {
    try {
      const response = await api.getData(arg);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

### Access State and Dispatch
```javascript
export const complexThunk = createAsyncThunk(
  'feature/complex',
  async (arg, { getState, dispatch }) => {
    const state = getState();
    dispatch(someAction());
    return result;
  }
);
```

### Conditional Dispatch
```javascript
export const fetchData = createAsyncThunk(
  'feature/fetchData',
  async (arg, { getState }) => {
    // ... fetch logic
  },
  {
    condition: (arg, { getState }) => {
      const { loading } = getState().feature;
      if (loading) {
        return false; // Skip dispatch
      }
    },
  }
);
```

---

## 📦 Extra Reducers

### Handle Async States
```javascript
extraReducers: (builder) => {
  builder
    .addCase(fetchData.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchData.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    })
    .addCase(fetchData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || action.error.message;
    });
}
```

### Handle Multiple Thunks
```javascript
extraReducers: (builder) => {
  builder
    .addCase(thunk1.fulfilled, (state, action) => {
      // Handle thunk1
    })
    .addCase(thunk2.fulfilled, (state, action) => {
      // Handle thunk2
    })
    .addMatcher(
      (action) => action.type.endsWith('/pending'),
      (state) => {
        state.loading = true;
      }
    )
    .addDefaultCase((state, action) => {
      // Default handler
    });
}
```

---

## 🎯 Selectors

### Basic Selectors
```javascript
// In slice file
export const selectData = (state) => state.feature.data;
export const selectLoading = (state) => state.feature.loading;
export const selectError = (state) => state.feature.error;
```

### Memoized Selectors (with Reselect)
```javascript
import { createSelector } from '@reduxjs/toolkit';

export const selectItems = (state) => state.feature.items;
export const selectFilter = (state) => state.feature.filter;

export const selectFilteredItems = createSelector(
  [selectItems, selectFilter],
  (items, filter) => {
    return items.filter(item => item.status === filter);
  }
);
```

### Parameterized Selectors
```javascript
export const selectItemById = createSelector(
  [selectItems, (state, itemId) => itemId],
  (items, itemId) => items.find(item => item.id === itemId)
);

// Usage
const item = useSelector(state => selectItemById(state, itemId));
```

---

## 🎣 Hooks

### useSelector
```javascript
import { useSelector } from 'react-redux';

const Component = () => {
  const data = useSelector(selectData);
  const loading = useSelector(selectLoading);
  
  // With equality check
  const user = useSelector(selectUser, shallowEqual);
};
```

### useDispatch
```javascript
import { useDispatch } from 'react-redux';

const Component = () => {
  const dispatch = useDispatch();
  
  const handleClick = () => {
    dispatch(someAction(data));
  };
  
  // With async
  const handleAsync = async () => {
    const result = await dispatch(fetchData());
    if (fetchData.fulfilled.match(result)) {
      // Success
    }
  };
};
```

### Custom Hooks
```javascript
export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const loading = useSelector(selectAuthLoading);
  
  const login = (credentials) => dispatch(loginUser(credentials));
  const logout = () => dispatch(logoutUser());
  
  return { user, loading, login, logout };
};

// Usage
const { user, login, logout } = useAuth();
```

---

## 🔧 Entity Adapter

### Create Adapter
```javascript
import { createEntityAdapter } from '@reduxjs/toolkit';

const usersAdapter = createEntityAdapter({
  selectId: (user) => user.userId,
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const initialState = usersAdapter.getInitialState({
  loading: false,
  error: null,
});
```

### Adapter Reducers
```javascript
reducers: {
  userAdded: usersAdapter.addOne,
  usersAdded: usersAdapter.addMany,
  userUpdated: usersAdapter.updateOne,
  userRemoved: usersAdapter.removeOne,
  usersReceived: usersAdapter.setAll,
}
```

### Entity Selectors
```javascript
export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectIds: selectUserIds,
} = usersAdapter.getSelectors((state) => state.users);
```

---

## 🎨 Common Patterns

### Loading State Pattern
```javascript
const initialState = {
  data: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};
```

### Pagination Pattern
```javascript
const initialState = {
  items: [],
  page: 1,
  pageSize: 10,
  total: 0,
  hasMore: true,
};

reducers: {
  loadMore: (state) => {
    state.page += 1;
  },
}
```

### Filter Pattern
```javascript
const initialState = {
  items: [],
  filters: {
    search: '',
    category: 'all',
    status: 'all',
  },
};
```

### Optimistic Update Pattern
```javascript
reducers: {
  updateItemOptimistic: (state, action) => {
    const item = state.items.find(i => i.id === action.payload.id);
    if (item) {
      Object.assign(item, action.payload);
    }
  },
  revertUpdate: (state, action) => {
    const item = state.items.find(i => i.id === action.payload.id);
    if (item) {
      Object.assign(item, action.payload.oldData);
    }
  },
}
```

---

## 🧪 Testing

### Test Reducers
```javascript
import reducer, { increment } from './counterSlice';

test('should increment', () => {
  const previousState = { value: 0 };
  expect(reducer(previousState, increment())).toEqual({ value: 1 });
});
```

### Test Async Thunks
```javascript
import { fetchData } from './slice';

test('should fetch data', async () => {
  const dispatch = jest.fn();
  const thunk = fetchData();
  
  await thunk(dispatch, () => ({}), undefined);
  
  const { calls } = dispatch.mock;
  expect(calls[0][0].type).toBe('feature/fetchData/pending');
});
```

### Test Selectors
```javascript
import { selectData } from './slice';

test('should select data', () => {
  const state = { feature: { data: 'test' } };
  expect(selectData(state)).toBe('test');
});
```

---

## 🚀 Performance Tips

### 1. Use Memoized Selectors
```javascript
import { createSelector } from '@reduxjs/toolkit';

export const selectExpensiveData = createSelector(
  [selectItems],
  (items) => {
    // Expensive computation
    return computed;
  }
);
```

### 2. Split Selectors
```javascript
// ❌ Bad - rerenders when any auth state changes
const auth = useSelector(state => state.auth);

// ✅ Good - only rerenders when user changes
const user = useSelector(selectUser);
```

### 3. Normalize State
```javascript
// ❌ Bad - nested arrays
const state = {
  posts: [
    { id: 1, author: { id: 1, name: 'User' }, comments: [...] }
  ]
};

// ✅ Good - normalized
const state = {
  posts: { 1: { id: 1, authorId: 1, commentIds: [...] } },
  users: { 1: { id: 1, name: 'User' } },
  comments: { ... }
};
```

---

## 🔑 Key Shortcuts

```javascript
// Create slice
const slice = createSlice({ name, initialState, reducers });

// Create thunk
const thunk = createAsyncThunk('name', async (arg, thunkAPI) => {});

// Create selector
const selector = (state) => state.feature.data;

// Create memoized selector
const memoized = createSelector([input], (input) => output);

// Dispatch action
dispatch(action(payload));

// Dispatch thunk
await dispatch(thunkAction(arg));

// Use selector
const data = useSelector(selector);
```

---

## 📚 Quick Reference

| Task | Tool |
|------|------|
| Configure store | `configureStore()` |
| Create slice | `createSlice()` |
| Async operations | `createAsyncThunk()` |
| Select state | `useSelector()` |
| Dispatch actions | `useDispatch()` |
| Memoize selectors | `createSelector()` |
| Manage entities | `createEntityAdapter()` |
| Create actions | Auto-generated in slice |

---

## 🎯 Best Practices Checklist

- ✅ Use `configureStore()` instead of `createStore()`
- ✅ Use `createSlice()` for reducers
- ✅ Use `createAsyncThunk()` for async logic
- ✅ Define selectors alongside slices
- ✅ Use TypeScript for type safety
- ✅ Keep state normalized when needed
- ✅ Use Immer for immutable updates (automatic)
- ✅ Enable Redux DevTools in development
- ✅ Write tests for slices and thunks
- ✅ Use custom hooks to encapsulate logic

---

**Keep this cheat sheet handy while coding! 🚀**

