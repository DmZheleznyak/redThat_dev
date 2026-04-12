import React, {useState, useEffect} from 'react';
import logoPicture from '../../assets/logos/sombrero.png'
import './Header.css';
import { SearchField, Label, Button } from '@heroui/react';
import {Globe} from "@gravity-ui/icons";

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { fetchSearch, setQuery, clearResult } from '../../redux/features/search/searchSlice';

const Header = () => {
    const [inputField, setInputField] = useState('')
    const dispatch = useDispatch();
    const {searchResult, query, status, error} = useSelector(state => state.search);
    const navigate = useNavigate()

    const handleClear = () => {
        setInputField('')
        dispatch(clearResult())
    }

    const handleButtonSearch = () => {
        if (!inputField.trim()) return;
        dispatch(setQuery(inputField))
        dispatch(fetchSearch(inputField))
        console.log(searchResult, `searchResult`)
        // clear input after 
        // handleClear()
        // go to page search result
        navigate("/search_result")
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleButtonSearch()
    }

    const toHomePage = () => {
        navigate("/")
    }

    return (
        <header className='header'>
            <div className='logoContainer' onClick={toHomePage} style={{ cursor: "pointer"}}>
                <img className='logoImg' alt='main image of Logo' src={logoPicture}/>
                <span className='mainName'>redThat</span>
            </div>
            <div className='searchContainer'>
                <SearchField name="search">
                    <SearchField.Group>
                        <SearchField.SearchIcon />
                        <SearchField.Input 
                            className="w-[280px]" 
                            placeholder="Search..." 
                            onChange={(e) => setInputField(e.target.value)}
                            value={inputField}/>
                        <SearchField.ClearButton onClick={handleClear} />
                    </SearchField.Group>
                </SearchField>
                <Button className='buttonSearch' onClick={handleButtonSearch}>
                    <Globe />
                    Search
                </Button>
            </div>
        </header>
    )
}

export default Header;