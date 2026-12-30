# 外部との境界にヘキサゴナルアーキテクチャを採用し、依存をDomainに向ける

[ヘキサゴナルアーキテクチャ（Ports and Adapters）](https://alistair.cockburn.us/hexagonal-architecture/)を基盤とし、ApplicationとDomainを合わせてアプリケーションの内側（Application Core）とする。内側の依存方向は[オニオンアーキテクチャ](https://jeffreypalermo.com/2008/07/the-onion-architecture-part-1/)に従い、ApplicationからDomainへ向ける。外部の技術を使わずに業務処理をテストできる構成を通じて、依存性逆転を実践する。

## 境界をどこに置くか

TanStack StartのServer Functionsにユースケースを含めるとファイル数は減る。一方、Webからの呼び出しと業務処理を分けておけば、将来ブラウザ拡張機能やネイティブアプリ向けのServer Routesを追加しても、認証や通信形式が異なる入口から同じユースケースを呼べる。

そこで、Applicationが提供する操作と、外部に要求する操作の両方をポートとして定義する。Server Functionsは入力側のアダプターとして、認証や入力検証に加え、ユースケースが使う具体的な実装を組み立てる。DBや外部サービスを扱う出力側のアダプターは、テスト時に関数単位で差し替えられる。[ADR 0002](0002-functional-domain-modeling.md)に契約の置き場所と粒度を記す。

## 単純な参照は経路を分ける

更新はすべてユースケースを通す。一覧や検索でも記録全体を復元すると、表示に不要な情報まで取得する場合がある。そこで同じDBを使う軽量なCQRSを採用し、単純な参照に限ってServer Functionsから読み取り専用Queryを直接呼び出せるようにする。どちらの経路でも閲覧権限と公開範囲を守る。

具体的な依存方向とコードの配置は[アーキテクチャガイド](../architecture.md)に従う。
