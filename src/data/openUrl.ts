import img from '../assets/スクリーンショット 2026-02-21 230614.png'

interface Step {
    stepName: string;
    figure: string;
    description: string;
}

interface Stage {
    stageName: string;
    steps: Step[];
}

export const stages: Stage[] = [
    {
        stageName: "DNS",
        steps: [{
            stepName: "DNS：キャッシュDNSサーバにIPアドレスを問い合わせる",
            figure: img,
            description: "キャッシュDNSサーバに、IPアドレスを問い合わせます。"
        },
        {
            stepName: "DNS：ルートネームサーバに問い合わせる",
            figure: img,
            description: "キャッシュDNSサーバにIPアドレスが無いと、キャッシュDNSサーバはルートネームサーバに問い合わせます。"
        }]
    },
    {
        stageName: "TCP",
        steps: [{
            stepName: "TCP：コネクション確立",
            figure: img,
            description: "TCPコネクションが確立されます。"
        }]
    },
    {
        stageName: "TLS",
        steps: [{
            stepName: "TLS：接続開始",
            figure: img,
            description: "クライアントがサーバーへ ClientHello を送信します。"
        }]
    },
    {
        stageName: "HTTP", steps: [{
            stepName: "HTTP：HTTPリクエスト",
            figure: img,
            description: "クライアントがサーバーへ HTTPリクエストを送信します。"
        }]
    },
    {
        stageName: "描画", steps: [{
            stepName: "描画：トップページが表示される",
            figure: img,
            description: "見たいページが表示されます。"
        }]
    }
];