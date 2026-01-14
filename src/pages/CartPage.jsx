import { BsCash } from "react-icons/bs";
import { PiBankLight } from "react-icons/pi";
import { CiCreditCard1 } from "react-icons/ci";
import { useState } from "react"
import CartItem from "../components/cartItem/CartItem"
import CartForm from "../components/form/CartForm"

import paymentIcon from '../assets/images/paymentIcon.png'

function CartPage() {

  const [payment, setPayment] = useState('')

  return (
    <div className="cart_wrapper custom_container">
        <div className="cart_inner">
            <CartForm />
            <div className="payment_methods_wrapper">
                  <div className="header_wrapper">
                      <img className="payment_image" src={paymentIcon} alt="Location" />
                      <div className="payment_info">
                          <p>Pagamento</p>
                          <span>O pagamento é feito na entrega. Escolha a forma que deseja pagar</span>
                      </div>
                  </div>

                  <div className="payment_options">
                    <label className="payment_card">
                      <input
                        type="radio"
                        name="payment"
                        value="credit"
                        checked={payment === "credit"}
                        onChange={() => setPayment("credit")}
                      />
                      <div className="card_content">
                        <span className="icon"><CiCreditCard1 /></span> Cartão de Crédito
                      </div>
                    </label>

                    <label className="payment_card">
                      <input
                        type="radio"
                        name="payment"
                        value="debit"
                        checked={payment === "debit"}
                        onChange={() => setPayment("debit")}
                      />
                      <div className="card_content">
                        <span className="icon"><PiBankLight /></span> Cartão de Débito
                      </div>
                    </label>

                    <label className="payment_card">
                      <input
                        type="radio"
                        name="payment"
                        value="cash"
                        checked={payment === "cash"}
                        onChange={() => setPayment("cash")}
                      />
                      <div className="card_content">
                        <span className="icon"><BsCash /></span> Dinheiro
                      </div>
                    </label>
                  </div>

            </div>
        </div>
        <CartItem />
    </div>
    
  )
}

export default CartPage
