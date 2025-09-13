import Profile from "./Profile.jsx"
import ProductCard from "./ProductCard.jsx"

function App() {
  const ProductName="Samsung"
  const price=25000
  const isAvailable=true
  return (
    <>
      <div>
            <p>Phone:{ProductName}</p>
            <p>Phone price:{price}</p>
            <p>{isAvailable===true?"In Stock":"Out of Stock"}</p>
        </div>
    <Profile/>
    <ProductCard/>
    </>
    
  )
}

export default App
