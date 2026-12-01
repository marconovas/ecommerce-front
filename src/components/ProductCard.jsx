
function ProductCard({ product, cartItems, setCartItems }) {
    const cartItem = cartItems.find(item => item.id === product.id);

    return(
        <div className="card bg-secondary text-light">

            <div className="card-body">

                <h4 className="card-title">
                    {product.name}
                </h4>

                <p className="card-text">
                    ${product.price}
                </p>

                <button
                    className="btn btn-primary"
                    onClick={() => {
                        if(product.stock <= 0){
                            return
                        }
                            
                        setCartItems(prev =>{
                            const itemfound = prev.find(item => item.id === product.id);
                            
                            if(!itemfound) {
                                return [
                                    ...prev, 
                                    {
                                        ...product,
                                        quantity: 1
                                    }
                                ]
                            }
    
                            return prev.map(item => 
                                item.id === product.id && item.quantity < item.stock
                                ? {...item, quantity: item.quantity + 1}
                                : item
                            )
                        })
                    }}
                disabled={
                    product.stock <= 0 || (cartItem && cartItem.quantity >= product.stock)
                }> 
                    {cartItem ? 
                        `Added (${cartItem.quantity})`
                        : "Add to cart"
                    }                    
                </button>

            </div>
        </div>
    );
}

export default ProductCard;