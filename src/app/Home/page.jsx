import React from 'react'
import Header from '../Header/Header'
import HomeHero from './HomeHero'
import HomeDivider from './HomeDivider'
import HomeWhyChooseUs from './HomeWhyChooseUs'
import HomeMarkets from './HomeMarkets'
import HomeAccounts from './HomeAccounts'
import HomeOurPlatform from './HomeOurPlatform'
import HomeTradeSmarter from './HomeTradeSmarter'
import Footer from '../Footer/Footer'

const page = () => {
  return (
    <div className='bg-white-100'>
        <Header/>
        <HomeHero/>
        <HomeDivider/>
        <HomeWhyChooseUs/>
        <HomeMarkets/>
        <HomeAccounts/>
        <HomeOurPlatform/>
        <HomeTradeSmarter/>
        <Footer/>
    </div>
  )
}

export default page