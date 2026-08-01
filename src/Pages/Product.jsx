import { FaShoppingCart } from "react-icons/fa"
import { GlobalContext } from "../context/GlobalContext";
import { useContext } from "react";

function Product({ product }) {
  const { dispatch, card } = useContext(GlobalContext);


  const ItemInCard = card.find((item) => item.id == product.id);


  return (
    <div className="card">
      <img src={product.image} className="card__image" width={50} />
      <div className="card__info">
        <h5 className="card__title">{product.title}</h5>
        <small className="card__price">Price: {product.price}$</small>
      </div>
      {!ItemInCard && (
        <button
          onClick={() => dispatch({
            type: "ADD_To_Card",
            pyloade: { ...product, amount: 1 }
          })}
          className="btn card__btn">
          <FaShoppingCart className="icon" /> Add
        </button>
      )}
      {ItemInCard && (
        <div className="card-action-btns">
          <button
            onClick={() => {
              if (ItemInCard.amount == 1) {
                dispatch({ type: "Delete", pyloade: ItemInCard.id })
              }
              else{
                dispatch({ type: "Dicrase", pyloade: ItemInCard.id })
              }
            }}

            className="btn card__btn__amount">&#8722; </button>
          <span className="amount"> {ItemInCard.amount} </span>
          <button
            onClick={() => dispatch({ type: "Incrase", pyloade: ItemInCard.id })}
            className="btn card__btn__amount"> &#43;</button>
        </div>
      )}
    </div>
  )
}

export default Product
