import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPopularPosts } from '../../redux/features/posts/popularPostsSlice';
import Post from './Post/Post';

import './Posts.css';

export const Posts = () => {
  const dispatch = useDispatch();
  const { popularPosts, status, error } = useSelector((state) => state.popularPosts);
  useEffect(() => {
    if (status === 'idle') {
        dispatch(fetchPopularPosts());
    }
  }, [status, dispatch]);

  if (status === 'loading') return <div>Loading...</div>;
  if (status === 'failed') return <div>Error: {error}</div>;

  return (
    <ul className='containerOfPosts'>
      {popularPosts.map((post, i, array) => (
            <Post post={post.data} key={post.data.id} array={array} index={i}/> 
      ))}
    </ul>
  );
};

export default Posts;