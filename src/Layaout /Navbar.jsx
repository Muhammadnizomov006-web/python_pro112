import { FaShoppingCart, FaTrash } from "react-icons/fa"
import { Link, NavLink } from "react-router-dom"
import { useContext } from "react"
import { GlobalContext } from "../context/GlobalContext"

function Navbar() {
    const { totalAmount, card, dispatch } = useContext(GlobalContext);



    return (
        <>
            <header >
                <div className="container">
                    <h2>
                        <Link to='/'>
                            Context Store
                        </Link>
                    </h2>
                    <nav>
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="contact">Contact</NavLink>
                        <div className="header__card">
                            <span className="header__card__indicator">{totalAmount} </span>
                            <FaShoppingCart />
                            <div className="hidden-card">
                                {
                                    card.length > 0 ? (
                                        card.map((item) => {
                                            const { id, title, price, amount, image } = item;
                                            return (
                                                <div key={id} className="hidden-card__item" >
                                                    <img
                                                        src={image}
                                                        alt={title}
                                                        width={30}
                                                    />
                                                    <div className="hidden-card__item-info">
                                                        <h4 className="hidden-card__title">{title}</h4>
                                                        <h3 className="hidden-card__price">Price : ${price}</h3>
                                                        <p className="hidden-card__price">
                                                            {amount}x ${price * amount}
                                                        </p>
                                                    </div>
                                                    <button
                                                        onClick={() => dispatch({ type: "Delete", pyloade: id })}

                                                        className="btn hidden-card__remove-btn">
                                                        <FaTrash></FaTrash>
                                                    </button>
                                                </div>);
                                        })
                                    ) : (<p className="hidden__card__info">Card is empty</p>
                                    )}
                                    {card.length >0 && (
                                        <div onClick={()=>dispatch({type:"Clear"})}
                                         className="hidden-card__clear-btn">
                                            Clear Card
                                        </div>
                                    )}

                            </div>
                        </div>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Navbar
