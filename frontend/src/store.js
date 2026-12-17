import { legacy_createStore as createStore } from 'redux'; 

const initialState = { rfiList: [] }; 

const rfiReducer = ( state = initialState, action) => {
    switch (action.type) {
        case "ADD": 
            return {
                ...state, 
                rfiList: [...state.rfiList, action.payload ]
            } 
        case "REMOVE": 
            return {
                ...state, 
                rfiList: state.rfiList.filter((item) => item.request_number !== action.payload) 
            } 
        case "LOAD": 
            return {
                ...state, 
                rfiList: action.payload 
            }
        default: 
            return state; 
    }
} 

const store = createStore(rfiReducer); 
export default store; 