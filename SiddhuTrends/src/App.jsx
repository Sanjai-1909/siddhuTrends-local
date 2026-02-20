import { useState } from 'react'
import './App.css'
import cheerKids from './assets/cheerKids.png'
import muthu from './assets/muthu.jpg'
import chapri from './assets/chapri.jpg'
import gv from  './assets/gv.jpg'
import mallu from './assets/mallu.jpg'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<div class="fav-products-section">

  <div class="fav-products-grid">
    <div class="fav-product-card">
      <div class="fav-img-box">
        <div class="fav-heart">♡</div>
      </div>

      <h3 class="fav-product-name">
        LED Police Supercar Toy for Kids Light up 911 Patrol Car
      </h3>

      <div class="fav-rating">
        ⭐ ⭐ ⭐ ⭐ ⭐ <span>(35 Review)</span>
      </div>

      <div class="fav-bottom-row">
        <div class="fav-price-group">
          <span class="fav-price">₹259</span>
          <span class="fav-old-price">₹500</span>
          <span class="fav-discount">-30%</span>
        </div>

        <button class="fav-cart-btn">Add to cart</button>
      </div>
    </div>


    <div class="fav-product-card"><div class="fav-img-box"><div class="fav-heart">♡</div></div><h3 class="fav-product-name">LED Police Supercar Toy for Kids Light up 911 Patrol Car</h3><div class="fav-rating">⭐ ⭐ ⭐ ⭐ ⭐ <span>(35 Review)</span></div><div class="fav-bottom-row"><div class="fav-price-group"><span class="fav-price">₹259</span><span class="fav-old-price">₹500</span><span class="fav-discount">-30%</span></div><button class="fav-cart-btn">Add to cart</button></div></div>

    <div class="fav-product-card"><div class="fav-img-box"><div class="fav-heart">♡</div></div><h3 class="fav-product-name">LED Police Supercar Toy for Kids Light up 911 Patrol Car</h3><div class="fav-rating">⭐ ⭐ ⭐ ⭐ ⭐ <span>(35 Review)</span></div><div class="fav-bottom-row"><div class="fav-price-group"><span class="fav-price">₹259</span><span class="fav-old-price">₹500</span><span class="fav-discount">-30%</span></div><button class="fav-cart-btn">Add to cart</button></div></div>

    <div class="fav-product-card"><div class="fav-img-box"><div class="fav-heart">♡</div></div><h3 class="fav-product-name">LED Police Supercar Toy for Kids Light up 911 Patrol Car</h3><div class="fav-rating">⭐ ⭐ ⭐ ⭐ ⭐ <span>(35 Review)</span></div><div class="fav-bottom-row"><div class="fav-price-group"><span class="fav-price">₹259</span><span class="fav-old-price">₹500</span><span class="fav-discount">-30%</span></div><button class="fav-cart-btn">Add to cart</button></div></div>

    <div class="fav-product-card"><div class="fav-img-box"><div class="fav-heart">♡</div></div><h3 class="fav-product-name">LED Police Supercar Toy for Kids Light up 911 Patrol Car</h3><div class="fav-rating">⭐ ⭐ ⭐ ⭐ ⭐ <span>(35 Review)</span></div><div class="fav-bottom-row"><div class="fav-price-group"><span class="fav-price">₹259</span><span class="fav-old-price">₹500</span><span class="fav-discount">-30%</span></div><button class="fav-cart-btn">Add to cart</button></div></div>

    <div class="fav-product-card"><div class="fav-img-box"><div class="fav-heart">♡</div></div><h3 class="fav-product-name">LED Police Supercar Toy for Kids Light up 911 Patrol Car</h3><div class="fav-rating">⭐ ⭐ ⭐ ⭐ ⭐ <span>(35 Review)</span></div><div class="fav-bottom-row"><div class="fav-price-group"><span class="fav-price">₹259</span><span class="fav-old-price">₹500</span><span class="fav-discount">-30%</span></div><button class="fav-cart-btn">Add to cart</button></div></div>

  </div>

</div>







    <div class="combo-header">

  <h2 class="combo-heading-main">Smart Combo Deals</h2>
  <p class="combo-heading-sub">More toys, more fun, more savings</p>

