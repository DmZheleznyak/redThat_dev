import { configureStore } from '@reduxjs/toolkit';
import popularPostsReducer from './features/posts/popularPostsSlice';
import searchSlice from './features/search/searchSlice';
import popupPostSlice from './features/popupPost/popupPostSlice';

export const store = configureStore({
    reducer: {
        popularPosts: popularPostsReducer,
        search: searchSlice,
        popupPost: popupPostSlice
    }
})