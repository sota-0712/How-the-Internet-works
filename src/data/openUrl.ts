import dnsAskCache from '../assets/figures/open-url/peers/dns-ask-cache.svg'
import dnsAskRoot from '../assets/figures/open-url/peers/dns-ask-root.svg'
import tcpHandshake from '../assets/figures/open-url/peers/tcp-handshake.svg'
import tlsClientHello from '../assets/figures/open-url/peers/tls-client-hello.svg'
import httpRequest from '../assets/figures/open-url/peers/http-request.svg'
import renderPage from '../assets/figures/open-url/peers/render-page.svg'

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
            figure: dnsAskCache,
            description: "キャッシュDNSサーバに、IPアドレスを問い合わせます。"
        },
        {
            stepName: "DNS：ルートネームサーバに問い合わせる",
            figure: dnsAskRoot,
            description: "キャッシュDNSサーバにIPアドレスが無いと、キャッシュDNSサーバはルートネームサーバに問い合わせます。"
        }]
    },
    {
        stageName: "TCP",
        steps: [{
            stepName: "TCP：コネクション確立",
            figure: tcpHandshake,
            description: "TCPコネクションが確立されます。"
        }]
    },
    {
        stageName: "TLS",
        steps: [{
            stepName: "TLS：接続開始",
            figure: tlsClientHello,
            description: "クライアントがサーバーへ ClientHello を送信します。"
        }]
    },
    {
        stageName: "HTTP", steps: [{
            stepName: "HTTP：HTTPリクエスト",
            figure: httpRequest,
            description: "クライアントがサーバーへ HTTPリクエストを送信します。"
        }]
    },
    {
        stageName: "描画", steps: [{
            stepName: "描画：トップページが表示される",
            figure: renderPage,
            description: "見たいページが表示されます。"
        }]
    }
];