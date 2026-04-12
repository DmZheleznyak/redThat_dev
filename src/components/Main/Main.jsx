import React from 'react';
import ListOfSubscriptions from '../Subscriptions/Subscriptions';
import Posts from '../Posts/Posts';
import './Main.css';

const Main = () => {
    return (
        <main className='main'>
            <ListOfSubscriptions />
            <Posts />
        </main>
    )
}

export default Main;