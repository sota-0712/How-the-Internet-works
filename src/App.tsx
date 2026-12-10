import FormControl from "@mui/material/FormControl";
import Button from "@mui/material/Button";

function App() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      <h1>インターネットの仕組み</h1>
      <h2>https://example.com を開く</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        ブラウザでURLを開いたとき、各レイヤーで何が起きているかを同じ瞬間で見比べるアプリです。
      </p>

      <FormControl style={{ margin: '16px 0' }} >
        <select aria-label="ステップ選択" style={{ width: '100%' }}>
          <optgroup label="DNS">
            <option>DNS：キャッシュDNSサーバにIPアドレスを問い合わせる</option>
            <option>DNS：ルートネームサーバに問い合わせる</option>

          </optgroup>
        </select>
      </FormControl>
      <figure>
        <figcaption><b>figure用の画像</b></figcaption>
      </figure>
      <section aria-label="説明">
        <p>DNSの説明用のテキスト</p>
      </section>
      <Button variant="contained" disabled>前へ</Button>
      <Button variant="contained" >次へ</Button>

    </main>
  )
}

export default App
