import heroImage from '../assets/images/heroImage.png'
import cartFeatureIcon from '../assets/images/cartFeatureIcon.png'
import cofeeFeatureIcon from '../assets/images/cofeeFeatureIcon.png'
import packageFeatureIcon from '../assets/images/packageFeatureIcon.png'
import timerFeatureIcon from '../assets/images/timeFeatureIcon.png'
import ProductsPage from '../features/products/ProductsPage'

function HomePage() {
  return (
    <>
    <div className="hero_sec_wrapper">
      <div className="hero_section custom_container">
         <div className="hero_section_content">
            <div className="hero_section_content_headings">
                <h1>Encontre o café perfeito para qualquer hora do dia</h1>
                <h5>Com o Coffee Delivery você recebe seu café onde estiver, a qualquer hora</h5>
            </div>
            <div className="hero_section_content_features">
                <div className="feature_item">
                    <span className="feature_icon icon_cart"><img src={cartFeatureIcon} alt="Cart" /></span>
                    <p>Compra simples e segura</p>
                </div>
                <div className="feature_item">
                    <span className="feature_icon icon_package"><img src={packageFeatureIcon} alt="Package" /></span>
                    <p>Embalagem mantém o café intacto</p>
                </div>
                <div className="feature_item">
                    <span className="feature_icon icon_timer"><img src={timerFeatureIcon} alt="Timer" /></span>
                    <p>Entrega rápida e rastreada</p>
                </div>
                <div className="feature_item">
                    <span className="feature_icon icon_coffee"><img src={cofeeFeatureIcon} alt="Coffee" /></span>
                    <p>O café chega fresquinho até você</p>
                </div>
            </div>
         </div>
         <div className="hero_section_image">
            <img src={heroImage} alt="Cofee" />
         </div>
      </div>
    </div>
    <ProductsPage />
    </>
  )
}

export default HomePage
