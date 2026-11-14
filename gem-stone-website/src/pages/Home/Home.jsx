import React from 'react'
import HomeBanner from './HomeBanner'
import HomeService from './HomeService'
import HomeAbout from './HomeAbout'
import HomeProduct from './HomeProduct'
import HomeContact from './HomeContact'
import HomeBadges from './HomeBadges'

const Home = () => {
  return (
    <div>
        <HomeBanner/>
         <HomeBadges/>
        <HomeService/>
        <HomeAbout/>
       
        <HomeProduct/>
        <HomeContact/>

    </div>
  )
}

export default Home