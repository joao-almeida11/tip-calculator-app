import { useState } from "react";
import Attribution from "./components/atoms/Attribution";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Attribution />
    </>
  );
}

export default App;
