import FormControl from "@mui/material/FormControl";
import Button from "@mui/material/Button";
import { useState } from "react";





function App() {

  // function nextButton() {
  //   if (true) {
  //     return <Button variant="contained" >次へ</Button>;
  //   }
  //   return <Button variant="contained" disabled>次へ</Button>;
  // }


  // const [step, setStep] = useState('');

  // function handleStepChange(e) {
  //   setStep(e.target.value);
  // }

  interface Step {
    stepName: string;
    number: string;
    // figure: string;
    // description:string;
  }
  const stepDNS: Step[] = [
    { stepName: "DNS：キャッシュDNSサーバにIPアドレスを問い合わせる", number: "1" },
    { stepName: "DNS：ルートネームサーバに問い合わせる", number: "2" }
  ];
  interface Stage {
    stageName: string;
    steps: Step[];
  }

  const stages: Stage[] = [
    { stageName: "DNS", steps: stepDNS }
  ];

  const stageItems = stages.map(stage =>
    <optgroup
      key={stage.stageName}
      label={stage.stageName}
    >
      {stage.steps.map(step =>
        <option
          key={step.number}
          value={step.number}
          label={step.stepName}
        />
      )}
    </optgroup>
  );


  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      <h1>インターネットの仕組み</h1>
      <h2>https://example.com を開く</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        ブラウザでURLを開いたとき、各レイヤーで何が起きているかを同じ瞬間で見比べるアプリです。
      </p>

      <FormControl style={{ margin: '16px 0' }} >
        <select aria-label="ステップ選択" style={{ width: '100%' }}>
          {stageItems}
        </select>
      </FormControl>
      <figure>
        <figcaption><b>figure用の画像</b></figcaption>
      </figure>
      <section aria-label="説明">
        <p>DNSの説明用のテキスト</p>
      </section>
      <Button variant="contained" disabled>前へ</Button>
      {/* {nextButton()} */}
    </main>
  )
}

export default App
