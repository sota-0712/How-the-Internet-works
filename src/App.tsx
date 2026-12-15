import FormControl from "@mui/material/FormControl";
import Button from "@mui/material/Button";
import { useState } from "react";


interface Step {
  stepName: string;
  index: number;
  figure: string;
  description: string;
}
const stepDNS: Step[] = [
  {
    stepName: "DNS：キャッシュDNSサーバにIPアドレスを問い合わせる",
    index: 0,
    figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
    description: "キャッシュDNSサーバに、IPアドレスを問い合わせます。"
  },
  {
    stepName: "DNS：ルートネームサーバに問い合わせる",
    index: 1,
    figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
    description: "キャッシュDNSサーバにIPアドレスが無いと、キャッシュDNSサーバはルートネームサーバに問い合わせます。"
  }
];

const stepTCP: Step[] = [
  {
    stepName: "TCP：コネクション確立",
    index: 2,
    figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
    description: "TCPコネクションが確立されます。"
  }
];

const stepTLS: Step[] = [
  {
    stepName: "TLS：接続開始",
    index: 3,
    figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
    description: "クライアントがサーバーへ ClientHello を送信します。"
  }
];


const stepResponse: Step[] = [
  {
    stepName: "描画：トップページが表示される",
    index: 4,
    figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
    description: "見たいページが表示されます。"
  }
];

interface Stage {
  stageName: string;
  steps: Step[];
  index: number;
}

const stages: Stage[] = [
  { stageName: "DNS", steps: stepDNS, index: 0 },
  { stageName: "TCP", steps: stepTCP, index: 1 },
  { stageName: "TLS", steps: stepTLS, index: 2 },
  { stageName: "描画", steps: stepResponse, index: 3 }
];


const allSteps = stages.flatMap(stage => stage.steps);

const stageItems = stages.map(stage =>
  <optgroup
    key={stage.index}
    label={stage.stageName}
  >
    {stage.steps.map(step =>
      <option
        key={step.index}
        value={step.index}
      >{step.stepName}</option>
    )}
  </optgroup>
);

function App() {

  const [step, setStep] = useState(0);

  function handleStepChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setStep(Number(e.target.value));
  }

  function nextButton() {
    if (step < allSteps.length - 1) {
      return <Button variant="contained" onClick={() => setStep (step + 1)}>次へ</Button>;
    }
    return <Button variant="contained" disabled>次へ</Button>;
  }

  function prevButton() {
    if (step > 0) {
      return <Button variant="contained" onClick={() => setStep (step - 1)}>前へ</Button>;
    }
    return <Button variant="contained" disabled>前へ</Button>;
  }

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      <h1>インターネットの仕組み</h1>
      <h2>https://example.com を開く</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        ブラウザでURLを開いたとき、各レイヤーで何が起きているかを同じ瞬間で見比べるアプリです。
      </p>

      <FormControl style={{ margin: '16px 0' }} >
        <select aria-label="ステップ選択" style={{ width: '100%' }} value={step} onChange={handleStepChange}>
          {stageItems}
        </select>
      </FormControl>
      <figure>
        <img src={allSteps[step].figure} />
      </figure>
      <section aria-label="説明">
        <p>{allSteps[step].description}</p>
      </section>
      {prevButton()}
      {nextButton()}
    </main>
  )
}

export default App
