//export actions for diferent product actions

export const setProducts = (data) => ({
  type: "SET_PRODUCTS",
  payload: data,
});

export const addProduct = (data) => ({
  type: "ADD_PRODUCT",
  payload: data,
});

export const updateProduct = (data) => ({
  type: "UPDATE_PRODUCT",
  payload: data,
});

export const deleteProduct = (id) => ({
  type: "DELETE_PRODUCT",
  payload: id,
});
