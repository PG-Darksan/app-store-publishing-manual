/* ==========================================================================
   Store Manual Data — Part 2: Browser Extension Stores
   (Chrome Web Store / Microsoft Edge Add-ons / Firefox AMO — 2026年最新)
   ========================================================================== */
window.STORE_MANUAL_EXTS = [
  {
    id: "chrome-store",
    category: "ext",
    shortName: "Chrome Web Store",
    name: "Chrome Web Store（Chrome拡張機能）",
    tagClass: "tag-chrome",
    dotColor: "#1a73e8",
    feeBadge: "$5 (初回のみ)",
    badges: ["Manifest V3 完全必須", "単一目的原則", "リモートJS禁止"],
    summary:
      "世界最大のブラウザ拡張ストア。Manifest V3（MV3）完全移行済み。審査の核心は「単一目的（Single Purpose）」「最小権限の正当化」「リモートホストコードの完全禁止」の3点です。",
    quickFacts: [
      { label: "登録費", value: "$5（買い切り）" },
      { label: "審査目安", value: "1〜5営業日（広範権限は長め）" },
      { label: "パッケージ", value: "MV3 manifest.json 入り .zip" }
    ],
    stages: [
      {
        id: "account",
        label: "登録・パッケージ",
        heading: "1. Chrome Web Store デベロッパー登録（$5）＆ MV3 ZIP作成",
        intro:
          "Googleアカウントに2段階認証を有効化し、初回のみ $5 を支払えば最大20個の拡張機能を公開できます。公開用グループアカウントを使うとチーム運用や引き継ぎも安全です。",
        steps: [
          {
            title: "デベロッパーダッシュボードで $5 決済 ＆ メールアドレス確認",
            desc: "Chrome Web Store Developer Dashboard にログインして登録料 $5 を決済。アカウントタブで「連絡先メールアドレス」を認証しないとアイテムを公開できません。"
          },
          {
            title: "Manifest V3（`manifest_version: 3`）準拠の `.zip` を構築",
            desc: "**`manifest.json` がZIPのルート直下** に来るように圧縮します（フォルダごと圧縮して1階層深くなるとアップロードエラー）。Service Worker（`background.service_worker`）を使用し、外部CDNからの `<script>` 読み込みは一切排除します。"
          },
          {
            title: "権限は `activeTab` を優先し、`host_permissions` は最小限に",
            desc: "`<all_urls>` や `*://*/*`、`tabs`、`scripting` などの強い権限を含めると手動審査キューに入り日数が延びます。クリック時のみ動作するなら `activeTab` を使うのが最速通過の鉄則です。"
          }
        ],
        code: {
          title: "Chrome / Edge 共通 Manifest V3 (manifest.json) ＆ ZIP生成",
          content: `{
  "manifest_version": 3,
  "name": "Quick Spec Capture",
  "version": "1.0.0",
  "description": "選択したWebページの仕様表を1クリックでMarkdownに変換します。",
  "icons": { "16": "icons/16.png", "48": "icons/48.png", "128": "icons/128.png" },
  "action": { "default_popup": "popup.html" },
  "background": { "service_worker": "background.js", "type": "module" },
  "permissions": ["activeTab", "storage"],
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self'"
  }
}

# manifest.json がルート直下になるように ZIP を作成
cd dist && zip -r ../extension-mv3.zip . -x "*.DS_Store" "*.map"`
        },
        screen: {
          url: "https://chrome.google.com/webstore/devconsole/item/package",
          title: "Chrome Web Store Developer Dashboard — パッケージ ＆ 権限審査 (2026)",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#1a73e8"></span>CWS Console</div>
                <div class="ui-nav-item is-active">パッケージ</div>
                <div class="ui-nav-item">ストアの掲載情報</div>
                <div class="ui-nav-item">プライバシー</div>
                <div class="ui-nav-item">配信</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">パッケージと審査ステータス</h4>
                  <span class="ui-status-pill ui-pill-blue">Manifest V3 ✓</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">アップロード済み ZIP パッケージ</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-dropzone">
                    <span><strong>extension-mv3.zip</strong> (214 KB) · v1.0.0</span>
                    <span class="ui-status-pill ui-pill-ok">manifest.json OK</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">検出された権限（Privacyタブで理由入力が必須）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>activeTab（低リスク・自動審査寄り）</span><span class="ui-status-pill ui-pill-ok">推奨</span></li>
                    <li><span>storage（設定保存用）</span><span class="ui-status-pill ui-pill-ok">低リスク</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">トレーダー開示 ＆ アカウント認証</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">開発者プロファイル</span>
                    <span class="ui-field-val">2FA有効 · 登録料$5決済済 · 非トレーダー/トレーダー申告済</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "不要なソースマップ(.map)やテストファイルをZIPに含めない",
              body: "ZIP内に使っていないスクリプトや `eval()`・外部URL文字列が残っていると自動セキュリティチェックで警告・リジェクトされます。ビルド成果物だけをクリーンに圧縮してください。"
            },
            {
              id: "2",
              title: "権限ごとに「なぜ必要か」を具体記述",
              body: "使っていない権限を1つでも `manifest.json` に残すと「過剰な権限（Broad/Unused permissions）」で確実にリジェクトされます。提出前に必ず全権限のコード利用箇所を棚卸ししましょう。"
            },
            {
              id: "3",
              title: "ストア画像は 128×128 アイコンと 1280×800 スクショを用意",
              body: "必須アセットはストアアイコン（128×128px）、スクリーンショット（1280×800px または 640×400px・最低1枚）、小型プロモーションタイル（440×280px）です。"
            }
          ]
        }
      },
      {
        id: "privacy-billing",
        label: "プライバシー審査・課金",
        heading: "2. プライバシー実践・単一目的宣言 ＆ 外部課金連携",
        intro:
          "Chrome Web Storeで最もリジェクトが多いのが「プライバシー」タブの入力不備です。また Chrome Web Store 公式課金は廃止されているため、収益化は外部決済サービスで行います。",
        steps: [
          {
            title: "単一目的（Single Purpose）を1〜2文で明確に定義",
            desc: "「いろいろな便利機能」のような曖昧な表現はNG。「現在開いているWebページのHTMLテーブルをMarkdownへ変換・コピーする」のように単一の明確な目的を記載します。"
          },
          {
            title: "リモートコード不使用の宣誓 ＆ データ使用チェック",
            desc: "外部サーバーからJSコードを取得して実行する行為は厳禁（JSONデータの取得やAPI通信はOK）。ユーザーデータを扱う場合はデータ種別チェック＋プライバシーポリシーURLが必須です。"
          },
          {
            title: "拡張機能の課金は Stripe / ExtensionPay / Lemon Squeezy で実装",
            desc: "Chrome Web Storeはアプリストアと異なり外部決済への制限がなく、手数料も0%（決済代行手数料のみ）です。個人開発なら **ExtensionPay**（Stripeラッパー）や **Lemon Squeezy（ライセンスキー発行）** が最短で組み込めます。"
          }
        ],
        screen: {
          url: "https://chrome.google.com/webstore/devconsole/item/privacy",
          title: "Chrome Web Store — プライバシー実践 ＆ 権限の正当化入力画面",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#1a73e8"></span>CWS Console</div>
                <div class="ui-nav-item">パッケージ</div>
                <div class="ui-nav-item">ストアの掲載情報</div>
                <div class="ui-nav-item is-active">プライバシー</div>
                <div class="ui-nav-item">テスト手順</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">プライバシーに関する取り組み</h4>
                  <span class="ui-status-pill ui-pill-ok">入力完了</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">単一目的の説明（Single Purpose）</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">Purpose Description</span>
                    <span class="ui-field-val">Converts HTML tables on the active tab into clean Markdown on click.</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">権限の正当な理由（Permission Justification）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">activeTab / storage</span>
                    <span class="ui-field-val">activeTab reads DOM only after user click. storage saves export format locally.</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">リモートコードの使用</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>いいえ、リモートコードを使用していません ✓</span><span class="ui-status-pill ui-pill-ok">MV3準拠</span></li>
                    <li><span>外部課金（Stripe / ライセンスキー認証）</span><span class="ui-status-pill ui-pill-blue">ストア手数料 0%</span></li>
                  </ul>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "無関係な複数機能を詰め込むと「単一目的違反」",
              body: "「タブ整理＋広告ブロック＋スクリーンショット」のように目的が散らばる拡張はリジェクト対象です。機能同士が1つの明確なゴールに統合されている説明を書いてください。"
            },
            {
              id: "2",
              title: "正当化は「何のタイミングで何に使うか」を英語で簡潔に",
              body: "日本語でも提出できますが、英語で「ユーザー操作時のみ実行」「データはローカル完結」と明記すると審査官の理解が早く差し戻しを防げます。"
            },
            {
              id: "3",
              title: "「はい、リモートコードを使用」にチェックすると原則リジェクト",
              body: "Google Analyticsの外部タグ読込やCDNのJS読込はMV3で禁止されています。ライブラリはすべてローカルバンドルし、分析が必要なら Measurement Protocol API（fetch送信）を使います。"
            }
          ]
        }
      }
    ]
  },

  {
    id: "edge-addons",
    category: "ext",
    shortName: "Edge Add-ons",
    name: "Microsoft Edge Add-ons（Edge拡張機能）",
    tagClass: "tag-edge",
    dotColor: "#0078d4",
    feeBadge: "$0（完全無料）",
    badges: ["登録料完全無料", "Chrome ZIPそのまま流用可", "Edgeデバイス間同期"],
    summary:
      "Chromeと同じChromiumベースのため、Chrome Web Store向けに作ったManifest V3 `.zip` を原則そのまま無改変で提出可能！登録料は完全無料（$0）で、法人PC・WindowsユーザーへのリーチとEdgeアカウント同期の恩恵が大きいです。",
    quickFacts: [
      { label: "登録費", value: "$0（完全無料）" },
      { label: "審査目安", value: "通常 1〜7営業日" },
      { label: "互換性", value: "Chrome MV3 ZIP をそのまま利用可" }
    ],
    stages: [
      {
        id: "submit",
        label: "無料登録・Chrome流用申請",
        heading: "1. Partner Center 無料登録 ＆ Chrome MV3 ZIP のそのまま申請",
        intro:
          "Microsoft Store 開発者アカウントと同じ Partner Center から「Microsoft Edge」プログラムを無料で有効化できます。Chrome拡張を作ったら、同じZIPでEdge Add-onsにも必ず出しておきましょう。",
        steps: [
          {
            title: "Partner Center で「Microsoft Edge」プログラムに無料登録",
            desc: "Microsoftアカウントで Partner Center にサインインし、Microsoft Edge プログラムを有効化（$0・クレカ不要）。法人・個人どちらでも即登録できます。"
          },
          {
            title: "Chrome用 Manifest V3 `.zip` をそのままアップロード",
            desc: "`chrome.*` APIや `manifest_version: 3` はEdgeでも完全互換です。ただし `chrome.identity.getAuthToken()`（Googleアカウント専用）や `chrome://` 固定URLがある箇所だけは `edge://` フォールバックや OAuth `launchWebAuthFlow()` に切り替えます。"
          },
          {
            title: "審査メモ（Certification Notes）を丁寧に記入して提出",
            desc: "Edge Add-onsの審査では「拡張機能の具体的な動作確認手順（どのURLを開き、どのボタンを押すとどうなるか）」を Certification Notes に書くことで審査スピードが大幅に上がります。GitHub Actions からの自動公開（Edge Publish API v1.1）にも対応しています。"
          }
        ],
        code: {
          title: "Chrome / Edge 両対応の互換ポイント（OAuth & URL判定）",
          content: `// 1. chrome.identity.getAuthToken() はEdge非対応のため、
//    クロスブラウザでは launchWebAuthFlow() を使う
const redirectUrl = chrome.identity.getRedirectURL();

// 2. 内部ページ判定（chrome:// と edge:// の両方を除外）
function isRestrictedUrl(url = "") {
  return /^(chrome|edge|about|chrome-extension|extension):\\/\\//i.test(url);
}

// 3. Edge Publish API v1.1 でCIから自動更新も可能
//    Partner Center > Publish API から Client ID / API Key を発行`
        },
        screen: {
          url: "https://partner.microsoft.com/dashboard/microsoftedge/overview",
          title: "Microsoft Partner Center — Edge Add-ons 申請画面 (2026)",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0078d4"></span>Edge Add-ons</div>
                <div class="ui-nav-item is-ms is-active">パッケージ</div>
                <div class="ui-nav-item">可用性（公開範囲）</div>
                <div class="ui-nav-item">プロパティ</div>
                <div class="ui-nav-item">ストアの掲載情報</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">Edge 拡張機能 パッケージ提出</h4>
                  <span class="ui-status-pill ui-pill-ok">登録料 $0 · Chrome互換</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">パッケージアップロード（Chrome MV3 ZIPそのまま可）</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-dropzone">
                    <span><strong>extension-mv3.zip</strong>（Chrome版と同一ZIP）</span>
                    <span class="ui-status-pill ui-pill-ok">MV3検証OK ✓</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">テスト用メモ（Notes for certification）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">審査担当者向けテスト手順</span>
                    <span class="ui-field-val">1. Open any page with a table. 2. Click extension icon. 3. Click "Copy MD".</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">ストアアセット要件（Chromeとの違い）</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>ストアロゴ：300×300px PNG（Chromeは128px）</span><span class="ui-status-pill ui-pill-blue">要用意</span></li>
                    <li><span>スクリーンショット：1280×800px（Chromeと共通可）</span><span class="ui-status-pill ui-pill-ok">共通OK</span></li>
                  </ul>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "企業ユーザーはChrome Web StoreをブロックしてEdge公式のみ許可していることが多い",
              body: "「EdgeでもChrome Web Storeから入れられるから不要」と思われがちですが、日本の法人PCではEdge Add-onsのみ許可＋Microsoftアカウント同期が標準のため、Edge公式公開はビジネス層獲得に直結します。"
            },
            {
              id: "2",
              title: "説明文に「Chrome」と残したまま提出しない",
              body: "Chrome Web Storeの説明文をコピペして「Chromeのツールバーから〜」と書いたままだと、メタデータ不備で差し戻されることがあります。「Microsoft Edge」または「ブラウザ」へ書き換えましょう。"
            },
            {
              id: "3",
              title: "ロゴサイズ 300×300px だけ別途書き出しておく",
              body: "Chromeは128×128pxですが、Edge Add-onsは 300×300px（または128×128pxのロゴ＋440×280pxプロモタイル）を要求します。元のSVG/高解像度PNGから300px版を作っておくとスムーズです。"
            }
          ]
        }
      }
    ]
  },

  {
    id: "firefox-amo",
    category: "ext",
    shortName: "Firefox AMO",
    name: "Firefox Add-ons / AMO（addons.mozilla.org）",
    tagClass: "tag-firefox",
    dotColor: "#e66000",
    feeBadge: "$0（完全無料）",
    badges: ["gecko.id 必須 (MV3)", "ソースコード提出義務", "web-ext 自動検証"],
    summary:
      "登録料無料（$0）で、一般公開（Listed）と自己配布向け署名のみ（Unlisted）を選べます。Chromeからの移植では **MV3での `gecko.id` 必須化** と **ビルド済みコードの元ソース提出義務** が最大の注意点です。",
    quickFacts: [
      { label: "登録費", value: "$0（完全無料）" },
      { label: "審査目安", value: "自動署名 数分〜 / 手動数日" },
      { label: "重要ツール", value: "npx web-ext lint & sign" }
    ],
    stages: [
      {
        id: "manifest-lint",
        label: "gecko.id ＆ web-ext",
        heading: "1. Firefox固有 Manifest V3 設定（gecko.id）＆ `web-ext` 検証",
        intro:
          "FirefoxのManifest V3はChromeと細部が異なります。特に **AMOはMV3拡張へ自動でIDを割り当てない** ため、`browser_specific_settings.gecko.id` の明記が絶対に必要です。",
        steps: [
          {
            title: "AMO Developer Hub に無料登録（Mozillaアカウント＋2FA）",
            desc: "addons.mozilla.org の Add-on Developer Hub にサインインし、2段階認証を有効化します。登録料は完全無料です。"
          },
          {
            title: "`manifest.json` に `browser_specific_settings.gecko.id` を追加",
            desc: "メールアドレス形式（例: `myapp@example.com`）またはUUID形式で固有IDを宣言します。またバックグラウンド処理は、Firefox互換性を高めるため `background.scripts`（イベントページ）を使うか、対応バージョンの `strict_min_version` を明示します。"
          },
          {
            title: "`npx web-ext lint` で提出前に自動リントチェック",
            desc: "Mozilla公式CLIの `web-ext lint` を実行すれば、禁止された `innerHTML` の動的代入・マニフェスト構文エラー・未対応APIをアップロード前にすべて検出できます。"
          }
        ],
        code: {
          title: "Firefox MV3 必須マニフェスト追記 ＆ web-ext lint / sign コマンド",
          content: `{
  "manifest_version": 3,
  "name": "Quick Spec Capture",
  "version": "1.0.0",
  "browser_specific_settings": {
    "gecko": {
      "id": "quick-spec-capture@example.com",
      "strict_min_version": "121.0"
    }
  },
  "background": {
    "scripts": ["background.js"]
  },
  "permissions": ["activeTab", "storage"]
}

# 1. 提出前チェック（エラー0・警告を確認）
npx web-ext lint --source-dir ./dist-firefox

# 2. パッケージZIP生成
npx web-ext build --source-dir ./dist-firefox --artifacts-dir ./web-ext-artifacts

# 3. APIキーで署名＆自動提出（CI/CD連携）
npx web-ext sign --channel=listed --api-key=$AMO_JWT_ISSUER --api-secret=$AMO_JWT_SECRET`
        },
        screen: {
          url: "https://addons.mozilla.org/developers/addon/submit/distribution",
          title: "Firefox Add-on Developer Hub — 配布方式選択 ＆ 自動バリデーション (2026)",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#e66000"></span>AMO Hub</div>
                <div class="ui-nav-item is-amo is-active">新規アドオン提出</div>
                <div class="ui-nav-item">バージョン管理</div>
                <div class="ui-nav-item">APIキー管理</div>
                <div class="ui-nav-item">統計</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">配布方法の選択 ＆ XPI/ZIP検証</h4>
                  <span class="ui-status-pill ui-pill-ok">登録料 $0</span>
                </div>
                <div class="ui-grid-2">
                  <div class="ui-block" data-spot="1">
                    <div class="ui-block-head">
                      <span class="ui-block-title">On this site (Listed)</span>
                      <span class="spot-pin">1</span>
                    </div>
                    <div class="ui-field"><span class="ui-field-label">AMO公開ストアに掲載</span><span class="ui-field-val">検索掲載・自動更新対応</span></div>
                  </div>
                  <div class="ui-block" data-spot="2">
                    <div class="ui-block-head">
                      <span class="ui-block-title">On your own (Unlisted)</span>
                      <span class="spot-pin">2</span>
                    </div>
                    <div class="ui-field"><span class="ui-field-label">自社配布用 .xpi 署名</span><span class="ui-field-val">社内ツール・限定配布向け</span></div>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">AMO 自動バリデータ結果</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>browser_specific_settings.gecko.id</span><span class="ui-status-pill ui-pill-ok">検出済 ✓</span></li>
                    <li><span>innerHTML / eval セキュリティ警告</span><span class="ui-status-pill ui-pill-ok">0 errors</span></li>
                  </ul>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "一般ユーザー向けは「On this site (Listed)」を選択",
              body: "addons.mozilla.org の検索結果に表示され、Firefoxの自動アップデート機構もMozilla側がホスティングしてくれます。"
            },
            {
              id: "2",
              title: "社内ツール・ベータ配布は「On your own (Unlisted)」が超便利",
              body: "Firefoxは未署名拡張の通常インストールを禁止していますが、Unlistedで署名済み `.xpi` を取得すれば自社サイトや社内ポータルから安全に配布できます。"
            },
            {
              id: "3",
              title: "Chrome版と1つのコードベースでビルド出力を分けるのが定石",
              body: "Vite / Webpack / WXT / Plasmo などのビルド時に、`dist-chrome/manifest.json` と `dist-firefox/manifest.json`（`gecko.id`付き）を自動生成する構成にしておくと3ブラウザ同時リリースが1コマンドで終わります。"
            }
          ]
        }
      },
      {
        id: "source-review",
        label: "ソースコード提出・審査",
        heading: "2. ソースコード提出義務（最重要）＆ 審査突破のポイント",
        intro:
          "Chrome/EdgeにはないFirefox AMO最大の独自ルールが **ソースコード提出義務** です。TypeScript・React・Vite・Webpack等でトランスパイル・圧縮（minify）している場合、元のソース一式とビルド手順の提出が必須になります。",
        steps: [
          {
            title: "圧縮・トランスパイルしている場合は「Yes」を選びソースZIPを添付",
            desc: "提出ウィザードで「Do You Need to Submit Source Code?」と聞かれます。バンドラやminifyを使っているのに「No」を選ぶと人間レビューで即リジェクトされます。`node_modules` や `.git` を除いた元ソースZIPを添付しましょう。"
          },
          {
            title: "再現可能なビルド手順（Nodeバージョン・コマンド）を明記",
            desc: "MozillaのレビュアーがLinux環境でソースから再ビルドし、提出ZIPと中身が一致するか確認します。`Node.js v22.x / npm ci && npm run build:firefox` と出力先パスを `README_BUILD.md` と審査メモに明記します。"
          },
          {
            title: "`innerHTML` の代わりに `textContent` / DOM API を使う",
            desc: "Firefoxの審査はXSS対策が非常に厳格です。外部データや変数を `innerHTML` に流し込むコードは自動警告・手動差し戻しの定番なので、`document.createElement` と `textContent` で安全にDOM構築してください。"
          }
        ],
        screen: {
          url: "https://addons.mozilla.org/developers/addon/submit/source",
          title: "Firefox AMO — ソースコード提出 ＆ ビルド再現手順画面",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#e66000"></span>AMO Submit</div>
                <div class="ui-nav-item">1. 配布選択</div>
                <div class="ui-nav-item">2. パッケージ検証</div>
                <div class="ui-nav-item is-amo is-active">3. ソース提出</div>
                <div class="ui-nav-item">4. 掲載情報</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">Do You Need to Submit Source Code?</h4>
                  <span class="ui-status-pill ui-pill-warn">TS / Vite / Minify時は必須</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">元ソースコードアーカイブ (.zip)</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-dropzone">
                    <span><strong>source-code-v1.0.0.zip</strong>（node_modules除外）</span>
                    <span class="ui-status-pill ui-pill-ok">添付済 ✓</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">Notes for Reviewers（ビルド再現手順）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">Build Instructions</span>
                    <span class="ui-field-val">OS: Ubuntu 24.04 / Node 22.x · Run: npm ci &amp;&amp; npm run build:firefox → dist-firefox/</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">データ収集 ＆ 権限の透明性</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>難読化（Obfuscation）なし・可読ビルド</span><span class="ui-status-pill ui-pill-ok">準拠</span></li>
                    <li><span>プライバシーポリシー設定（通信がある場合）</span><span class="ui-status-pill ui-pill-ok">設定済</span></li>
                  </ul>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "素のVanilla JS（未圧縮）ならソース提出不要で最速通過",
              body: "小〜中規模の拡張機能であれば、あえて難読化・圧縮せずに読みやすいES Modulesのまま提出すると「ソース提出不要」となり、自動審査で数分で署名完了することもあります。"
            },
            {
              id: "2",
              title: "lockファイル（package-lock.json）を必ず同梱する",
              body: "レビュアー環境で依存パッケージのバージョンが変わってビルド結果が食い違うのを防ぐため、`package-lock.json` と正確なNodeバージョン指定を必ず含めてください。"
            },
            {
              id: "3",
              title: "コードの意図的な難読化（Obfuscator）は全面禁止",
              body: "通常のMinify（Terser/esbuild）は元ソース提出で許可されますが、暗号化・制御フロー平坦化などの意図的な難読化はMozillaポリシー違反で即却下されます。"
            }
          ]
        }
      }
    ]
  }
];
