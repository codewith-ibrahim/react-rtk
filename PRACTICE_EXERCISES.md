# Redux Toolkit Practice Exercises

Complete these exercises to master Redux Toolkit! 🚀

## 📝 Beginner Exercises

### Exercise 1: Create a Counter Slice
**Goal:** Build a simple counter with increment, decrement, and reset.

**Tasks:**
1. Create `counterSlice.js` in `src/Redux/slice/`
2. Add initial state with `value: 0`
3. Create reducers:
   - `increment` - increase by 1
   - `decrement` - decrease by 1
   - `incrementByAmount` - increase by specific amount
   - `reset` - set to 0
4. Create a `Counter.jsx` component
5. Display counter and buttons
6. Connect to Redux using hooks

**Solution Check:**
- ✅ Counter displays correctly
- ✅ All buttons work
- ✅ State persists across page navigation

---

### Exercise 2: Todo List Slice
**Goal:** Create a todo list with add, delete, and toggle complete.

**Tasks:**
1. Create `todoSlice.js`
2. Initial state: `{ todos: [] }`
3. Create reducers:
   - `addTodo` - add new todo
   - `removeTodo` - delete todo by id
   - `toggleTodo` - toggle complete status
   - `clearCompleted` - remove all completed todos
4. Create `TodoList.jsx` component
5. Add form to create todos
6. Display list with delete and toggle buttons

**Bonus:**
- Add filter (All, Active, Completed)
- Add edit functionality
- Persist to localStorage

---

### Exercise 3: Theme Toggle
**Goal:** Implement dark/light mode toggle.

**Tasks:**
1. Create `themeSlice.js`
2. Initial state: `{ mode: 'light' }`
3. Create reducers:
   - `toggleTheme` - switch between light/dark
   - `setTheme` - set specific theme
4. Create a toggle button in navbar
5. Apply theme styles to app
6. Persist theme preference

---

## 🎯 Intermediate Exercises

### Exercise 4: Shopping Cart
**Goal:** Build a shopping cart with products.

**Tasks:**
1. Create `cartSlice.js`
2. Initial state:
   ```javascript
   {
     items: [],
     total: 0
   }
   ```
3. Create reducers:
   - `addToCart` - add product
   - `removeFromCart` - remove product
   - `updateQuantity` - change quantity
   - `clearCart` - empty cart
   - `calculateTotal` - update total price
4. Create `Cart.jsx` component
5. Display cart items and total
6. Add quantity controls

**Bonus:**
- Add discount codes
- Calculate tax
- Show cart badge with item count

---

### Exercise 5: Product Catalog with API
**Goal:** Fetch and display products from API.

**Tasks:**
1. Create `productSlice.js`
2. Create async thunk `fetchProducts`
3. Use API: `https://fakestoreapi.com/products`
4. Handle loading, success, and error states
5. Create `ProductList.jsx` component
6. Display products in grid
7. Show loading spinner
8. Handle errors gracefully

**Bonus:**
- Add product search
- Add category filter
- Add pagination
- Implement product details page

---

### Exercise 6: User Profile Management
**Goal:** CRUD operations for user profile.

**Tasks:**
1. Create `profileSlice.js`
2. Create async thunks:
   - `fetchProfile`
   - `updateProfile`
   - `uploadAvatar`
3. Handle all async states
4. Create `Profile.jsx` component
5. Add form to edit profile
6. Show success/error messages
7. Implement optimistic updates

---

## 🔥 Advanced Exercises

### Exercise 7: Real-time Chat
**Goal:** Build a chat application with multiple slices.

**Tasks:**
1. Create multiple slices:
   - `chatSlice.js` - messages
   - `userSlice.js` - users list
   - `notificationSlice.js` - notifications
2. Implement async thunks for:
   - Fetching messages
   - Sending messages
   - Fetching online users
3. Create chat UI with:
   - Message list
   - Send message form
   - Online users sidebar
   - Typing indicators
4. Handle real-time updates (simulate with intervals)

**Bonus:**
- Add message reactions
- Implement message search
- Add file uploads
- Create message threading

---

### Exercise 8: Dashboard with Analytics
**Goal:** Create analytics dashboard with multiple data sources.

