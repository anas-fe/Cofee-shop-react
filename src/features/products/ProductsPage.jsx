import { useEffect } from "react";
import { setProducts } from "./productsSlice";
import ProductCard from "../../components/productCard/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

function ProductsPage() {

  const dispatch = useDispatch()

  const products = useSelector((state) => state.products.productsList);

  useEffect(() => {

  //   const productsList = [
  //       { id: 1, name: "Expresso Tradicional", description: "O tradicional café feito com água quente e grãos moídos", price: 9.9, tags: ["Tradicional"], image: "/images/ExpressoTradicional.png", },
  //       { id: 2, name: "Expresso Americano", description: "Expresso diluído, menos intenso que o tradicional", price: 11.9, tags: ["Tradicional"], image: "/images/ExpressoAmericano.png", },
  //       { id: 3, name: "Expresso Cremoso", description: "Café expresso tradicional com espuma cremosa", price: 19.9, tags: ["Tradicional"], image: "/images/ExpressoCremoso.png", },
  //       { id: 4, name: "Expresso Gelado", description: "Bebida preparada com café expresso e cubos de gelo", price: 20.9, tags: ["Tradicional", "Gelado"], image: "/images/ExpressoGelado.png", },
  //       { id: 5, name: "Café com Leite", description: "Meio a meio de expresso tradicional com leite vaporizado", price: 9.9, tags: ["Tradicional", "Com Leite"], image: "/images/CafécomLeite.png", },
  //       { id: 6, name: "Latte", description: "Uma dose de café expresso com o dobro de leite e espuma cremosa", price: 29.0, tags: ["Tradicional", "Com Leite"], image: "/images/Latte.png", },
  //       { id: 7, name: "Capuccino", description: "Bebida com café feito de doses iguais de café, leite e espuma", price: 3.2, tags: ["Tradicional", "Com Leite"], image: "/images/Capuccino.png", },
  //       { id: 8, name: "Macchiato", description: "Café expresso misturado com um pouco de leite quente e espuma", price: 22.3, tags: ["Tradicional", "Com Leite"], image: "/images/Macchiato.png", },
  //       { id: 9, name: "Mocaccino", description: "Café expresso com calda de chocolate, pouco leite e espuma", price: 12.9, tags: ["Especial", "Com Leite"], image: "/images/Mocaccino.png", },
  //       { id: 10, name: "Chocolate Quente", description: "Bebida feita com chocolate dissolvido no leite quente e café", price: 15.0, tags: ["Especial", "Com Leite"], image: "/images/ChocolateQuente.png", },
  //       { id: 11, name: "Cubano", description: "Drink gelado de café expresso com rum, creme de leite e hortelã", price: 9.9, tags: ["Especial", "Alcoólico", "Gelado"], image: "/images/Cubano.png", },
  //       { id: 12, name: "Havaiano", description: "Bebida adocicada preparada com café e leite de coco", price: 9.9, tags: ["Especial"], image: "/images/Havaiano.png", },
  //       { id: 13, name: "Árabe", description: "Bebida preparada com grãos de café árabe e especiarias", price: 9.9, tags: ["Especial"], image: "/images/Árabe.png", },
  //       { id: 14, name: "Irlandês", description: "Bebida à base de café, uísque irlandês, açúcar e chantilly", price: 9.9, tags: ["Especial", "Alcoólico"], image: "/images/Irlandês.png" }
  // ]

    const fetchData = async () => {
      const productsList = await axios.get('https://fakestoreapi.com/products/')
      const data = productsList.data

      dispatch(setProducts(data))
    }
    fetchData()
  }, [])


  return (
    <div className="custom_container">
      <h2>Nossos cafés</h2>
      <div className="products_wrapper">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
