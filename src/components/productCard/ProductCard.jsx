import { BiSolidCart } from "react-icons/bi";
import classes from './productCard.module.css'
import Counter from '../counter/Counter'
import { increment, decrement } from "../../features/counter/counterSlice";
import { useDispatch } from "react-redux";
import { addToCart, subFromCart } from "../../features/cart/cartSlice";
// import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";



function ProductCard({ product }) {

    // const [productQuantity, setProductQuantity] = useState(0)
    
    const dispatch = useDispatch()

    // const quantity = useSelector(state => state.counter.value[product.id] || 0)

//     const addHandler = () => {
//     dispatch(
//       addToCart({
//         id: product.id,
//         name: product.name,
//         price: product.price,
//         quantity: quantity,
//         image: product.image
//       })
//     );
//   };

  function handleIncrement(item) {
          dispatch(addToCart({
              id: item.id,
              name: item.title,
              price: item.price,
              quantity: 1,
              image: item.image
          }));
      }
  
      function handleDecrement(item) {
          dispatch(subFromCart(item.id));
      }

  return (
    <div className={classes.product_card}>
            <div className={classes.product_image}>
            <img src={product.image} alt={product.title} />
        </div>
        <div className={classes.product_info}>
            <span className={classes.product_tag}><span>{product.category}</span></span>
            <h3>{product.title}</h3>
            <span className={classes.product_info_description}>{product.description}</span>
        </div>
        <div className={classes.productCardFooter}>
            <p>R$ <span className={classes.product_price_label}>{product.price.toFixed(2)}</span></p>
            <div className={classes.cart_counter_wrapper}>
                <Counter id={product.id} onIncrement={() => handleIncrement(product)} onDecrement={() => handleDecrement(product)} />
                <Link to={"/cart"} className={classes.add_to_cart_btn} ><BiSolidCart /></Link>
            </div>
        </div>
    </div>
  )
}

export default ProductCard
