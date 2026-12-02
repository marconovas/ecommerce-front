
function Cart({cartItems, setCartItems}) {
    const formatter = new Intl.NumberFormat("es-AR");
    const hasStockConflict = cartItems.some(item => item.stockConflict);

    function calculateCartTotal(cartItems) {
        return cartItems.reduce((total, product) => {
            return total + product.price * product.quantity
        }, 0) 
    }

    return(
        <div className="container mt-5">
            <h2 className="mb-4">Cart</h2>

            {   
                cartItems.length === 0 ? (
                    <div className="alert alert-info">
                        The cart is empty.    
                    </div>
                ) : (
                    cartItems.map(item => (
                        
                        <div className="card bg-secondary text-light mb-3" key={item.id}>
                            <div className="card-body">
    
                                <h4 className="card-title">
                                    {item.name}
                                </h4>

                                {item.stockConflict && (
                                    <span className="alert alert-warning">
                                        Not enough stock, Available: {item.stock}. Ordered: {item.quantity}
                                    </span>
                                )} 

                                <p className="card-text">Price: ${formatter.format(item.price)}</p>
                                <div className="d-flex align-items-center gap-2">
                                    <span>
                                        Quantity: {item.quantity}
                                    </span>

                                    <button className="btn btn-primary" onClick={() => setCartItems(prev => 
                                        prev.map(product => { 
                                            if(product.id === item.id && product.quantity < product.stock) {
                                                const newQuantity = product.quantity + 1;

                                                return {
                                                    ...product,
                                                    quantity: newQuantity,
                                                    stockConflict: newQuantity > product.stock
                                                }
                                            }

                                            return product;
                                        })
                                    )} disabled={item.quantity >= item.stock}>
                                        +
                                    </button>
    
                                    <button className="btn btn-primary" onClick={() => setCartItems(prev => 
                                        prev.map(product => {
                                            if(product.id === item.id) {
                                                const newQuantity = product.quantity - 1;

                                                return {
                                                    ...product,
                                                    quantity: newQuantity,
                                                    stockConflict: newQuantity > product.stock
                                                };
                                            }

                                            return product;

                                        }).filter(product => 
                                            product.quantity > 0
                                        )
                                    )}>
                                        -
                                    </button>
                                </div>
    
                                <div className="card-text">
                                    Sub Total:
                                    ${formatter.format(item.quantity * item.price)}    
                                </div>
                            </div>
                        </div>
                        
                    ))
                )
            }
            
            {cartItems.length > 0 && (
                <div className="mt-4">
                    <h4>
                        Total:
                        $
                        {
                            formatter.format(
                                calculateCartTotal(cartItems)
                            )
                        }
                    </h4>

                    <button
                        onClick={() => setCartItems([])}
                    >
                        Empty Cart
                    </button>

                    <button
                        disabled={hasStockConflict}
                    >
                        Checkout
                    </button>
                </div>
            )}

        </div>
    )
}

export default Cart;