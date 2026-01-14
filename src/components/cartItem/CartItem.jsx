import { useDispatch, useSelector } from 'react-redux';
import { clearCart, addToCart, subFromCart } from '../../features/cart/cartSlice';
import { resetCounter } from '../../features/counter/counterSlice';
import classes from './cartItem.module.css';
import Counter from '../counter/Counter';
import { FaRegTrashAlt } from "react-icons/fa";


function CartItem() {

    const cartItems = useSelector(state => state.cart.items)
    const totalCartAmount = useSelector(state => state.cart.totalAmount)
    
    const dispatch = useDispatch()

    function removeItemHandler(itemId){        
        dispatch(clearCart(itemId));
        dispatch(resetCounter(itemId));
    }

    function handleIncrement(item) {
        dispatch(addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
            image: item.image
        }));
    }

    function handleDecrement(item) {
        dispatch(subFromCart(item.id));
    }
    

  return (
    <div className={classes.cart_items_wrapper}>
        <h4>Cafés selecionados</h4>
        <div className={classes.cart_items_inner}>
            {cartItems.map(item => (
                <div key={item.id} className={classes.cart_item_single}>
                    <div className={classes.item_details}>
                        <div className={classes.item_image}>
                            <img src={item.image} alt="Product" />
                        </div>
                        <div className={classes.item_action_btns}>
                            <p>{item.name}</p>
                            <div className={classes.item_action_btns_inner}>
                                <Counter 
                                    id={item.id}
                                    onIncrement={() => handleIncrement(item)}
                                    onDecrement={() => handleDecrement(item)}
                                />
                                <button className={classes.remove_item_btn} onClick={(() => removeItemHandler(item.id))}><span><FaRegTrashAlt /></span>Remover</button>
                            </div>
                        </div>
                    </div>
                    <div className={classes.item_price}>
                        <p>R$ {(item.totalPrice || item.price * item.quantity).toFixed(2)}</p>
                    </div>
                </div>
            ))}
            
            <div className={classes.items_total_wrapper}>
                <div className={classes.items_total_inner}>
                    <p>Total de itens</p>
                    <p>R$ {totalCartAmount.toFixed(2)}</p>
                </div>
                <div className={classes.items_total_inner}>
                    <p>Entrega</p>
                    <p>R$ 3.70</p>
                </div>
                <div className={classes.items_total_inner}>
                    <h3>Total de itens</h3>
                    <h3>R$ {(totalCartAmount ? (totalCartAmount + 3.70) : totalCartAmount).toFixed(2)}</h3>
                </div>
            </div>
            <button className={classes.btn_checkout}>confirmar pedido</button>
        </div>
    </div>
  )
}

export default CartItem
