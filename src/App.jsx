import { useState } from "react";
import "./App.css";
import Balance from "./components/Balance";
import Controls from "./components/Controls";
import TranscriptionForm from "./components/TransactionForm";
import TranscriptionList from "./components/TransactionList";

function App() {
  const [transcriptions, setTranscriptions] = useState([]);

  return (
    <div>
      <div className="container">
        <Balance transcriptions={transcriptions} />
        <Controls />
        <TranscriptionForm
          transcriptions={transcriptions}
          setTranscriptions={setTranscriptions}
        />
        <TranscriptionList transcriptions={transcriptions} />
      </div>
    </div>
  );
}

export default App;
