import './App.css'
import logo from './assets/logo.svg'
import image1 from './assets/image9.png'
import image2 from './assets/image3.png'
import image3 from './assets/image2.png'
import image4 from './assets/image10.png'
import image5 from './assets/image.png'
import image6 from './assets/image4.png'
import image7 from './assets/image6.png'
import image8 from './assets/image7.png'
import image9 from './assets/image8.png'
import load from './assets/Convert.svg'
import bracket from './assets/braces.png'
import arrow_left from './assets/left.svg'
import arrow_right from './assets/hover.svg'
import profile from './assets/profile.svg'
import certificate from './assets/certificate.png'
import logo1 from './assets/logo1.svg'
import logo2 from './assets/logo2.svg'
import logo3 from './assets/logo3.svg'
import students from './assets/illustration.png'
import logo_footer from './assets/logo-footer.svg'
import facebook from './assets/Facebook.svg'
import twitter from './assets/Twitter.svg'
import youtube from './assets/Youtube.svg'
import telegram from './assets/Telegram.svg'
import instagram from './assets/Instagram.svg'
import Linkedin from './assets/Linked-In.svg'
import Phone from './assets/Phone.svg'
import Mail from './assets/Mail.svg'
import Heart from './assets/Heart.svg'

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <img src={logo} alt="logo" />
            <li><a href="#">About</a></li>
            <li><a href="#" className='active'>Courses</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contacts</a></li>
          </ul>
          <div className="btns">
            <button>Get consultation</button>

            <p><span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
