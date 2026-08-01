import { useFetch } from "../usefetch/UseFetch"
import ProductsList from "./ProductsList"


function Home() {
  const { data, error,isPending } = useFetch('https://json-api.uz/api/project/products-e/products')

  



  return (
  <section>
    <div className="container">
      {error && <h1 className="error">{error}</h1>}
      {isPending && <h3 className="loader">Loading.....</h3> }
      {data && <ProductsList products={data.data}/>}
    </div>
  </section>
  )
}

export default Home
