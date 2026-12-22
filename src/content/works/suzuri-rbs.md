---
title: SUZURI に RBS を導入・推進
summary: nil エラーの多かった Rails アプリに型検査（RBS + Steep）を段階的に導入。型定義の共有リポジトリ ruby/gem_rbs_collection にも 7 件コントリビュート。
year: 2025
month: 3
tags: [仕事, Ruby, RBS, OSSコントリビュート]
linkCard:
  title: ruby/gem_rbs_collection に初めてコントリビュートするまで
  url: https://aruma256.dev/posts/2025-12-11-gem-rbs-collection-contribution
---

## なぜ始めたか

SUZURI の Rails アプリでは、`nil` が来ることを想定していない箇所へ `nil` が混入することによるエラーがたびたび起きていました。型の情報があれば事前に気づけるものも多いと考え、型検査の導入を始めました。

また、当時は AI がコードを書く割合が大きくなり始めた頃であり、ガードレールのひとつとして役立てるという目的もありました。

## 進め方

コード量や型検査のエラー数を考慮し「まずはゆるく始めて少しずつ厳しくしていく」方針とし、計画を立てて段階的に進めました。

コードコメントで型定義を書ける [rbs-inline](https://github.com/soutaro/rbs-inline) で特に重要度の高い部分から型情報を付け始め、早期から

- CI に [Steep](https://github.com/soutaro/steep) による型検査を追加し、型情報を活用した実装不備の検知
- エディタ上で型情報による補助が働くよう整備し、開発体験の向上

を提供することで、チームに型のメリットを体感してもらいつつ定着を図りました。

また、チームメンバーが型定義のメンテナンスを続けられるように、ノウハウや参考になる情報を Claude Code の Skill にまとめて共有しました。

最終的には 140 本を超える型関連 PR をマージし、実装不備や考慮漏れの検知として使える状態を実現しました。

## OSS への貢献

gem に同梱されていない型定義は、コミュニティで管理されている [ruby/gem_rbs_collection](https://github.com/ruby/gem_rbs_collection) から取り込みます。導入を進める中で型定義の不足や誤りを見つけたときは、手元で直すだけでなく本家にも PR を送りました。これまでに 7 件がマージされました。

- [graphql: Add types for GraphQL::ExecutionError#initialize #871](https://github.com/ruby/gem_rbs_collection/pull/871)
- [rqrcode: Fix type definition for RQRCode::QRCode#initialize #887](https://github.com/ruby/gem_rbs_collection/pull/887)
- [graphql: Add GraphQL::Schema::Resolver.null method signature #933](https://github.com/ruby/gem_rbs_collection/pull/933)
- [actionpack: fix url_helpers to return includable module type #977](https://github.com/ruby/gem_rbs_collection/pull/977)
- [graphql: Add 'as' option to `argument` method signature #981](https://github.com/ruby/gem_rbs_collection/pull/981)
- [signet: Add Signet::OAuth2::Client#initialize #992](https://github.com/ruby/gem_rbs_collection/pull/992)
- [graphql: Add `Enum.values` and `EnumValue#value` method signatures #1000](https://github.com/ruby/gem_rbs_collection/pull/1000)

最初のコントリビュートまでの流れは以下のブログに書いています。
