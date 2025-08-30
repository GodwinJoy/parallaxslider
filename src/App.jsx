import React from 'react';
import './App.css';
import { Parallax, ParallaxLayer } from '@react-spring/parallax';
import { Fade } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';

function App() {
  return (
    <div className="App">
      {/* Parallax Section */}
      <section className="parallax-section">
        <Parallax pages={2} style={{ top: '0', left: '0' }}>
          <ParallaxLayer offset={0} speed={0.5}>
            <div className="animelayer" id="img1"></div>
          </ParallaxLayer>
          <ParallaxLayer offset={0} speed={0.25}>
            <div className="animelayer" id="img2"></div>
          </ParallaxLayer>
          <ParallaxLayer offset={0} speed={0.1}>
            <div className="animelayer" id="img3"></div>
          </ParallaxLayer>
          <ParallaxLayer offset={1} speed={0.4}>
            <h1 className="parallax-text">Welcome to the Parallax Effect </h1>
          </ParallaxLayer>
        </Parallax>
      </section>

      {/* Image Slider Section */}
      <section className="slider-section">
        <h1 className='text-center m-3'>Image slider</h1>
        <Fade>
          <div className="each-slide">
            <img src="https://images.unsplash.com/photo-1493962621260-74cc5a3baf89?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0" alt="slide1" />
          </div>
          <div className="each-slide">
            <img src="https://www.saavan.in/wp-content/uploads/3d-nature-wallpaper-hd-1080p-free-download.jpg" alt="slide2" />
          </div>
          <div className="each-slide">
            <img src="https://wallpapercave.com/wp/9hl0Mzg.jpg" alt="slide3" />
          </div>
        </Fade>
      </section>
    </div>
  );
}

export default App;
