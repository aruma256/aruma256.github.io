---
title: "自作 Web アプリの MCP サーバーに CIMD 非対応の Muse を接続するまで"
tags:
    - MCP
    - OAuth
toc: true
---

知人向けに運用している Web アプリがあり、Claude などの AI からも操作できるよう CIMD 方式の MCP サーバーを実装しています。  
ここに Meta の AI エージェント [Muse](https://muse.ai/) も接続しようとしたところ、そのままではつながらず一工夫必要だったので、記録を残します。

2026年12月時点の情報です。

## やったこと

Muse は現時点では CIMD に対応していないようなので、MCP サーバー側に Muse 用のクライアント情報（client id と redirect_uri）をハードコードし、事前登録しました。

- client id: 任意の文字列（今回は `muse`）
- redirect_uri: `https://agent.meta.ai/api/hatch/oauth/callback`

## CIMD 方式とは

MCP の認可は OAuth 2.1 をベースにしており、クライアント（Claude や Muse など）の情報を認可サーバーに登録する方式がいくつかあります。

そのひとつが CIMD（Client ID Metadata Documents）です。クライアント側が自身の情報を書いた JSON を公開しておき、その URL を client id として使います。認可サーバーはその URL から JSON を取得し、書かれている `redirect_uris` などをもとにリクエストを検証します。

似た方式に DCR（Dynamic Client Registration）もありますが、登録用のエンドポイントや登録された情報の管理が必要になるうえ、現在は[仕様で非推奨](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration)になっています。Claude が CIMD に対応していることもあり、私の MCP サーバーは CIMD だけに対応していました。

## Muse は CIMD 方式に非対応の模様

Muse が CIMD に対応しているという情報は、見つけられませんでした。ただ、カスタムコネクターの追加時にクライアント ID を指定できます。

![Muse の「カスタムコネクターを追加」画面。クライアントIDの入力欄と「追加」ボタンがある](/assets/2026/2026-12-23-muse-mcp-client-id/muse-client-id.webp)

CIMD では JSON の URL を client id として使うので、Muse の情報を書いた JSON があれば、その URL をここに入力することで接続できるのではと考えました。  
探してみると、それらしきファイル [https://platform.muse.ai/oauth/client-metadata.json](https://platform.muse.ai/oauth/client-metadata.json) が見つかったので、この URL を指定して接続を試みました。以下は中身の一部抜粋です。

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

しかし、Muse が実際に使う redirect_uri は `https://agent.meta.ai/api/hatch/oauth/callback` でした（Muse 自身に確認してもらいました）。  
これが `redirect_uris` に含まれていないため、検証で弾かれてしまいました。どうやら別の用途のファイルのようで、CIMD 方式での接続は諦めました。

## 対処：Muse のクライアント情報を事前登録する

そこで、Muse のクライアント情報を MCP サーバー側にハードコードし、事前登録することにしました。  
強引なようですが、 [MCP の仕様](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration)にも Pre-registration（事前登録）として載っている方式です。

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

client id からクライアント情報を取得する処理の先頭で、この一覧を先に確認します。

```go
func (s *Server) resolveClientMetadata(ctx context.Context, clientID string) (*ClientMetadata, error) {
	if meta, ok := staticClients[clientID]; ok {
		return meta, nil
	}
	// 以降は従来通り、clientID を URL とみなして CIMD を取得・検証する
	// ...
}
```

CIMD の client id は必ず https の URL なので、 `muse` のような文字列と衝突することはありません。その後の redirect_uri の検証や同意画面、PKCE などは、CIMD の場合と同じ処理です。

## 接続できた

事前登録の変更をデプロイした後、Muse とのチャットで MCP サーバーの URL を伝え、接続を依頼しました。クライアント ID には `muse` を入力しました。

![Muse とのチャット画面。client_id に muse を指定し、シークレットは空欄で進めるよう案内があり、「連携する」ボタンの後に「接続できたよ！」と表示されている。サービス名は伏せている](/assets/2026/2026-12-23-muse-mcp-client-id/muse-chat.webp)

無事に接続でき、Muse からも Web アプリを操作できるようになりました。

## さいごに

自作の MCP サーバーを Muse に対応させるなら、現状ではこの方法が手っ取り早いと思います。  
Muse が CIMD に対応したら、この事前登録は削除する予定です。
