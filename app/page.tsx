import { Fragment } from "react";
import CounterComponent from "./components/counter";

export default function Home() {
  return (
    <Fragment>
      <h1>Counter</h1>
      <CounterComponent />
    </Fragment>
  );
}
