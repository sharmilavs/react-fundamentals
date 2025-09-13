import "./ProductCard.css"
function ProductCard(Product){
    {
    return(
    <div className="container">
        <p className="name">ProductName:{Product.productName}</p>
        <p className="cost">Price={Product.price}</p>
        <p>{Product.isAvailable===true?<p className="stock">In Stock</p>:<p className="
        stock1">Out of Stock</p>}</p>
    </div>
    )
}
}
export default ProductCard;