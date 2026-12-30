# yondemiteのアーキテクチャガイド

**ヘキサゴナルアーキテクチャ（ポートとアダプター）を基盤とする。** 外部との境界はApplicationが定め、内部の依存方向はオニオンアーキテクチャに従ってApplicationからDomainへ向ける。Domainには関数型ドメインモデリングを採用する。

業務ルールを型と純粋関数で表し、TanStack Startの入口から独立してテストできるようにする。[開発の進め方](development-workflow.md)に沿って、設計原則を学べて実装にも具体的な利点がある仕組みを選ぶ。共通化のためだけの抽象化や機械的な型変換は避ける。

判断の背景は[外部との境界・依存方向・参照経路](adr/0001-architecture.md)、[関数型ドメインモデリング](adr/0002-functional-domain-modeling.md)を参照する。業務用語は[用語集](../GLOSSARY.md)に従う。

- **必須** は必ず守る。
- **原則** は例外の理由を説明できる場合に限り変更できる。
- **推奨** は迷ったときの判断基準とする。

## 記録の作成で見るポートとアダプター

DomainとApplicationを合わせて **Application Core** と呼ぶ。ポートは内側が定める操作の契約で、アダプターがその契約と外部技術をつなぐ。

| 役割 | 記録を作成する場合 | 配置例 |
| --- | --- | --- |
| 入力アダプター（Driving Adapter） | Webからの要求を受け、認証済みの本人と入力をユースケースに渡す | `-functions/create-record.functions.ts` |
| 入力ポート（Input Port） | 記録を作成する操作の引数と戻り値。ユースケースの関数シグネチャが契約を兼ねる | `application/create-record.ts` |
| Domain | 記録の成立条件を判定し、結果を返す | `domain/record.ts` |
| 出力ポート（Output Port） | 作成した記録の保存を依頼する関数の型 | `application/record-repository.ts` |
| 出力アダプター（Driven Adapter） | 保存関数をDrizzleとD1で実装する | `infrastructure/record-repository.server.ts` |

Server Functionは依存を組み立てる場所（Composition Root）も兼ねる。記録の作成には保存関数を渡す。ユースケースのテストでは、同じ契約を満たすテスト用の関数を渡せばDBは不要になる。

`routes/` の近くにあるServer Functionを `features/records/functions/` へ移しても、入力アダプターという役割は変わらない。ポートごとに専用ディレクトリや追加のinterfaceを用意する必要はない。

## 処理の経路を選ぶ

軽量なCQRSを採用し、同じDBを使いながら更新と単純な参照で経路を分ける。次の表は実行時の呼び出し順を示す。

| 目的 | 呼び出し順 |
| --- | --- |
| 記録の作成・編集・削除 | UI → Server Function → ユースケース → 必要なDomainの関数や注入されたRepositoryの操作 |
| URLから記事情報を取得 | Server Function → ユースケース → 注入された外部サービスの取得関数 |
| ホームに最近の記録を表示 | loader → Server Function → 読み取り専用Query → 表示に必要なデータ |

**必須**　更新は単純な削除も含めてユースケースを通す。Server Functionは認証済みユーザーのIDと検証済みの入力を渡し、必要な実装を組み立てる。更新用Repositoryを直接操作しない。

**原則**　一覧や検索のQueryはDrizzleで必要な項目だけを取得し、用途別の読み取りモデルを返す。Domain全体の復元は不要。読み取りモデルを更新用のDomainとして流用しない。記事情報の取得のように独立した業務操作や判断を伴う場合は、読み取りでもユースケースを通す。

**必須**　閲覧権限や公開範囲をサーバー側で適用する。例えば公開した記録に非公開の追記があっても、公開画面やリンクのプレビュー用の応答にその追記を含めない。

## コードの依存方向

実行時にはユースケースが保存関数を呼び出す。コード上ではInfrastructureがApplicationの定めた出力ポートに依存する。これが保存処理における依存性逆転になる。

以下の矢印は記録作成時のコード上の依存先を示す。

```mermaid
flowchart LR
    SF["Server Function"] --> UC
    SF --> DB["保存関数の実装"]
    subgraph Core["Application Core"]
        UC["Application のユースケース"] --> D["Domain"]
        UC --> P["保存関数の型"]
        P --> D
    end
    DB --> P
```

以下は必須の境界とする。

| 責務 | 利用するもの | 制約 |
| --- | --- | --- |
| Domain | 業務の型、純粋関数、汎用の型や関数 | 他レイヤー、React、TanStack、DB、外部入出力に依存しない。時刻などは値で受け取る |
| Application | Domain、外部操作の契約 | Infrastructureの実装やフレームワークをimportしない |
| Infrastructure | Applicationの契約、Domain、DB、外部通信 | 業務上の判断を引き受けない |
| Server Functions | Application、Infrastructure、認証、入力検証 | 具体的な実装の注入と単純なQueryの呼び出しを許可する |
| 画面、Hooks、loader | Server Functions、表示用の型や純粋関数 | ユースケースやDB実装を直接呼ばない |