</div>

    <div className='combo-wrapper'>
    <div class="combo-card">

  <div class="combo-sale">SALE</div>

  <div class="combo-img-box"></div>

  <div class="combo-content">

    <p class="combo-title">
      Duck Sliding Toy Musical Climbing Track (Pack of 3)
    </p>

    <div class="combo-price-row">
      <span class="combo-price">₹259</span>
      <span class="combo-old">₹500</span>
      <span class="combo-save">Save ₹250</span>
    </div>

    <button class="combo-btn">Add Combo to Cart</button>

  </div>
</div>
 <div class="combo-card">

  <div class="combo-sale">SALE</div>

  <div class="combo-img-box"></div>

  <div class="combo-content">

    <p class="combo-title">
      Duck Sliding Toy Musical Climbing Track (Pack of 3)
    </p>

    <div class="combo-price-row">
      <span class="combo-price">₹259</span>
      <span class="combo-old">₹500</span>
      <span class="combo-save">Save ₹250</span>
    </div>

    <button class="combo-btn">Add Combo to Cart</button>

  </div>
</div>
 <div class="combo-card">

  <div class="combo-sale">SALE</div>

  <div class="combo-img-box"></div>

  <div class="combo-content">

    <p class="combo-title">
      Duck Sliding Toy Musical Climbing Track (Pack of 3)
    </p>

    <div class="combo-price-row">
      <span class="combo-price">₹259</span>
      <span class="combo-old">₹500</span>
      <span class="combo-save">Save ₹250</span>
    </div>

    <button class="combo-btn">Add Combo to Cart</button>

  </div>
</div>
</div>

<div class="combo-view-btn-wrap">
  <button class="combo-view-btn">
    <span class="combo-view-text">View All</span>
    <span class="combo-view-arrow">→</span>
  </button>
</div>






    <section class="toy-section">
  <h2>Watch & Choose Your Toy</h2>

  <div class="toy-grid">

    <div class="toy-card">
      <img src={muthu} alt="Toy Image" class="muthu-image" />
      <div class="circle"></div>
    </div>

    <div class="toy-card">
      <img src={chapri} alt="Toy Image" class="muthu-image" />
      <div class="circle"></div>
    </div>

    <div class="toy-card">
      <img src={gv} alt="Toy Image" class="muthu-image" />
      <div class="circle"></div>
    </div>

    <div class="toy-card">
      <img src={mallu} alt="Toy Image" class="muthu-image" />
      <div class="circle"></div>
    </div>

  </div>
</section>



    <div className='contact-card'>
      <div className='contact'>
      <p className='contact-heading'>We're Here to Help!</p>
      <div className='contact-content'>
      <p className='contact-content-1'>Have questions about toys, orders, or delivery?</p>
      <p className='contact-content-2'>Our team is happy to help you anytime.</p>
      </div>
      <div>
        <div className='contact-boxes'>
        <div className='phone'>
          <div>
    <div class="phone-icon"></div>
    <div class="phone-title">
      Phone / <span>WhatsApp</span>
    </div>
  </div>

  <div class="phone-bottom-text">
    Call or WhatsApp : +91 XXXXXXXXXX 
    Available 10 AM – 7 PM
  </div>
        </div>
    
  <div className='email'>
          <div>
    <div className="email-icon"></div>
    <div class="email-title">
      Email
    </div>
  </div>

  <div class="email-bottom-text">
    Call or WhatsApp : +91 XXXXXXXXXX 
    Available 10 AM – 7 PM
  </div>
        </div>
        </div>
      </div>

      </div>
      <div className='contact-query'>
  <input type="text" placeholder="Name"></input>
  <input type="text" placeholder="Phone or Email"></input>
  <textarea placeholder="Message"></textarea>
    <div class="send-btn">
  <span class="left-circle"></span>
  Send Message
  <span class="right-circle">↗</span>
</div>

</div>
      </div>
      <div className='join-card'>
    <div className='join-card-fonts'>
      <p className="join-card-heading">Join Our Kids Club</p>
      <p className='join-card-quote'>Get toy updates, play ideas, special offers, and rewards carefully curated for your child's age.</p>
      <div className='input-container'>
        <input type="text" placeholder='Enter your number'></input>
        <button>Join Now</button>
      </div>
    </div>
    <div className='join-card-image'>
      <img src={cheerKids} alt="hi" />
    </div>
      </div>
    </>
  )
}

export default App
