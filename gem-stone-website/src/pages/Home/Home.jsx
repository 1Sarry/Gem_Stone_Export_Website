import React from 'react'
import HomeBanner from './HomeBanner'
import HomeService from './HomeService'
import HomeAbout from './HomeAbout'

const Home = () => {
  return (
    <div>
        <HomeBanner/>
        <HomeService/>
        <HomeAbout/>
    </div>
  )
}

export default Home