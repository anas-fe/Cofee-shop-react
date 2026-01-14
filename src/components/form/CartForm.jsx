import locationIcon from '../../assets/images/cartLocationIcon.png'
import classes from './cartForm.module.css'

function CartForm() {
  return (
    <div className={classes.cart_inner}>
        <h4>Complete seu pedido</h4>
        <div className={classes.cart_form}>
            <div className={classes.cart_location}>
                <img className={classes.cart_location_icon} src={locationIcon} alt="Location" />
                <div className={classes.location_info}>
                    <p>Endereço de Entrega</p>
                    <span>Informe o endereço onde deseja receber seu pedido</span>
                </div>
            </div>

            <form className={classes.address_form}>

                <div className={classes.form_row}>
                    <input type="text" placeholder="CEP" />
                </div>

                <div className={classes.form_row}>
                    <input type="text" placeholder="Rua" />
                </div>

                <div className={classes.form_row}>
                    <input type="text" placeholder="Número" />
                    <input type="text" placeholder="Complemento" />
                </div>

                <div className={classes.form_row}>
                    <input type="text" placeholder="Bairro" />
                    <input type="text" placeholder="Cidade" />
                    <input type="text" placeholder="UF" />
                </div>

            </form>
        </div>
    </div>
  )
}

export default CartForm
