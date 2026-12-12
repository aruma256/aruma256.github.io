---
title: VRChat 向けギミックの開発・配布
summary: 権限管理ギミック UdonPermission などを BOOTH で配布
year: 2023
link: https://aruma256.booth.pm/
---

VRChat のワールドやアバターを作る人向けに、ギミックを作って BOOTH で配布しています。

## UdonPermission

イベント用ワールドで「運営だけが持てるオブジェクト」「権限のある人にだけ見える壁」などを、プログラミングなしで作れるギミックです。UdonSharp（C#）で実装し、Prefab をシーンに置いて対象を登録するだけで使えるようにしました。

無料版と PRO 版（500 円）があり、PRO 版にはパスワード入力やエリアへの出入りで権限を付与する UI などを同梱しています。機能ごとに動作確認用のブースを並べたテストワールドを用意し、VRChat の SDK 更新にも追従しています。

[UdonPermission を BOOTH で見る](https://booth.pm/ja/items/5421397)

## ほかのギミック

- [Udon防音室](https://aruma256.booth.pm/items/5286340)：UdonSharp で作ったワールド用のギミック
- [床貫通対策コライダー](https://aruma256.booth.pm/items/4724758)：Unity の仕組みを使ったアバター用のギミック
