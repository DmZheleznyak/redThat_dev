import { createSlice } from "@reduxjs/toolkit";

const popupPostSlice = createSlice({
    name: 'popupPost',
    initialState: {
        currentPost: null,
        isModalOpen: false,
        currentArrivePosts: null
    },
    reducers: {
        openModal: (state, action) => {
            // action.payload = {post: ... , array: ...}
            state.currentPost = action.payload.post
            state.isModalOpen = true
        },
        closeModal: state => {
            state.currentPost = null
            state.isModalOpen = false
        }
    }
})

export const { openModal, closeModal } = popupPostSlice.actions
export default popupPostSlice.reducer