**Tasks:**
1. Create slices:
   - `analyticsSlice.js` - stats and metrics
   - `reportsSlice.js` - generated reports
2. Fetch data from multiple endpoints
3. Implement data transformation
4. Create visualization components
5. Add date range filters
6. Implement data export

**Bonus:**
- Add chart visualizations
- Implement caching strategy
- Add real-time updates
- Create custom selectors with Reselect

---

### Exercise 9: E-commerce Application
**Goal:** Build complete e-commerce with multiple features.

**Required Slices:**
1. `productsSlice` - product catalog
2. `cartSlice` - shopping cart
3. `orderSlice` - order management
4. `authSlice` - authentication
5. `userSlice` - user profile
6. `wishlistSlice` - saved items

**Features to Implement:**
- Product browsing with filters
- Add to cart functionality
- Checkout flow
- Order history
- User authentication
- Wishlist management
- Product reviews
- Search functionality

**Advanced Features:**
- Payment integration (mock)
- Address management
- Order tracking
- Inventory management
- Recommendation engine (basic)

---

### Exercise 10: Social Media Feed
**Goal:** Create a social media feed with posts, comments, and likes.

**Slices:**
1. `postsSlice` - posts management
2. `commentsSlice` - comments
3. `likesSlice` - likes/reactions
4. `followersSlice` - followers

**Features:**
- Infinite scroll for posts
- Create/Edit/Delete posts
- Add comments
- Like/Unlike posts
- Follow/Unfollow users
- Real-time updates
- Optimistic UI updates
- Image uploads (mock)

---

## 🛠️ Technical Challenges

### Challenge 1: Implement Middleware
Create custom middleware for:
- Logging all actions
- API call monitoring
- Error tracking
- Analytics events

### Challenge 2: Normalize State
Refactor a slice to use normalized state:
```javascript
{
  entities: {
    posts: { 1: {...}, 2: {...} },
    users: { 1: {...}, 2: {...} }
  },
  ids: [1, 2]
}
```

### Challenge 3: Create EntityAdapter
Use `createEntityAdapter` for:
- Automatic CRUD reducers
- Normalized state management
- Efficient updates

### Challenge 4: Implement Undo/Redo
Add undo/redo functionality to any slice using:
- Action history tracking
- State snapshots
- Time travel debugging

### Challenge 5: Optimistic Updates with Rollback
Implement optimistic updates that:
- Update UI immediately
- Make API call in background
- Rollback on error
- Show retry option

---

## 📊 Progress Tracker

Track your progress as you complete exercises:

**Beginner:**
- [ ] Counter Slice
- [ ] Todo List
- [ ] Theme Toggle

**Intermediate:**
- [ ] Shopping Cart
- [ ] Product Catalog
- [ ] User Profile

**Advanced:**
- [ ] Real-time Chat
- [ ] Analytics Dashboard
- [ ] E-commerce App
- [ ] Social Media Feed

**Challenges:**
- [ ] Custom Middleware
- [ ] Normalized State
- [ ] Entity Adapter
- [ ] Undo/Redo
- [ ] Optimistic Updates

---

## 💡 Learning Tips

1. **Start Small:** Begin with simple exercises
2. **Build Gradually:** Add complexity step by step
3. **Experiment:** Try different approaches
4. **Debug:** Use Redux DevTools extensively
5. **Refactor:** Improve code as you learn
6. **Test:** Write tests for your slices
7. **Review:** Check solution patterns in docs

---

## 🎓 Next Steps

After completing these exercises:

1. **Performance Optimization:**
   - Learn Reselect for memoization
   - Implement code splitting
   - Optimize re-renders

2. **Testing:**
   - Write unit tests for slices
   - Test async thunks
   - Integration testing

3. **Advanced Patterns:**
   - RTK Query for data fetching
   - Normalized state with EntityAdapter
   - Middleware creation

4. **Real Project:**
   - Build your own application
   - Apply all learned patterns
   - Deploy to production

---

**Remember:** The best way to learn is by building! 🚀

Start with Exercise 1 and work your way up. Don't rush - master each concept before moving forward.

Good luck! 💪

