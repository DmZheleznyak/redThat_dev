import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeModal } from '../../redux/features/popupPost/popupPostSlice';
import {Button, Card, CloseButton } from "@heroui/react";
import {ThumbsDown, ThumbsUp} from "@gravity-ui/icons";

import './ModalPosts.css';

const ModalPosts = () => {
    const dispatch = useDispatch()
    const { currentPost, isModalOpen } = useSelector(state => state.popupPost)

    if (!isModalOpen) return null

    console.log(currentPost.url, ' current Post = in Modal Post . jsx')
    return (
        <div className='modalContainer'>
            <div className='modalContent'>
                <div className='imageContainer'>
                    <img
                        src={currentPost.url}
                        alt='Main picture' />                
                </div>
                <div className='infoContainer'>
                    <h3 className='titleModalPost'>Title: {currentPost.subreddit}</h3>
                    <p className='textModalPost'>Info: {currentPost.title}</p>
                    <p className='commnetsModalPost'>Автор: {currentPost.author} Comments:{currentPost.num_comments} </p>
                    <p className='likesMpdalPost'>Like:{currentPost.ups}  Dislike:{currentPost.downs}  <button>share</button></p>
                </div>
            </div>
        </div>
    )
}

export default ModalPosts;