</svg></span> Log in / Register</p>
          </div>
        </nav>
      </header>

      
      <div className="main">
        <p className='headline'>Enjoy your studying!</p>
        <h1 className='title'>Our online courses</h1>
        <div className="header">
          <div className="nav">
            <ul>
              <div className="active1">
              <li className='active1'><a href="#" className='active1'>All <sup>17</sup></a></li>
              </div>
              <li><a href="#">Marketing <sup>4</sup></a></li>
              <li><a href="#">Management <sup>3</sup></a></li>
              <li><a href="#">HR & Recruting <sup>5</sup></a></li>
              <li><a href="#">Design <sup>2</sup></a></li>
              <li><a href="#">Development <sup>3</sup></a></li>
            </ul>

            <form>
              <input type="text" placeholder='Search course...' className='input' />
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
              </svg>
            </form>
          </div>
        </div>
      </div>




      <div className="container">
        <div className="card">
        <div className="card-image">
            <img src={image1} alt="" />
          </div>
        <div className="card-body">
            <p className='mark'>Marketing</p>
            <p className="title1">The Ultimate Google Ads Training <br /> Course</p>
            <p className="desc"><span> $100 </span> | by Jerome Bell</p>
        </div>
        </div>


        <div className="card">
        <div className="card-image">
            <img src={image2} alt="" />
          </div>
        <div className="card-body">
            <p className='mark1'>Management</p>
            <p className="title1">Prduct Management Fundamentals</p>
            <p className="desc"><span> $480 </span> | by Marvin McKinney</p>
        </div>
        </div>


        <div className="card">
        <div className="card-image">
            <img src={image3} alt="" />
          </div>
        <div className="card-body">
            <p className='mark2'>HR & Recruting</p>
            <p className="title1">HR  Management and Analytics</p>
            <p className="desc"><span> $200 </span> | by Leslie Alexander Li</p>
        </div>
        </div>


        <div className="card">
        <div className="card-image">
            <img src={image4} alt="" />
          </div>
        <div className="card-body">
            <p className='mark3'>Marketing</p>
            <p className="title1">The Ultimate Google Ads Training <br /> Course</p>
            <p className="desc"><span> $530 </span> | by Jerome Bell</p>
        </div>
        </div>



        <div className="card">
        <div className="card-image">
            <img src={image5} alt="" />
          </div>
        <div className="card-body">
            <p className='mark4'>Design</p>
            <p className="title1">Graphic Design Basic</p>
            <p className="desc"><span> $500 </span> | by Guy Hawkins</p>
        </div>
        </div>


        <div className="card">
        <div className="card-image">
            <img src={image6} alt="" />
          </div>
        <div className="card-body">
            <p className='mark5'>Management</p>
            <p className="title1">Business Development Management</p>
            <p className="desc"><span> $400 </span> | by Dianne Russell</p>
        </div>
        </div>


        <div className="card">
        <div className="card-image">
            <img src={image7} alt="" />
          </div>
        <div className="card-body">
            <p className='mark6'>Development</p>
            <p className="title1">Highload Software Architecture</p>
            <p className="desc"><span> $600 </span> | by Brooklyn Simmons</p>
        </div>
        </div>


        <div className="card">
        <div className="card-image">
            <img src={image8} alt="" />
          </div>
        <div className="card-body">
            <p className='mark7'>HR & Recruting</p>
            <p className="title1">Human Resources – Selection and <br /> Recruitment</p>
            <p className="desc"><span> $150 </span> | by Kathryn Murphy</p>
        </div>
        </div>



        <div className="card">
        <div className="card-image">
            <img src={image9} alt="" />
          </div>
        <div className="card-body">
            <p className='mark8'>Design</p>
            <p className="title1">User Experience. Human-centered <br /> Design</p>
            <p className="desc"><span> $240 </span> | by Cody Fisher</p>
        </div>
        </div>
      </div>

      <div className='loading'>
        <img src={load} alt="loading" />
        <p>Load more</p>
      </div>


      <div className="content">
        <p className="headline1">TESTIMONIALS</p>
        <h1 className="title2">What our students say</h1>

      <div className="all">

        <img src={arrow_left} alt="arrow-left" />

        <div className="test-cont">
          <div className="bracket">
            <img src={bracket} alt="brackets" width={28} height={20} />
            <p className="description">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam <br /> viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus <br /> ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. <br /> Pulvinar neque pharetra arcu diam maecenas diam integer in.</p>
          </div>
          <div className="profile">
            <img src={profile} alt="profile" />
            <div>
              <h1 className='name'>Eleanor Pena</h1>
              <p className='name1'>Position, Course</p>
            </div>
          </div>
        </div>

        <img src={arrow_right} alt="arrow-right" />
      </div>

      <div className="lines">
        <div className="line-active"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>
      </div>


      <div className="content1">
        <div className="item1">
          <p className="headline">Createx Certificate</p>
          <h1 className="title">Your expertise will <br /> be confirmed</h1>

          <p className="desc">We are accredited by international professional <br /> organizations and institutes:</p>

          <div className="icons">
            <img src={logo1} alt="logo" />
            <img src={logo2} alt="logo" />
            <img src={logo3} alt="logo" />
          </div>
        </div>

        <div className="item2">
          <img src={certificate} alt="certificate" />
        </div>
      </div>


      <div className="pink-cont">
        <div className="cont">
          <div className="item1">
            <img src={students} alt="std" />
          </div>

          <div className="item2">
            <p className="headline">Don’t miss anything</p>
            <h1 className="title">Subscribe to the Createx School <br /> announcements</h1>
            <form>
              <input type="email" placeholder='Your working email'/>
              <button>Subscribe</button>
            </form>
          </div>

          <div className="item3">
            <img src={students} alt="std" />
          </div>
        </div>
      </div>


      <footer>
          <div className="footer-top">
            <div className="footer-cont">
              <div className="block1">
                <img src={logo_footer} alt="logo" />
                <p className="desc">Createx Online School is a leader in online studying. <br /> We have lots of courses and programs from the main <br /> market experts. We provide relevant approaches <br /> to online learning, internships and employment in the <br /> largest companies in the country. </p>

                <div className="icons">
                  <a href="#"><img src={facebook} alt="facebook" /></a>
                  <a href="#"><img src={twitter} alt="twitter" /></a>
                  <a href="#"><img src={youtube} alt="youtube" /></a>
                  <a href="#"><img src={telegram} alt="telegram" /></a>
                  <a href="#"><img src={instagram} alt="instagram" /></a>
                  <a href="#"><img src={Linkedin} alt="linkedin" /></a>
                </div>
              </div>

              <div className="block2">
                <h1>SITE MAP</h1>
                <a href="#">About Us</a><br /><br />
                <a href="#">Courses</a><br /><br />
                <a href="#">Events</a><br /><br />
                <a href="#">Blog</a><br /><br />
                <a href="#">Contacts</a><br /><br />
              </div>

              <div className="block3">
                <h1>COURSES</h1>
                <a href="#">Marketing</a><br /><br />
                <a href="#">Management</a><br /><br />
                <a href="#">HR & Recruting</a><br /><br />
                <a href="#">Design</a><br /><br />
                <a href="#">Development</a><br /><br />
              </div>

              <div className="block4">
                <h1>CONTACT US</h1>
                <div className='phone'>
                  <img src={Phone} alt="phone" />
                  <p>(405) 555-0128</p>
                </div>

                <div className="email">
                  <img src={Mail} alt="email" />
                  <p>hello@createx.com</p>
                </div>
              </div>

              <div className="block5">
                <h1>SIGN UP TO OUR NEWSLETTER</h1>
                <form>
                  <input type="text" placeholder='Email address' />
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-right" viewBox="0 0 16 16">
                  <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
                </svg>
                </form>

                <p>*Subscribe to our newsletter to receive communications and early <br /> updates from Createx SEO Agency.</p>
              </div>

            </div>
          </div>
          <div className="footer-bottom">
            <div className="block1">
              <p>© All rights reserved.</p>
              <p>Made with </p>
              <img src={Heart} alt="like" />
              <p> by Createx Studio </p>
            </div>
            <div className="block2">
              <p>GO TO TOP</p>
            </div>
          </div>
      </footer>
    </>
  )
}

export default App
