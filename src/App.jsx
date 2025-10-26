import { useState } from 'react'
import './App.css'
import video2 from "./assets/video.mp4";
import product from "./assets/product.png"
import group from "./assets/group.png"
import analysis from "./assets/analysis.png"
import Img from "./assets/aboutImg.png"
import twitter from "./assets/twitter.png"
import fb from "./assets/facebook.png"
import insta from "./assets/instagram.png"
import yb from "./assets/youtube.png"

function App() {
  return (
    <>
      {/* Navbar */}
      <div id='navbar'>
        <img src="https://sandbox.elemisthemes.com/assets/img/logo-dark@2x.png" alt="" />
        <ul id='ul'>
          <li>Demos</li>
          <li>Pages</li>
          <li>Projects</li>
          <li>Blog</li>
          <li>Blocks</li>
          <li>Documentation</li>
        </ul>
        <select  id="select">
          <option>EN</option>
          <option>DE</option>
          <option>ES</option> 
        </select>
      </div>


       {/* Main Section */}
      <div id='mainSection'>
        <h3>We are a digital agency specializing in web design,</h3>
        <h3>mobile development and seo optimization.</h3> 
      </div>


       {/* Secondary Section */}
      <div id='secondarySection'>
        <h3>What We Do?</h3>
        <h2>The service we offer is specifically<br/> designed to meet your needs.</h2>
        <div id='webSection'>
         <img src="https://sandbox.elemisthemes.com/assets/img/illustrations/ui4@2x.png" alt=""  className='img1'/>
         <div id='webSectionContent'>
          <h3>Web Design</h3>
          <p>Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Praesent commodo cursus magna risus varius.</p>
          <ul>
            <li>Aenean quam ornare curabitur blandit.</li>
            <li>Nullam quis risus eget urna mollis ornare leo.</li>
            <li>Etiam porta euismod mollis natoque ornare.</li>
          </ul>
          <button  className='moreDetails'>More Details</button>
         </div>
        </div>


        <div id='webSection'>
         <div id='webSectionContent'>
          <h3>Mobile Development</h3>
          <p>Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Praesent commodo cursus magna risus varius.</p>
          <ul>
            <li>Aenean quam ornare curabitur blandit.</li>
            <li>Nullam quis risus eget urna mollis ornare leo.</li>
            <li>Etiam porta euismod mollis natoque ornare.</li>
          </ul>
          <button  className='moreDetails'>More Details</button>
         </div>
          <img src="https://sandbox.elemisthemes.com/assets/img/illustrations/ui1@2x.png" alt="" className='img2' />
        </div>


        <div id='webSection'>
          <img src="https://sandbox.elemisthemes.com/assets/img/illustrations/ui5@2x.png" alt="" className='img3' />
         <div id='webSectionContent'>
          <h3>SEO Optimization</h3>
          <p>Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Praesent commodo cursus magna risus varius.</p>
          <ul>
            <li>Aenean quam ornare curabitur blandit.</li>
            <li>Nullam quis risus eget urna mollis ornare leo.</li>
            <li>Etiam porta euismod mollis natoque ornare.</li>
          </ul>
          <button className='moreDetails'>More Details</button>
         </div>
        </div>

      </div>

      {/* thirdSect */}

      <div id='thirdSection'> 
       <video src={video2} id='video'controls/>

       <div>
        <div id='Pro'>
        <p>Our Working Process</p>
        <h2>Find out everything you need to know about <br />creating a business process model</h2>
        </div>
        
        <div id='process'>
        <div className='proDiv'>
          <img src={group} alt="" />
          <h3>1. Collect Ideas</h3>
          <p>Etiam porta malesuada magna mollis <br />  euismod consectetur leo elit.</p>
        </div>
        <div className='proDiv'>
          <img src={analysis} alt="" />
          <h3>2. Data Analysis</h3>
          <p>Etiam porta malesuada magna mollis <br />  euismod consectetur leo elit.</p>
        </div>
        <div className='proDiv'>
          <img src={product} alt="" />
          <h3>3. Finalize Product</h3>
          <p>Etiam porta malesuada magna mollis <br />  euismod consectetur leo elit.</p>
        </div>
        </div>

       </div>
      </div> 


      {/* fourthSection */}
      <div id='fourthSection'>
         <div id='ProjectHead'>
          <p>Our Projects</p>
          <h3>Check out some of our awesome projects <br /> with creative ideas and great design.</h3>
         </div>

          <div id='ProjectHead2'>
         <div id='productImgs'>
            <img src="https://sandbox.elemisthemes.com/assets/img/photos/pd7@2x.jpg" alt="" className='proImg' />
            <h3>Cras Fermentum Sem</h3>
             <p>Stationary</p>
         </div>
         <div id='productImgs'>
            <img src="https://sandbox.elemisthemes.com/assets/img/photos/pd8@2x.jpg" alt="" className='proImg'/>
            <h3>Mollis Ipsum Mattis</h3>
             <p>Magazine, Book</p>
         </div>
         <div id='productImgs'>
            <img src="https://sandbox.elemisthemes.com/assets/img/photos/pd9@2x.jpg" alt="" className='proImg'/>
            <h3>Ipsum Ultricies Cursus</h3>
             <p>Packaging</p>
         </div>
         <div id='productImgs'>
            <img src="https://sandbox.elemisthemes.com/assets/img/photos/pd10-full.jpg" alt="" className='proImg'/>
            <h3>Inceptos Euismod Egestas</h3>
             <p>Stationary, Branding</p>
         </div>
         <div id='productImgs'>
            <img src="https://sandbox.elemisthemes.com/assets/img/photos/pd11@2x.jpg" alt="" className='proImg'/>
            <h3>Ipsum Mollis Vulputate</h3>
             <p>Packaging</p>
         </div>
         <div id='productImgs'>
            <img src="https://sandbox.elemisthemes.com/assets/img/photos/pd12@2x.jpg" alt="" className='proImg'/>
            <h3>Porta Ornare Cras</h3>
             <p>Branding</p>
         </div>
          </div>
          <button  className='moreDetails'>Start a Project</button>
      </div>


      {/* fivethSection */}


    <div id='fivethSection'>
      <div id='clients'>
         <p>Our Clients</p>
         <h3>Trusted by over 300+ clients</h3>
         <p>We bring solutions to make life easier for our customers.</p>
      </div>
      <div id='clientsImgs'> 
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z1.png" alt="" className='clientImg' />
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z2.png" alt="" className='clientImg' />
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z3.png" alt="" className='clientImg'/>
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z4.png" alt="" className='clientImg'/>
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z5.png" alt="" className='clientImg'/>
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z6.png" alt="" className='clientImg'/>
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z7.png" alt="" className='clientImg'/>
        <img src="https://sandbox.elemisthemes.com/assets/img/brands/z8.png" alt="" className='clientImg'/>
      </div>
    </div>


    {/* sixthSection */}


    <div id='sixthSection'>
      <div id='sixthSection1'>
        <img src="https://sandbox.elemisthemes.com/assets/img/photos/about12@2x.jpg" alt=""  className='sixSecImg1'/>
        <div id='controls'>
          <p>What Makes Us Different?</p>
          <h3>We make spending stress free <br />so you have the perfect control.</h3>

          <div id='controlerParts'>
          <div>
            <p>Creativity</p>
            <p>Curabitur blandit lacus porttitor ridiculus mus.</p>
          </div>
          <div>
            <p>Innovative Thinking</p>
            <p>Curabitur blandit lacus porttitor ridiculus mus.</p>
          </div>
          <div>
            <p>Rapid Solutions</p>
            <p>Curabitur blandit lacus porttitor ridiculus mus.</p>
          </div>
          <div>
            <p>Top-Notch Support</p>
            <p>Curabitur blandit lacus porttitor ridiculus mus.</p>
          </div>
          </div>
      </div>
       </div>
          <div id='sixthSection2'>
            <p>Join Our Community</p>
          <h3>We are trusted by over 5000+ clients. <br />Join them now and grow your business.</h3>

          <div id='counts'>
          <div>
            <p>1000+</p>
            <p>Completed Projects</p>
          </div>
          
          <div>
            <p>50K+</p>
            <p>Happy Customers</p>
          </div>
          <div>
            <p>4x</p>
            <p>Revenue Growth</p>
          </div>
          </div>
          </div>
          <img src={Img} alt="" id='aboutImg' />
          
    </div>

      {/* Footer */}

      
      <div id='footer'>
      <div className='footDiv'>
      <img src="https://sandbox.elemisthemes.com/assets/img/logo-dark@2x.png" alt=""  className='footerImg'/>
      <p>© 2025 Sandbox.</p>
      <p>All rights reserved.</p>
       <div id='links'>
        <a href=""> <img src={twitter} alt=""  className='link'/></a>
        <a href=""> <img src={fb} alt=""  className='link'/></a>
        <a href=""> <img src={insta} alt=""  className='link'/></a>
        <a href=""> <img src={yb} alt=""  className='link'/></a>
       </div>

      </div>

      <div className='footerDiv'>
       <p>Get in Touch</p>
       <div>
       <p>Moonshine St. 14/05</p>
       <p>Light City, London,</p>
       <p>United Kingdom</p>
       </div>
       <div>
       <p>info@email.com</p>
       <p>00 (123) 456 78 90</p>
       </div>
      </div>

      <div className='footerDiv'>
        <p>Learn More</p>
        <a href=""><p>About Us</p></a>
        <a href=""><p>Our Story</p></a>
        <a href=""><p>Projects</p></a>
        <a href=""><p>Terms of Use</p></a>
        <a href=""><p>Privacy Policy</p></a>
      </div>

      <div className='footerDiv'>
        <p>Our Newsletter</p>
        <p>Subscribe to our newsletter to get our news & deals delivered to you.</p>
        <div className='emailBtn'>
        <input type="email" placeholder="Email Address"  className='email-input'/>
        <button id='btn'>Join</button>
        </div>
      </div>
    </div> 
    </>
  )
}

export default App