Repositoryや外部サービスの契約は関数単位の型として定義する。関連する契約はまとめ、ユースケースには入力と依存を別々の引数で渡す。ブラウザ拡張機能やネイティブアプリ用のHTTP APIが必要になったら、Server Routesから同じユースケースを呼び出す。

## ファイルの置き場所

**原則**　利用範囲が最も狭い場所から始める。画面固有の処理はルート内かその隣に置き、同じ親ルート内で共有する場合は親の近くに置く。異なるルート群で使う機能固有のコードは対応するfeatureへ移す。配置を変えても依存方向は変わらない。

以下は配置例。必要になったファイルだけ作る。

```text
src/
  routes/
    index.tsx
    -components/record-form.tsx
    -functions/create-record.functions.ts
  features/records/
    domain/record.ts
    application/create-record.ts
    application/record-repository.ts
    infrastructure/record-repository.server.ts
    infrastructure/queries/get-record-list.server.ts
    functions/get-record.functions.ts
    components/record-card.tsx
    hooks/
  db/
  shared/
    brand.ts
    result.ts
  components/ui/
  hooks/
```

- featureは業務上の概念で分ける。まず記録から始め、独立した責務が見えてから分割する。用語ごとに機械的に分けない。
- ルート生成から除外するファイルやフォルダには `-` を付ける。ルート固有のHooksも `-hooks/` に置ける。
- `createServerFn` の定義は `*.functions.ts`、DBアクセスなどのサーバー専用実装は `*.server.ts` に置く。DomainとApplicationは通常の `.ts` とする。
- 業務知識を持たない共通UIやHooksは `components/ui/` と `hooks/` に置く。`shared/` はDomainからも使える汎用の型や関数に限り、featuresやroutesに依存させない。
- `src/` 内のプロジェクトコードは `#/` から直接importする。循環依存は禁止。他のfeatureからは公開した型や操作だけを使い、Repository実装などの内部には依存しない。再エクスポートを集めた `index.ts` は原則作らない。

参考：[TanStack Routerのファイル命名](https://tanstack.com/router/latest/docs/routing/file-naming-conventions)・[Server Functions](https://tanstack.com/start/latest/docs/framework/react/guide/server-functions)

## 型、検証、失敗の扱い

Functional Core, Imperative Shellの考え方に沿って、副作用と業務判断を分ける。例えば記録の編集では、Applicationが既存の記録を取得し、Domainの純粋関数で編集の可否と変更後の状態を求め、成功した場合にだけ保存を依頼する。

- **必須**　Server Functionsで外部入力の構造を検証し、Domainで記録の成立条件などの業務ルールを検証する。操作権限は認証済みの本人と操作対象に基づいてユースケースで確認し、業務上の判断はDomainに委ねる。
- **原則**　意味を取り違えやすいIDなどはBranded Typeで区別する。不正な状態は判別可能なユニオン型などで表現できなくする。値や配列は読み取り専用とし、変更後の値を返す。
- **原則**　RepositoryはDBからDomainを復元するときにも生成関数で検証する。新規作成と復元で条件が異なる場合は復元専用の関数を用意する。未検証の値を型アサーションで検証済みと扱わない。
- **原則**　業務上想定する失敗は自作のResult型、予期しないDB障害や実装不備は例外で扱う。DomainのエラーはApplicationでも利用できる。外部に返す情報を入口で選び、ユーザー向けの文言はUIで決める。
- **推奨**　標準機能から始める。技術基盤への依存を持ち込まない汎用ライブラリは、導入の利点を説明できる場合に利用する。

## テストとレビュー

**原則**　Vitestのテストは対象の隣に `*.test.ts` として置く。複数機能を横断するE2Eは別にまとめる。

| 対象 | 確認すること |
| --- | --- |
| Domain | 純粋関数の振る舞いをモックなしで確認する |
| Application | 外部操作の関数を差し替え、処理の順序や失敗時の振る舞いを確認する |
| Infrastructure | テスト用DBなどで保存、復元、取得条件を確認する |
| Server Functions | 必要に応じて認証、入力検証、依存の接続を結合テストで確認する |
| UI | 主要なユーザー操作と表示をE2Eで確認する。コンポーネント単体のテストは原則設けない |

**推奨**　型テストは共通のBrand型やResult型、複雑な状態遷移などに絞る。個々の値オブジェクトで同じ保証を繰り返さない。専用ライブラリは当面追加しない。

**原則**　依存制約は既存のBiomeで検出できるものから自動化する。現状は相対importや循環依存などを検査している。レイヤー間の依存方向、関数の用途、公開範囲はレビューでも確認する。専用ツールは不足が明確になってから検討する。
