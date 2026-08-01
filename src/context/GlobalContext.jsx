import { createContext, useEffect, useReducer } from "react";

export const GlobalContext = createContext();

const InitialStat =()=>
  
  {
    return localStorage.getItem("card")? JSON.parse(localStorage.getItem("card"))
    :{
  card: [],
  totalPrice: 0,
  totalAmount: 0,
}}

const reduser = (state, action) => {
  const { type, pyloade } = action;


  switch (type) {
    case "ADD_To_Card":
      return { ...state, card: [...state.card, pyloade] };


    case "Delete":
      return { ...state, card: state.card.filter((item) => item.id != pyloade) }

    case "Incrase":
      return {
        ...state,
        card: state.card.map((item) => {
          if (item.id == pyloade) {
            return { ...item, amount: item.amount + 1 }
          }
          else {
            return item;
          }
        })
      }
    case "Dicrase":
      return {
        ...state,
        card: state.card.map((item) => {
          if (item.id == pyloade) {
            return { ...item, amount: item.amount - 1 }
          }
          else {
            return item;
          }
        })
      }


    case "Total":
      const { totalAmount, totalPrice } = state.card.reduce((acc, curntval) => {

        const { amount, price } = curntval;

        const itemTotal = amount * price;
        acc.totalAmount += amount;
        acc.totalPrice += itemTotal;

        return acc;

      },
        {
          totalAmount: 0,
          totalPrice: 0,
        })
      return { ...state, totalAmount, totalPrice };



    case "Clear":
      return {
        card: [],
        totalPrice: 0,
        totalAmount: 0,
      }
    default:
      return state;
  }
}


export const GlobalContextProvider = ({ children }) => {


  const [state, dispatch] = useReducer(reduser, InitialStat())

  useEffect(() => {
    dispatch({ type: "Total" });
    localStorage.setItem("card",JSON.stringify(state))
  }, [state.card])

  return (
    <GlobalContext.Provider value={{ ...state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  )
}
