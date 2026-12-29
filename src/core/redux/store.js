import{ legacy_createStore as createStore,combineReducers }from 'redux' //need to use "combineReducer" because store only accepts one and I have two
import productReducer from './reducers/productReducer'
import authReducer from './reducers/authReducer'

const rootReducer = combineReducers({
  auth: authReducer,
  products: productReducer,
});

const store = createStore(rootReducer);
export default store;