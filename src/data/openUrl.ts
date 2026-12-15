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
            figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
            description: "キャッシュDNSサーバに、IPアドレスを問い合わせます。"
        },
        {
            stepName: "DNS：ルートネームサーバに問い合わせる",
            figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
            description: "キャッシュDNSサーバにIPアドレスが無いと、キャッシュDNSサーバはルートネームサーバに問い合わせます。"
        }]
    },
    {
        stageName: "TCP",
        steps: [{
            stepName: "TCP：コネクション確立",
            figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
            description: "TCPコネクションが確立されます。"
        }]
    },
    {
        stageName: "TLS",
        steps: [{
            stepName: "TLS：接続開始",
            figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
            description: "クライアントがサーバーへ ClientHello を送信します。"
        }]
    },
    {
        stageName: "HTTP", steps: [{
            stepName: "HTTP：HTTPリクエスト",
            figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
            description: "クライアントがサーバーへ HTTPリクエストを送信します。"
        }]
    },
    {
        stageName: "描画", steps: [{
            stepName: "描画：トップページが表示される",
            figure: "https://react.dev/images/docs/scientists/MK3eW3Am.jpg",
            description: "見たいページが表示されます。"
        }]
    }
];