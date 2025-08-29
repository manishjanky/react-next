import { Fragment } from "react";
import CounterComponent from "./components/counter";
import LoginForm from "./components/login-form";

export default function Home() {
  return (
    <Fragment>
      {/* <h1>Counter</h1>
      <CounterComponent /> */}
      <div className="p-4">
        <LoginForm />
      </div>
    </Fragment>
  );
}
