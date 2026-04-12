import React from 'react';
import { useDispatch } from 'react-redux';
import { openModal } from '../../../redux/features/popupPost/popupPostSlice';
import { useNavigate } from 'react-router';

import {motion} from "framer-motion";
import {Card } from "@heroui/react";
import {ThumbsDown, ThumbsUp} from "@gravity-ui/icons";
import {ChevronsExpandUpRight} from '@gravity-ui/icons';
import './Post.css';

const MotionCard = motion.create(Card)

const Post = ({post, array, index}) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    

    const openModalPost = () => {
        dispatch(openModal({post, array}))
        navigate(`/post/${post.id}`)
    }

    return (
        <div className='post space-y-2' key={post.id}>
            <MotionCard className="postCard w-full items-stretch md:flex-row" 
                initial={{ opacity: 0 }} animate={{opacity: 1}} transition={{delay: index * 0.1}}>
                <div className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[120px] sm:w-[120px]">
                    <img
                    alt="Avatar"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover select-none"
                    loading="lazy"
                    src={post.url}
                    />
                </div>
                <div className="flex flex-1 flex-col gap-3">
                    <Card.Header className="gap-1">
                    <Card.Title className="pr-8">{post.subreddit}</Card.Title>
                    <Card.Description>
                        {post.title}
                    </Card.Description>
                    <ChevronsExpandUpRight className="absolute top-3 right-3" onClick={openModalPost} style={{cursor: "pointer"}} />
                    </Card.Header>
                    <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-foreground">Author: {post.author}</span>
                        <span className="text-xs text-muted">comments: {post.num_comments}</span>
                    </div>
                    <div className='likedislikeContainer'>
                        <div><ThumbsUp style={{ display: "inline-block"}} /> {post.ups}</div>
                        <div><ThumbsDown style={{ display: "inline-block"}} /> {post.downs}</div>
                    </div>
                    </Card.Footer>
                </div>
            </MotionCard>
        </div>
    )
}

export default Post;

// main info what we have from reddit api
        // <li key={post.data.id}>
        //   <p>Avatar (little picture): {post.data.thumbnail}</p>  
        //   <h3>{post.data.title}</h3>
        //   <p>Автор: {post.data.author}</p>
        //   <p>Comments:{post.data.num_comments} </p>
        //   <p>Subreddit:{post.data.subreddit} </p>
        //   <img src={post.data.url} />
        //   <p>Like:{post.data.ups} </p>
        //   <p>Dislike:{post.data.downs} </p>
        // </li>