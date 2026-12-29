    const initialState = { products: [] };

    const productReducer = (state = initialState, action) => {
    switch (action.type) {
        case "SET_PRODUCTS": //charge all products
        return {
            ...state,
            products: action.payload,
        };
        case "ADD_PRODUCT": // put the new product in the listProduct
        return {
            ...state,
            products: [action.payload, ...state.products],
        };
        case "UPDATE_PRODUCT": //finds the same id of the product we update to replace it
        return {
            ...state,
            products: state.products.map((item) =>
            item._id === action.payload._id ? action.payload : item,
            ),
        };
        case "DELETE_PRODUCT": // filters the list without the deleted product
        return {
            ...state,
            products: state.products.filter((item) => item._id !== action.payload), 
        };
        default:
        return state;
    }
    };

    export default productReducer;
