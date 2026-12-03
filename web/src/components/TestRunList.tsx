import { useState } from "react";

// The description or shape of our run
interface TestRun {
  id: string;
  name: string;
  passed: boolean;
  date: string;
}

const initialRuns: TestRun[] = [
  { id: "1", name: "login test", passed: true, date: "2026-10-20" },
  { id: "2", name: "checkout test", passed: false, date: "2026-10-21" },
]

const TestRunList = () => {
  const [runs, setRuns] = useState(initialRuns);
  const [name, setName] = useState("");
  const [result, setResult] = useState(true);

  // console.log(runs)
  return (
    <>
    <input value={name} onChange={(e) => setName(e.target.value)}/>
      <ul>
        {runs.map((run) => (
          <li key={run.id} className={run.passed ? "" : "failed"}>
            {run.name} - {run.passed ? "passed" : "failed"} - {run.date}
          </li>
        ))}
      </ul>
      <select value={result ? "passed" : "failed"} onChange={(e) => setResult(e.target.value === "passed")}>
        <option value="passed">Passed</option>
        <option value="failed">Failed</option>
      </select>
      <button
        onClick={() => {
          if ( name.trim() === "" ) return;
          console.log(name)
          setRuns([
            ...runs,
            { id: crypto.randomUUID(), name: name.trim(), passed: result, date: new Date().toLocaleDateString('en-CA') },
          ]);
          console.log(`[${name.trim()}]`);
          setName("")
        }}
      >
        Push
      </button>
    </>
  );
};
export default TestRunList;
