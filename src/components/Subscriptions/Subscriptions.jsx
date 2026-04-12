import React, {useEffect} from 'react';
import {Avatar, Label, ListBox} from "@heroui/react";
import './Subscriptions.css';
//  
const exampleList = [
    'sport', 'humor', 'zoo Liker', 'Love', 'health', 'travel', 'techno', 'windly', 'cars', 'books', 'music',
]

// horizont scroll for subscriptions
const ListOfSubscriptions = () => {
    useEffect(() => {
    const container = document.querySelector('.listOfSubscriptions');

    container.addEventListener('wheel', (e) => {
        if (e.deltaY !== 0) {
            e.preventDefault(); // Предотвратить вертикальный скролл
            container.scrollLeft += e.deltaY; // Горизонтальный скролл
        }
        });
    }) 

    return (
        <ul className='listOfSubscriptions'>
            { exampleList.map((item, i) => (
                <ListBox aria-label="Users" className="w-[220px] itemOfListSubscriptions" selectionMode="single" key={i}>
                    <ListBox.Item id="i" textValue="item">
                        <Avatar size="sm">
                        <Avatar.Image
                            alt="item"
                            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
                        />
                        <Avatar.Fallback>B</Avatar.Fallback>
                        </Avatar>
                        <div className="flex flex-col">
                        <Label>{item}</Label>
                        </div>
                    </ListBox.Item>
                </ListBox>
            )) }
        </ul>
    )
}

export default ListOfSubscriptions;