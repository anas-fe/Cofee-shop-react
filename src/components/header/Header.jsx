import classes from './header.module.css';
import logo from '../../assets/images/Logo.svg'
import LocationImage from '../../assets/images/locationIcon.png'
import CartImage from '../../assets/images/headerCartIcon.png'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const cartItems = useSelector(state => state.cart.totalQuantity)
  return (
    <div className={`${classes.header_wrapper} custom_container`}>
        <Link to="/" className={classes.header_logo}>
          <img src={logo} alt="Logo" />
        </Link>
        <div className={classes.header_items_wrapper}>
          <span className={classes.location_label}>
            <img src={LocationImage} alt="Location" />
            Porto Alegre, RS
          </span>
          {/* <button className={classes.header_cart_btn}><img src={CartImage} alt="Cart" /></button> */}
          <Link to="/cart" className={classes.header_cart_btn}><img src={CartImage} alt="Cart" /> <span>{cartItems}</span></Link>
        </div>
    </div>
  )
}

export default Header
