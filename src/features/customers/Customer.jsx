import { useSelector } from "react-redux";

function Customer() {
  // 👇 Subscribe to the Redux store using useSelector
  const fullName = useSelector((store) => store.customer.fullName);

  // If there's no customer, show a placeholder
  if (!fullName) {
    return <h2>👋 Welcome! Please create a customer.</h2>;
  }

  return <h2>👋 Welcome, {fullName}</h2>;
}

export default Customer;
