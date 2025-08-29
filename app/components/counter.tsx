"use client";
import { useState } from "react";
import { useSession } from "../hooks/session";

interface Topic {
  title: string;
  content: string;
  id: number;
}

const topics: Topic[] = [
  {
    title: "React",
    content: "Learn about React.js and its features.",
    id: 1,
  },
  {
    title: "Next.js",
    content:
      "Discover the benefits of using Next.js for server-side rendering.",
    id: 2,
  },
  {
    title: "JavaScript",
    content: "Understand the fundamentals of JavaScript programming.",
    id: 3,
  },
];

export default function CounterComponent() {
  const [count, setCount] = useState(0);
  const { isExpired } = useSession();

  function renderCount() {
    return (
      <>
        <p>Count: {count}</p>
        {count > 0 ? <p>Positive</p> : <p>Negative</p>}
      </>
    );
  }

  function renderListItem(topic: Topic) {
    return (
      <li key={topic.id}>
        <h2>{topic.title}</h2>
        <p>{topic.content}</p>
      </li>
    );
  }

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <>
      {isExpired ? <p>Session expired</p> : <p>Session active</p>}
      <button onClick={increment}>Increment</button>
      <br />
      <button onClick={decrement}>Decrement</button>
      {renderCount()}
      <ul>{topics.map((topic, index) => renderListItem(topic))}</ul>
    </>
  );
}
