// the entire state lives in the store and so here we then basically take one slice of that state ; so this one here is going to be everything related to the account

// the idea is tha in each slice we co-locate as much as the redux logic as possible in one file u so that we don't have to jump around all the time between files, which is really annoying

// 📌 sp usually here we place 1.the reducer , 2.the action creators and the 3.initial state and we then export those put them back together in store
const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};

export default function accountReducer(state = initialStateAccount, action) {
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
        loan: action.payload.amount,
        loanPurpose: action.payload.purpose,
        balance: state.balance + action.payload.amount,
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

// 👇 All this function do is basically return an Action
export function deposit(amount, currency) {
  if (currency === "USD") {
    return {type: "account/deposit", payload: amount}
  }

  // middleware in our code is nothing special so the only thing that changes is that here in this action creator we will not return the action immediately but instead return a function
  return function () {}
}

export function withdraw(amount) {
  return {type: "account/withdraw", payload: amount}
}

export function requestLoan(amount, purpose) {
  return {type: "account/requestLoan", payload: {amount: amount, purpose: purpose}}
}

export function payLoan() {
  return {type: "account/payLoan"}
}
