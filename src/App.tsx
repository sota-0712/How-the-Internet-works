import { Select, Button, FormControl } from "@mui/material";
import { type SelectChangeEvent } from "@mui/material";
import { useState } from "react";
import { stages } from "./data/openUrl";




const allSteps = stages.flatMap(stage => stage.steps);

const stageItems = stages.map(stage =>
  <optgroup
    key={stage.stageName}
    label={stage.stageName}
  >
    {stage.steps.map(step =>
      <option
        key={allSteps.indexOf(step)}
        value={allSteps.indexOf(step)}
      >{step.stepName}</option>
    )}
  </optgroup>
);

function App() {

  const [step, setStep] = useState(0);

  function handleStepChange(e: SelectChangeEvent<number>) {
    setStep(Number(e.target.value));
  }

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      <h1>インターネットの仕組み</h1>
      <h2>https://example.com を開く</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        ブラウザでURLを開いたとき、各レイヤーで何が起きているかを同じ瞬間で見比べるアプリです。
      </p>

      <FormControl style={{ margin: '16px 0' }} >
        <Select native aria-label="ステップ選択" style={{ width: '100%' }} value={step} onChange={handleStepChange}>
          {stageItems}
        </Select>
      </FormControl>
      <figure>
        <img src={allSteps[step].figure} alt={allSteps[step].stepName} />
      </figure>
      <section aria-label="説明">
        <p>{allSteps[step].description}</p>
      </section>
      <Button variant="contained" disabled={step == 0} onClick={() => setStep(step - 1)}>前へ</Button>
      <Button variant="contained" disabled={step == allSteps.length - 1} onClick={() => setStep(step + 1)}>次へ</Button>
    </main>
  )
}

export default App
