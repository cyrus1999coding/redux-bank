const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};


// 👇 Modeling the Bank Account
function reducer(state = initialState, action) {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        balance: state.balance + action.payload,
      }
    case "account/withdraw":
      return {
        ...state,
        balance: state.balance - action.payload,
      }
    case "account/requestLoan":
      if (state.loan > 0) return state
      return {
        ...state,
        loan: action.payload,
      }
    case "account/payLoan":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan
      }
    default:
      // 👇 in Redux for some reason it's Advise no to throw new error like we did before in useReducer , instead simply return the original Array
      return state;
  }
}