import "./Product.css";


// eslint-disable-next-line react/prop-types
function Product({title,price,features}){
    if(price>30000){

    
    return (
        <div className="Product">
        <h3>{title}</h3>
            <h3>Product Title</h3>
            <h5>price:{price}</h5>
            <p>{features}</p>
            <p>Discount of 5% </p>
        </div>
    );
}else{
     return (
        <div className="Product">
        <h3>{title}</h3>
            <h3>Product Title</h3>
            <h5>price:{price}</h5>
        </div>
     );
}


}
export default Product;