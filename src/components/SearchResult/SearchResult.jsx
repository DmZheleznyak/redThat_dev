import React, {useEffect, useState} from 'react';
import { useSelector } from 'react-redux';
import Post from '../Posts/Post/Post';
import './SearchResult.css';

const SearchResult = () => {
    const {searchResult} = useSelector(state => state.search)
    console.log(searchResult)

    if (!searchResult) return <div className='containerOfSearchResult'>Loading...please wait</div>
    if (searchResult.length === 0) return <div className='containerOfSearchResult' >Nothing for this search, nothing</div>
    

    return (
        <ul className='containerOfSearchResult'>
            {searchResult.map((post) => (
                <Post post={post} key={post.id} /> 
            ))}
        </ul>
    )
}

export default SearchResult;