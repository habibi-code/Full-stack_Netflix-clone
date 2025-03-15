import React from 'react'
import './Home.css'
import Header from '../../Components/Header/Header'
import hero_banner from '../../assets/hero_banner.jpg'
import hero_titel from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../Components/TitleCards/TitleCards'
import Footer from '../../Components/Footer/Footer'
import SlideImg from '../../Components/carousel/SlideImg'



const Home = () => {
  return (
    <div className='home'>
      <Header />
      <div className="hero">
        {/* <img src={hero_banner} alt="" className='banner-img'/> */}
        <SlideImg />
        <div className="hero-caption">
          <img src={hero_titel} alt="" className='caption-img'/>
          <p>Discovering his ties to a secret ancient order, a young man living in modern 
            <br />Istanbul embarks on a quest to save the city from an immortal enemy.</p>
            <div className="hero-btns">
              <button className='btn'><img src={play_icon} alt="" />Play</button>
              <button className='btn dark-btn'><img src={info_icon}alt="" />More info</button>
            </div>
            <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movie"} category={"top_rated"}/>
        <TitleCards title={"Only on Netflix"} category={"popular"}/>
        <TitleCards title={"Upcoming"} category={"upcoming"}/>
        <TitleCards title={"Top pics for You"} category={"now_playing"}/>
      </div>
      <Footer />
    </div>
  )
}

export default Home;
