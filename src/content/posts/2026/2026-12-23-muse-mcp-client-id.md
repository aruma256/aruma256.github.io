---
title: "CIMD 方式の自作 MCP サーバに、Meta の Muse を接続する"
tags:
    - MCP
    - OAuth
toc: true
---

知人向けの Web サービスに MCP サーバを実装し、Claude などの AI から操作できるようにしています。  
これに Meta の AI エージェント [Muse](https://muse.ai/) も接続しようとしたところ、一工夫必要だったので記録を残します。

2026年12月時点の情報です。

## 結論

Muse は CIMD に対応していないようなので、MCP サーバ側に Muse 用の client id を事前登録（ハードコード）しました。

- client id: 任意の文字列（今回は `muse`）
- redirect_uri: `https://agent.meta.ai/api/hatch/oauth/callback`

## CIMD 方式とは

MCP の認可は OAuth 2.1 ベースで、クライアント（Claude や Muse）を認可サーバに認識させる方法がいくつかあります。

そのひとつが CIMD（Client ID Metadata Documents）です。クライアントは自身の情報を書いた JSON を公開しておき、その URL を client id として使います。認可サーバは URL から JSON を取得し、 `redirect_uris` などを検証します。  
クライアントを登録・保存する仕組みが不要なので、私の MCP サーバはこの方式だけに対応していました。Claude はこれで接続できています。

## Muse の CIMD らしきファイルは使えなかった

Muse には、カスタムコネクターの追加時にクライアント ID を入力する欄があります。

![Muse の「カスタムコネクターを追加」画面。クライアントIDの入力欄と「追加」ボタンがある](/assets/2026/2026-12-23-muse-mcp-client-id/muse-client-id.webp)

ここに CIMD の URL を入力すれば、CIMD 方式で接続できるのではと考えました。  
探してみると、それらしきファイル [https://platform.muse.ai/oauth/client-metadata.json](https://platform.muse.ai/oauth/client-metadata.json) が見つかりました（一部抜粋）。

```json
{
  "client_id": "https://platform.muse.ai/oauth/client-metadata.json",
  "client_name": "Muse",
  "redirect_uris": [
    "https://platform.muse.ai/oauth/credential-test/callback"
  ],
  "token_endpoint_auth_method": "none"
}
```

しかし、Muse が実際に使う redirect_uri は `https://agent.meta.ai/api/hatch/oauth/callback` です（Muse 自身に確認してもらいました）。  
これが `redirect_uris` に含まれていないため、検証で弾かれてしまいます。どうやら別の用途のファイルのようです。

## 対処：client id を事前登録する

そこで、認可サーバ側に Muse の情報を直接持たせることにしました。  
強引なようですが、 [MCP の仕様](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration)にも Pre-registration として載っている方法です。

```go
// CIMD に対応していないクライアントの事前登録
var staticClients = map[string]*ClientMetadata{
	"muse": {
		ClientID:     "muse",
		ClientName:   "Muse (Meta)",
		ClientURI:    "https://muse.ai/",
		RedirectURIs: []string{"https://agent.meta.ai/api/hatch/oauth/callback"},
	},
}
```

client id を解決する処理の先頭で、これを参照します。

```go
func (s *Server) resolveClientMetadata(ctx context.Context, clientID string) (*ClientMetadata, error) {
	if meta, ok := staticClients[clientID]; ok {
		return meta, nil
	}
	// 以降は従来通り、clientID を URL とみなして CIMD を取得・検証する
	// ...
}
```

CIMD の client id は https の URL なので、 `muse` のような文字列と衝突することはありません。redirect_uri の検証や同意画面、PKCE といった以降の処理は、CIMD の場合と共通です。

## 接続できた

デプロイ後、Muse に MCP サーバの URL を伝えて接続を依頼しました。クライアント ID には `muse` を入力し、シークレットは空欄です。

![Muse とのチャット画面。client_id に muse を指定し、シークレットは空欄で進めるよう案内があり、「連携する」ボタンの後に「接続できたよ！」と表示されている。サービス名は伏せている](/assets/2026/2026-12-23-muse-mcp-client-id/muse-chat.webp)

無事に接続でき、Muse からも操作できるようになりました。

## さいごに

CIMD に対応していないクライアントでも、client id を指定でき、redirect_uri がわかれば、十数行の追加で接続できました。  
Muse が CIMD に対応したら、この事前登録は消そうと思います。
