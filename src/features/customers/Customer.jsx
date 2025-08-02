import {useSelector} from "react-redux";

function Customer() {
  // in order to read data from the Redux store , all we have to do is to use the useSelector hook that is Provided by React Redux 👇

  // this useSelector basically creates a subscription to the store , and so just like we're already used to whenever the store changes then this component that is subscribed to that store will re-render
  const customer = useSelector(store => store.customer.fullName)
  console.log(customer)

  return <h2>👋 Welcome, {customer}</h2>;
}

export default Customer;
 