import React, { useEffect, useState } from 'react'
import Card from './Card'

const NewsApp = () => {
    const [search, setSearch] = useState("india")
    const [newsData, setnewsData] = useState(null)
    const API_KEY = "bec987e0e5eb41608eb68ff1c2709039";

    const getData = async () => {
        const response = await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`)
        const jsonData = await response.json()
        console.log(jsonData.articles)
        setnewsData(jsonData.articles)
    }

    //runs after every render
    useEffect(() => {
        getData()
    },[])

    const handleInput = (e) => {
        console.log(e.target.value)
        setSearch(e.target.value)
    }

    const userInput = (event) => {
        setSearch(event.target.value)
    }

  return (
    <div>
        <nav>
            <div>
                <h1>Trendy News</h1>
            </div>
            <ul>
                <a onClick={()=> {setSearch("all"); getData()}}>All News</a>
                <a onClick={()=> {setSearch("trending"); getData()}}>Trending</a>
            </ul>
            <div className='searchBar'>
                <input type="text" placeholder='Search News' value={search} onChange={handleInput}/>
                <button onClick={getData}>Search</button>
            </div>
        </nav>
        <div>
            <p className='head'>Stay Update with TrendyNews</p>
        </div>
        <div className="categoryBtn">
            <button onClick={userInput} value="sports">Sports</button>
            <button onClick={userInput} value="politics">Politics</button>
            <button onClick={userInput} value="entertainment">Entertainment</button>
            <button onClick={userInput} value="health">Health</button>
            <button onClick={userInput} value="fitness">Fitness</button>
        </div>
        <div>
            {newsData ?  <Card data = {newsData}/> : null}
        </div>
    </div>
  )
}

export default NewsApp