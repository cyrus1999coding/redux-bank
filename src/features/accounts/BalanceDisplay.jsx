import { connect } from "react-redux";

// 💵 Format number as USD currency
function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

// 🧾 Old way using connect() to get balance from Redux store
function BalanceDisplay({ balance }) {
  return <div className="balance">{formatCurrency(balance)}</div>; // ✅ use balance prop here
}

// 🔌 map Redux state to component prop
function mapStateToProps(state) {
  return {
    balance: state.account.balance, // 👈 define prop name here
  };
}

// 🔗 connect mapStateToProps to component
export default connect(mapStateToProps)(BalanceDisplay);
