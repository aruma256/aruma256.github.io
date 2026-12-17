---
title: 謎解き仲間向け Web アプリ「謎部」の開発・運用
summary: 謎解き仲間向けの身内 Web アプリを、本業で使うことになった Go + Connect RPC + TypeScript 構成の練習を兼ねて作成。今ではアクティブユーザー16人。
year: 2026
month: 4
tags: [Go, TypeScript, 16人が使用]
---

## どんなアプリか

「謎部」は、一緒に謎解きに行く仲間向けの身内 Web アプリです。

- 公演のチケットや立替の管理
- 前日・当日のリマインド
- 感想戦のための Discord チャンネルの作成と権限付与

などの機能があります。今では 16 人が登録して使っています。

<img class="framed" src="/assets/works/nazobu/tickets.webp" width="560" height="594" alt="謎部のチケット一覧画面。公演ごとに日付、価格、公演名、集合・開場・開演の時刻、定員、参加者（自分以外は黒塗り）が並んでいる" />

## 作った背景

本業で新しいサービスを立ち上げることになり、その構成が Go + Connect RPC（protobuf）+ TypeScript でした。その練習も兼ねて作ったのがこのアプリです。

## 動かし方と公開

アプリ本体は自宅サーバーで動かしていて、Discord 認証で仲間だけが入れるようにしています。ソースコードは [GitHub](https://github.com/aruma256/nazobu) で公開しています。
