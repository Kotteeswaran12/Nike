
import { useRef, useState } from 'react'
import {
  
  bigShoe4,
  bigShoe5,
  bigShoe7,

  
  
  
  thumbnailShoe1,
  thumbnailShoe2,
  thumbnailShoe3,

} from './assets/images/index'

function App() {
  const [showmore, setShowmore] = useState(false)
  const listref = useRef(null)
  const [animation, setAnimation] = useState("")
  const showSlide = (type) => {

    const items = listref.current?.children;
    if (items.length === 0) return;
    if (type === "next") {
      listref.current.appendChild(items[0])
      setAnimation("next")
    } else {
      listref.current.insertBefore(
        items[items.length - 1], items[0]

      )
      setAnimation("prev")
    }
  }

  return (
    <>
      <div className="header">
        <a href="/">
          <img src="../public/favicon.ico" alt="" /> Nike</a>
        <div className="nav">
          <ul>
            <li>Products</li>
            <li>Home</li>
            <li>Info</li>
          </ul>
          {/* <div className="cart">
            <img src={cart} alt="" />
          </div> */}
        </div>
      </div>

      <div className={`container ${showmore ? 'showdetails' : ''} ${animation}`}>
        <div className="list" ref={listref}>

          <div className="item">
            <img src={thumbnailShoe1} alt="" />
            <div className="intro">
              <div className="ProductName">
                Product Name
              </div>
              <div className="Topic">
                Topic of product
              </div>
              <div className="about">
                About Product Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis quidem ratione ea maxime beatae. Soluta laboriosam culpa sequi tenetur iste, exercitationem porro pariatur minima ea, ex esse quaerat quam enim libero corporis consequatur incidunt fugit aliquid voluptas maiores totam cumque magni numquam dignissimos! Inventore, necessitatibus! Nesciunt sunt quam item
              </div>
              <div className="seemore">
                <button onClick={() => setShowmore(true)}>See More</button>
              </div>
            </div>
            {showmore && <div className="details">
              <div className="ProductName">
                Product Name
              </div>
              <div className="about">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur fuga optio mollitia cumque distinctio reiciendis quaerat nobis ipsum earum in!

              </div>
              <div className="Topic">
                Price Rs :1500
              </div>
              <div className="checkout">
                <button>Add to cart</button>
                <button>check out</button>
              </div>
            </div>}

          </div>
          <div className="item">
            <img src={thumbnailShoe2} alt="" />
            <div className="intro">
              <div className="ProductName">
                Product Name
              </div>
              <div className="Topic">
                Topic of product
              </div>
              <div className="about">
                About Product Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis quidem ratione ea maxime beatae. Soluta laboriosam culpa sequi tenetur iste, exercitationem porro pariatur minima ea, ex esse quaerat quam enim libero corporis consequatur incidunt fugit aliquid voluptas maiores totam cumque magni numquam dignissimos! Inventore, necessitatibus! Nesciunt sunt quam item
              </div>
              <div className="seemore">
                <button onClick={() => setShowmore(true)}>See More</button>
              </div>
            </div>
            {showmore && (<div className="details">
              <div className="ProductName">
                Product Name
              </div>
              <div className="about">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur fuga optio mollitia cumque distinctio reiciendis quaerat nobis ipsum earum in!

              </div>
              <div className="Topic">
                Price Rs :2525
              </div>
              <div className="checkout">
                <button>Add to cart</button>
                <button>check out</button>
              </div>
            </div>)}

          </div>




          <div className="item">
            <img src={thumbnailShoe3} alt="" />
            <div className="intro">
              <div className="ProductName">
                Product Name
              </div>
              <div className="Topic">
                Topic of product
              </div>
              <div className="about">
                About Product Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis quidem ratione ea maxime beatae. Soluta laboriosam culpa sequi tenetur iste, exercitationem porro pariatur minima ea, ex esse quaerat quam enim libero corporis consequatur incidunt fugit aliquid voluptas maiores totam cumque magni numquam dignissimos! Inventore, necessitatibus! Nesciunt sunt quam item
              </div>
              <div className="seemore">
                <button onClick={() => setShowmore(true)}>See More</button>
              </div>
            </div>
            {showmore && (<div className="details">
              <div className="ProductName">
                Product Name
              </div>
              <div className="about">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur fuga optio mollitia cumque distinctio reiciendis quaerat nobis ipsum earum in!

              </div>
              <div className="Topic">
                Price Rs :2500
              </div>
              <div className="checkout">
                <button>Add to cart</button>
                <button>check out</button>
              </div>
            </div>)}

          </div>

          <div className="item">
            <img src={bigShoe7} alt="" />
            <div className="intro">
              <div className="ProductName">
                Product Name
              </div>
              <div className="Topic">
                Topic of product
              </div>
              <div className="about">
                About Product Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis quidem ratione ea maxime beatae. Soluta laboriosam culpa sequi tenetur iste, exercitationem porro pariatur minima ea, ex esse quaerat quam enim libero corporis consequatur incidunt fugit aliquid voluptas maiores totam cumque magni numquam dignissimos! Inventore, necessitatibus! Nesciunt sunt quam item
              </div>
              <div className="seemore">
                <button onClick={() => setShowmore(true)}>See More</button>
              </div>
            </div>
            {showmore && (<div className="details">
              <div className="ProductName">
                Product Name
              </div>
              <div className="about">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur fuga optio mollitia cumque distinctio reiciendis quaerat nobis ipsum earum in!

              </div>
              <div className="Topic">
                Price Rs :3500
              </div>
              <div className="checkout">
                <button>Add to cart</button>
                <button>check out</button>
              </div>
            </div>)}

          </div>
          <div className="item">
            <img src={bigShoe5} alt="" />
            <div className="intro">
              <div className="ProductName">
                Product Name
              </div>
              <div className="Topic">
                Topic of product
              </div>
              <div className="about">
                About Product Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis quidem ratione ea maxime beatae. Soluta laboriosam culpa sequi tenetur iste, exercitationem porro pariatur minima ea, ex esse quaerat quam enim libero corporis consequatur incidunt fugit aliquid voluptas maiores totam cumque magni numquam dignissimos! Inventore, necessitatibus! Nesciunt sunt quam item
              </div>
              <div className="seemore">
                <button onClick={() => setShowmore(true)}>See More</button>
              </div>
            </div>
            {showmore && (<div className="details">
              <div className="ProductName">
                Product Name
              </div>
              <div className="about">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur fuga optio mollitia cumque distinctio reiciendis quaerat nobis ipsum earum in!

              </div>
              <div className="Topic">
                Price Rs :3500
              </div>
              <div className="checkout">
                <button>Add to cart</button>
                <button>check out</button>
              </div>
            </div>)}

          </div>
          <div className="item">
            <img src={bigShoe4} alt="" />
            <div className="intro">
              <div className="ProductName">
                Product Name
              </div>
              <div className="Topic">
                Topic of product
              </div>
              <div className="about">
                About Product Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis quidem ratione ea maxime beatae. Soluta laboriosam culpa sequi tenetur iste, exercitationem porro pariatur minima ea, ex esse quaerat quam enim libero corporis consequatur incidunt fugit aliquid voluptas maiores totam cumque magni numquam dignissimos! Inventore, necessitatibus! Nesciunt sunt quam item
              </div>
              <div className="seemore">
                <button onClick={() => setShowmore(true)}>See More</button>
              </div>
            </div>
            {showmore && (<div className="details">
              <div className="ProductName">
                Product Name
              </div>
              <div className="about">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur fuga optio mollitia cumque distinctio reiciendis quaerat nobis ipsum earum in!

              </div>
              <div className="Topic">
                Price Rs :3500
              </div>
              <div className="checkout">
                <button>Add to cart</button>
                <button>check out</button>
              </div>
            </div>)}

          </div>

        </div>


        <div className="arrow">
          {showmore ? ("") : (<button onClick={() => showSlide("prev")} id='prev'>&lt;</button>)}
          {showmore && (<button onClick={() => setShowmore(false)} id='back'>back &#8599;</button>)}
          {showmore ? ("") : (<button id='next' onClick={() => showSlide("next")}>&gt;</button>)}
        </div>

      </div>


    </>
  )
}

export default App
