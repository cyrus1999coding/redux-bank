// This slice manages everything related to the account state.
// In Redux, we often co-locate the reducer, action creators, and initial state in one file.

const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
};

export default function accountReducer(state = initialStateAccount, action) {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        balance: state.balance + action.payload,
        isLoading: false,
      };

    case "account/withdraw":
      return {
        ...state,
        balance: state.balance - action.payload,
      };

    case "account/requestLoan":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: action.payload.amount,
        loanPurpose: action.payload.purpose,
        balance: state.balance + action.payload.amount,
      };

    case "account/payLoan":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan,
      };
    case "account/convertingCurrency":
      return {
        ...state,
        isLoading: true,
      };
    default:
      // In Redux, we return the current state by default (don't throw errors).
      return state;
  }
}

// Action creator — returns an action or a thunk (for async logic)
export function deposit(amount, currency) {
  if (currency === "USD") {
    return {type: "account/deposit", payload: amount};
  }

  // Async thunk to fetch conversion and then dispatch deposit
  return async function (dispatch, getState) {
    dispatch({type: "account/convertingCurrency", payload: amount});
    // 👆📌 : we can dispatch actions as we please right here in this middleware so we don't have to limit ourselves to only doing that in the end

    const res = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${currency}&to=USD`
    );
    const data = await res.json();
    const converted = data.rate.USD;

    //now we'll return our action basically what we had before :
    dispatch({type: 'account/deposit', payload: converted})
    // 👆 📌 : so with this, we did now in fact delay the creation of the action to the future so basically to the point after this fetch request here has successfully retrieved the data so only after all of this fetching is done we actually dispatch

    // Optionally dispatch the result
    // const converted = data.rates.USD;
    // dispatch({ type: "account/deposit", payload: converted });
  };
}

// Simple synchronous action creators
export function withdraw(amount) {
  return {type: "account/withdraw", payload: amount};
}

export function requestLoan(amount, purpose) {
  return {
    type: "account/requestLoan",
    payload: {amount, purpose},
  };
}

export function payLoan() {
  return {type: "account/payLoan"};
}
