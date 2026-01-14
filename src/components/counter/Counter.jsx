import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import classes from './counter.module.css'
import {increment, decrement} from '../../features/counter/counterSlice'
import { useDispatch, useSelector } from "react-redux";

function Counter({ id, onIncrement, onDecrement }) {

    const countVal = useSelector(state => state.counter.value[id] || 0);
    const dispatch = useDispatch();
    
    const handleIncrement = (id) => {
        dispatch(increment(id));
        if (onIncrement) {
            onIncrement();
        }
    };

    const handleDecrement = (id) => {
        dispatch(decrement(id));
        if (onDecrement) {
            onDecrement();
        }
    };

  return (
    <div className={classes.cart_counter}>
        <button className={classes.decrease_btn} onClick={() => handleDecrement(id)}><FaMinus /></button>
        <p className={classes.count_label}>{countVal}</p>
        <button className={classes.increase_btn} onClick={() => handleIncrement(id)}><FaPlus /></button>
    </div>
  )
}

export default Counter