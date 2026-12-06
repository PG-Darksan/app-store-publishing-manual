/* ==========================================================================
   Store Matrix, Rejection Cases Encyclopedia (18 Real Cases + Appeal Templates),
   and Pre-Submission Checklist Data (2026 Edition)
   ========================================================================== */

window.STORE_MATRIX = [
  {
    id: "google-play",
    category: "app",
    name: "Google Play",
    platform: "Android",
    dot: "#0f9d58",
    fee: "$25（初回のみ）",
    feeFree: false,
    reviewTime: "初回 3〜7日 / 更新 1〜2日",
    packageFmt: ".aab 必須 + Play App Signing",
    minReq: "Android 16 (API 36) / Billing v8+",
    commission: "15%（年100万ドルまで）※日本MSCA対応あり",
    special: "個人は12人×14日連続クローズドテスト必須（法人は免除）"
  },
  {
    id: "app-store",
    category: "app",
    name: "App Store",
    platform: "iOS / iPadOS / macOS",
    dot: "#1d1d1f",
    fee: "$99 / 年",
    feeFree: false,
    reviewTime: "通常 24〜48時間（手動厳格）",
    packageFmt: ".ipa (Xcode Archive) + PrivacyInfo",
    minReq: "Xcode 26 / iOS 26 SDK（最小ターゲットiOS 13+）",
    commission: "15%（Small Business）/ 標準30% ※日本MSCA対応あり",
    special: "Sign in with Apple併設義務・アカウント削除・StoreKit 2復元ボタン必須"
  },
  {
    id: "microsoft-store",
    category: "app",
    name: "Microsoft Store",
    platform: "Windows 10 / 11",
    dot: "#0067b8",
    fee: "$0（個人・法人とも無料）",
    feeFree: true,
    reviewTime: "通常 1〜3営業日",
    packageFmt: "MSIX（自動署名）/ .exe / .msi / PWA",
    minReq: "WACK事前認定合格 / MSIX 4桁目 .0 固定",
    commission: "独自課金 0%（非ゲーム100%還元）/ Store 15%・ゲーム12%",
    special: "個人(2025/9)・法人(2026/5)とも登録無料化！MSIXならEV証明書不要"
  },
  {
    id: "chrome-store",
    category: "ext",
    name: "Chrome Web Store",
    platform: "Google Chrome（拡張）",
    dot: "#1a73e8",
    fee: "$5（初回のみ・最大20個）",
    feeFree: false,
    reviewTime: "1〜5営業日",
    packageFmt: "Manifest V3 (.zip ルート直下)",
    minReq: "MV3必須 / リモートコード完全禁止",
    commission: "ストア手数料 0%（Stripe / ExtensionPay等）",
    special: "単一目的（Single Purpose）と最小権限の正当化入力が必須"
  },
  {
    id: "edge-addons",
    category: "ext",
    name: "Microsoft Edge Add-ons",
    platform: "Microsoft Edge（拡張）",
    dot: "#0078d4",
    fee: "$0（完全無料）",
    feeFree: true,
    reviewTime: "1〜7営業日",
    packageFmt: "Chrome用 MV3 .zip をそのまま流用可",
    minReq: "MV3推奨 / 300×300pxロゴ用意",
    commission: "ストア手数料 0%（外部決済自由）",
    special: "法人PCのEdge制限環境へリーチ＆Edgeアカウント同期に対応"
  },
  {
    id: "firefox-amo",
    category: "ext",
    name: "Firefox Add-ons (AMO)",
    platform: "Mozilla Firefox（拡張）",
    dot: "#e66000",
    fee: "$0（完全無料）",
    feeFree: true,
    reviewTime: "自動署名 数分〜 / 手動審査 1〜5日",
    packageFmt: "MV3 .zip + gecko.id 必須（署名済.xpi配信）",
    minReq: "browser_specific_settings.gecko.id / web-ext lint",
    commission: "ストア手数料 0%（外部決済自由）",
    special: "Minify・TSビルド時は未圧縮元ソースZIP＋ビルド手順の提出が義務"
  }
];

window.REJECTION_CASES = [
  {
    id: "gp-closed-test",
    store: "google-play",
    storeLabel: "Google Play",
    tagClass: "tag-play",
    code: "Production Access Denied",
    severity: "high",
    title: "クローズドテスト14日満了後に「テストが不十分」で本番アクセス却下",
    cause: "12人がオプトインしただけで実際の起動・操作ログがほぼ無く、14日間にアップデートもフィードバック反映も行われていない。または申請フォームの回答が「問題なくテストしました」等の1行のみ。",
    fix: "テスターには14日間の中で複数回起動して全画面を触ってもらい、最低1〜2回は軽微な改善（UI微調整・バグ修正等）のバージョン更新を実施する。本番アクセス申請では「募集方法」「得られた具体的意見3点」「修正した内容」を具体的に記入する。",
    appeal: `We recruited 18 real Android users via our developer community and beta group. Over the 14-day period, testers actively tested onboarding, offline sync, and settings across Android 14–16 devices. Based on tester feedback, we released v1.0.2 and v1.0.3 to fix dark-mode contrast issues, improve startup speed, and resolve an edge-case crash on rotation. Crash-free rate is now 99.8% and all reported issues are closed.`
  },
  {
    id: "gp-data-safety",
    store: "google-play",
    storeLabel: "Google Play",
    tagClass: "tag-play",
    code: "Data Safety Mismatch",
    severity: "high",
    title: "データセーフティ宣言とSDK自動収集データの不一致",
    cause: "「ユーザーデータを収集しない」と申告したにもかかわらず、Firebase Analytics・Crashlytics・AdMob・Sentry などのSDKが内部で広告IDやデバイスID、クラッシュログを送信しておりGoogleの自動解析で検出された。",
    fix: "導入している全SDKの公式Data Safety開示ガイドを確認し、「デバイスのIDやその他のID」「クラッシュログ」「診断情報」の収集を正直にチェック。「転送中に暗号化」も実態に合わせてONにし、プライバシーポリシー本文にも明記する。",
    appeal: `Updated our Data Safety declaration to accurately reflect diagnostic logs and device identifiers collected automatically by Firebase Crashlytics / Analytics. Our privacy policy at https://example.com/privacy has also been updated to match.`
  },
  {
    id: "gp-account-delete",
    store: "google-play",
    storeLabel: "Google Play",
    tagClass: "tag-play",
    code: "User Data — Account Deletion",
    severity: "high",
    title: "アカウント削除用Web URLの未設置・または機能不備",
    cause: "アプリ内でアカウント作成できるのに、アプリ内の削除ボタンしかなく「アンインストール後でもWebブラウザから削除依頼できるURL」がPlay Consoleに登録されていない（またはリンク先が汎用トップページ）。",
    fix: "専用ページ（例: `/account-deletion`）を公開し、「アプリ名・開発者名」「削除手順」「削除されるデータと保持期間」を明記した上でPlay Consoleのアカウント削除URL欄に登録する。",
    appeal: `Added both an in-app account deletion option (Settings > Account > Delete Account) and a dedicated web deletion page at https://example.com/delete-account clearly detailing deleted data types and retention policy.`
  },
  {
    id: "gp-foreground-service",
    store: "google-play",
    storeLabel: "Google Play",
    tagClass: "tag-play",
    code: "Foreground Service / Sensitive Permission",
    severity: "med",
    title: "FOREGROUND_SERVICE や全ファイルアクセス権限の正当性不足",
    cause: "Android 15/16世代では `FOREGROUND_SERVICE_*` の種類宣言が厳格化されており、単なる定期同期や不要な常駐に使うと拒否される。デモ動画が未提出・非公開リンクの場合も即リジェクト。",
    fix: "定期同期は `WorkManager` へ置き換えて権限を削除する。音声再生やタイマーなど正当な用途で残す場合は、実際の通知表示とユーザー操作を撮影したYouTube限定公開動画URLを提出する。",
    appeal: `Removed unnecessary FOREGROUND_SERVICE_DATA_SYNC permission and migrated background sync to WorkManager. For media playback, we attached an unlisted YouTube demo video demonstrating the persistent user-visible notification.`
  },
  {
    id: "as-2-1",
    store: "app-store",
    storeLabel: "App Store",
    tagClass: "tag-apple",
    code: "Guideline 2.1 — App Completeness",
    severity: "high",
    title: "クラッシュ・IPv6/ネットワーク環境不具合・デモアカウント不備",
    cause: "審査官のテスト環境（iPad互換モード・IPv6のみ・初回権限拒否状態など）でクラッシュ、またはログイン必須なのにテストアカウントが未記入／メール認証コード(OTP)が必要でログインできなかった。",
    fix: "審査専用アカウントは必ず2FA・メール認証を免除し、サンプルデータが入った状態で用意する。位置情報やカメラ権限を「許可しない」にしても落ちないか、iPadでレイアウト崩れやボタン押下不能が起きないか実機検証する。",
    appeal: `Hello App Review Team,
Thank you for your feedback. We have fixed the crash when camera permission is denied and verified full functionality on iPad compatibility mode (iOS 26).
Demo Account (no 2FA required):
Email: reviewer@example.com
Password: DemoPassword2026!
Steps to test: Sign in -> Open "Workspace" tab -> Tap "+" to create a note.`
  },
  {
    id: "as-4-2",
    store: "app-store",
    storeLabel: "App Store",
    tagClass: "tag-apple",
    code: "Guideline 4.2 — Minimum Functionality",
    severity: "high",
    title: "Webサイトのラッパーのみ・機能不足（Minimum Functionality）",
    cause: "WebViewで自社サイトを表示しているだけ、あるいは静的テキストを並べるだけで「Safariで見るのと変わらない」と判断された。",
    fix: "ネイティブUIナビゲーション、オフラインキャッシュ、プッシュ通知、ウィジェット、ローカルデータ保存・エクスポート、Haptics、ネイティブ共有シートなど、iOSアプリならではの体験を組み込む。",
    appeal: `Thank you for reviewing our app. In this update, we added native offline storage (CoreData/SQLite), native Home Screen Widgets, biometric Face ID lock, and native iOS Share Sheet integration so users can work fully offline beyond what Safari provides.`
  },
  {
    id: "as-3-1-1",
    store: "app-store",
    storeLabel: "App Store",
    tagClass: "tag-apple",
    code: "Guideline 3.1.1 & 3.1.2 — In-App Purchase",
    severity: "high",
    title: "外部決済への誘導文言・復元ボタン欠如・利用規約リンク不足",
    cause: "アプリ内からStripe決済ページへのボタンを無許可で置いた、またはStoreKit 2実装済みだが「購入を復元」ボタンがない・自動更新の価格と期間および利用規約(EULA)/プライバシーポリシーへのリンクがペイウォール画面に見当たらない。",
    fix: "デジタル機能解放はStoreKit 2で実装し（日本MSCA外部リンク制度を正式申請する場合を除く）、ペイウォール画面に「金額・更新周期」「購入を復元（AppStore.sync）」「利用規約」「プライバシーポリシー」の4点を明確に配置する。",
    appeal: `We updated the subscription screen to clearly display billing frequency, renewal terms, a working "Restore Purchases" button powered by AppStore.sync(), and tappable links to both our Terms of Use (EULA) and Privacy Policy.`
  },
  {
    id: "as-5-1-1",
    store: "app-store",
    storeLabel: "App Store",
    tagClass: "tag-apple",
    code: "Guideline 5.1.1(v) — Account Deletion & Privacy",
    severity: "high",
    title: "アプリ内からのアカウント削除機能なし・または強制ログイン",
    cause: "アカウント登録できるのにアプリ内からアカウント削除できない（問い合わせメール送信のみはNG）、あるいはログインしなくても使える機能なのに起動直後に会員登録を強制している。",
    fix: "設定画面に即座にアカウント削除を実行できるUIを実装する。また、アカウント不要で試せる基本機能がある場合は「ログインせずに試す（ゲストモード）」を用意する。",
    appeal: `We implemented immediate self-service account deletion inside Settings > Account > Delete Account (with a confirmation dialog that permanently deletes user records from our server). Users can also browse core features without signing in.`
  },
  {
    id: "as-4-8",
    store: "app-store",
    storeLabel: "App Store",
    tagClass: "tag-apple",
    code: "Guideline 4.8 — Sign in with Apple",
    severity: "med",
    title: "Google / LINEログイン実装時に Sign in with Apple を併設していない",
    cause: "第三者SNSログイン（Google・X・LINE・Facebook等）を提供しているにもかかわらず、同等の選択肢として「Sign in with Apple」を用意していない。",
    fix: "XcodeのSigning & Capabilitiesで `Sign in with Apple` を有効化し、他のSNSログインボタンと同じサイズ・視認性で配置する（メール＋パスワードのみの認証なら不要）。",
    appeal: `We have integrated Sign in with Apple alongside Google Sign-In using the official ASAuthorizationAppleIDButton, supporting Private Email Relay and automatic account cleanup upon deletion.`
  },
  {
    id: "ms-10-2",
    store: "microsoft-store",
    storeLabel: "Microsoft Store",
    tagClass: "tag-ms",
    code: "Policy 10.2 — Security & Crash / WACK Failure",
    severity: "high",
    title: "起動時クラッシュ・Win32サイレントインストール失敗",
    cause: "テスト環境（クリーンなWindows 11）でランタイム（VC++ Redistributable / WebView2 / .NET）が不足して起動しない、またはWin32 `.exe` 登録時にサイレント引数が効かずインストーラーUIが出て止まった。",
    fix: "MSIXパッケージ内に必要なランタイム（Self-containedビルド）または `PackageDependency` を明示し、クリーンなWindows Sandbox上で起動＋WACK（Windows App Certification Kit）合格を確認する。",
    appeal: `We bundled the self-contained runtime inside the MSIX package and verified clean installation, launch, and uninstall on Windows 11 24H2 with Windows App Certification Kit (WACK) passing 100%.`
  },
  {
    id: "ms-10-5",
    store: "microsoft-store",
    storeLabel: "Microsoft Store",
    tagClass: "tag-ms",
    code: "Policy 10.5 — Privacy Policy & runFullTrust",
    severity: "med",
    title: "プライバシーポリシー未記載・または runFullTrust 権限の説明不足",
    cause: "インターネット通信機能があるのにストア掲載情報とアプリ内のどちらかにプライバシーポリシーリンクがない。また `runFullTrust` を要求する理由が認定メモに書かれていない。",
    fix: "Partner Centerのストア掲載情報とアプリ内「バージョン情報」画面の両方にHTTPSのプライバシーポリシーURLを設置し、認定メモに `runFullTrust` の具体的な必要理由を記載する。",
    appeal: `Added an accessible HTTPS Privacy Policy link in both Partner Center listing and the in-app About dialog. The runFullTrust capability is required solely to open and save user-selected local project files.`
  },
  {
    id: "ms-11-1",
    store: "microsoft-store",
    storeLabel: "Microsoft Store",
    tagClass: "tag-ms",
    code: "Policy 11.1 / 11.11 — Metadata & IARC Rating",
    severity: "med",
    title: "スクリーンショット不一致・年齢レーティング（IARC）の申告漏れ",
    cause: "アプリ内でユーザー投稿やWebコンテンツ閲覧・外部リンク・課金があるのにIARCアンケートで「いいえ」と答えた、または他OSのスクリーンショットを使い回した。",
    fix: "実際のWindows版アプリ画面のスクリーンショット（1366×768以上推奨）を撮影し、IARCアンケートの「デジタル購入」「ユーザー間のやり取り」を正確に申告し直す。",
    appeal: `Replaced all store screenshots with genuine Windows 11 captures of v1.0.0 and updated the IARC questionnaire to accurately reflect in-app digital purchases.`
  },
  {
    id: "cws-permissions",
    store: "chrome-store",
    storeLabel: "Chrome Web Store",
    tagClass: "tag-chrome",
    code: "Blue Argon / Broad Permissions",
    severity: "high",
    title: "過剰な権限（<all_urls> / tabs / scripting）と未使用権限の残存",
    cause: "`manifest.json` に使っていない権限が残っている、またはクリック時だけページを読めばいいのに `<all_urls>` を要求している。プライバシー画面の権限理由が空欄または抽象的。",
    fix: "未使用権限を完全削除し、可能なら `activeTab` や `optional_host_permissions` へダウングレード。必要な権限は「どのユーザー操作で・どのAPIのために・データを外部送信しないか」を英語で簡潔に記載する。",
    appeal: `We replaced <all_urls> with activeTab so the extension only accesses the current page after an explicit user click on the toolbar icon. Unused "tabs" permission has been removed from manifest.json.`
  },
  {
    id: "cws-remote-code",
    store: "chrome-store",
    storeLabel: "Chrome Web Store",
    tagClass: "tag-chrome",
    code: "Manifest V3 — Remotely Hosted Code",
    severity: "high",
    title: "リモートホストコード違反（外部CDN JS・動的eval検出）",
    cause: "HTML内に外部CDNの `<script src=\"https://...\">` が含まれている、Firebase SDKやGoogle Analyticsの旧タグがリモートスクリプトを動的ロードしようとしている、または `new Function()` / `eval()` を使用している。",
    fix: "すべてのJSライブラリ・CSS・フォントをZIP内にローカルバンドルする。分析はMeasurement Protocolの純粋な `fetch()` JSON送信へ切り替え、`eval` 系コードや不要なバンドラchunkローダーを除去する。",
    appeal: `All third-party libraries are now bundled locally inside the extension package. Removed all remote script references and dynamic code execution; CSP is strictly "script-src 'self'; object-src 'self'".`
  },
  {
    id: "edge-metadata",
    store: "edge-addons",
    storeLabel: "Edge Add-ons",
    tagClass: "tag-edge",
    code: "Edge Policy — Store Listing & Chrome Reference",
    severity: "med",
    title: "Chrome文言の残存・または動作確認手順不足による差し戻し",
    cause: "Chrome Web Storeの説明文・スクショをそのまま流用し「Chrome拡張」「chrome://extensions」と書いてしまった、あるいは特定サイト専用拡張なのにテストURLを認定メモに書かなかった。",
    fix: "ストア説明文・アイコン・スクショ内の「Chrome」表記を「Microsoft Edge」または「ブラウザ」へ統一し、Certification Notesにテスト可能な公開URLとステップ1-2-3を記載する。",
    appeal: `Updated all store listing copy and screenshots to reference Microsoft Edge. Added clear step-by-step verification instructions and a public test URL in Certification Notes.`
  },
  {
    id: "edge-auth",
    store: "edge-addons",
    storeLabel: "Edge Add-ons",
    tagClass: "tag-edge",
    code: "Edge Functionality — Unsupported Chrome API",
    severity: "med",
    title: "`chrome.identity.getAuthToken()` などEdge非対応APIによる機能不全",
    cause: "Chrome専用のGoogleアカウント連携API（`getAuthToken`）やChrome独自設定URLを呼び出してエラーになり、審査官がログイン・主要機能を確認できなかった。",
    fix: "OAuth認証はクロスブラウザ標準の `chrome.identity.launchWebAuthFlow()` へ移行し、審査前に必ず実機のMicrosoft Edge（`edge://extensions` のデベロッパーモード）で全機能を完走テストする。",
    appeal: `Migrated OAuth flow from chrome.identity.getAuthToken() to chrome.identity.launchWebAuthFlow() and verified complete end-to-end login and feature execution on Microsoft Edge Stable.`
  },
  {
    id: "amo-source",
    store: "firefox-amo",
    storeLabel: "Firefox AMO",
    tagClass: "tag-firefox",
    code: "AMO Review — Source Code Missing / Build Mismatch",
    severity: "high",
    title: "圧縮・トランスパイル済みコードの元ソース未提出・ビルド再現不能",
    cause: "Vite/Webpack/TypeScriptでビルドしたZIPをそのまま出し、元ソースZIPを添付しなかった。または添付したが `package-lock.json` 欠如やNodeバージョン差異でレビュアー環境で同一ファイルが再現できなかった。",
    fix: "元ソースZIP（`node_modules`除外・`package-lock.json`同梱）を必ず添付し、Ubuntu/Linux環境で `npm ci && npm run build:firefox` を実行すれば完全一致することを事前にローカル確認し、Nodeバージョンとコマンドを審査メモへ明記する。",
    appeal: `Attached the complete unminified source archive (excluding node_modules, including package-lock.json).
Build environment: Ubuntu 24.04 / Node.js v22.12.0 / npm 10.9.0
Commands:
1. npm ci
2. npm run build:firefox
Output directory: dist-firefox/ (matches the submitted XPI/ZIP byte-for-byte).`
  },
  {
    id: "amo-dom-xss",
    store: "firefox-amo",
    storeLabel: "Firefox AMO",
    tagClass: "tag-firefox",
    code: "AMO Security — Unsafe innerHTML / Missing gecko.id",
    severity: "high",
    title: "`innerHTML` の安全でない代入警告 ＆ MV3の `gecko.id` 未設定",
    cause: "動的な文字列を `element.innerHTML = ...` に代入してAMOセキュリティ審査で差し戻された、またはManifest V3で `browser_specific_settings.gecko.id` を入れ忘れてアップロード失敗した。",
    fix: "DOM生成は `document.createElement()` と `textContent` に書き換える（HTML描画が不可欠ならDOMPurify等で厳格サニタイズ）。提出前に必ず `npx web-ext lint` で警告ゼロを確認する。",
    appeal: `Refactored all dynamic DOM rendering to use document.createElement() and textContent instead of innerHTML, added browser_specific_settings.gecko.id in manifest.json, and confirmed 0 errors / 0 warnings via web-ext lint.`
  }
];

window.CHECKLIST_ITEMS = [
  { id: "chk-1", store: "common", label: "HTTPS公開のプライバシーポリシーURLを用意し、アプリ内＋ストア情報の両方に設置した" },
  { id: "chk-2", store: "common", label: "ログイン機能がある場合、2FA/OTP不要の審査専用デモアカウントと操作手順メモを用意した" },
  { id: "chk-3", store: "common", label: "アプリアイコン・スクリーンショットに他社OS枠やダミー文言（Lorem Ipsum）が混入していない" },
  { id: "chk-4", store: "common", label: "権限拒否時・オフライン時・画面回転時にクラッシュしないことを実機テストした" },

  { id: "chk-5", store: "google-play", label: "targetSdk = 36（Android 16）でビルドし、16KBページサイズ対応を確認した" },
  { id: "chk-6", store: "google-play", label: "Playアプリ署名を有効化し、Firebase/OAuthに「アプリ署名鍵」のSHA-1を登録した" },
  { id: "chk-7", store: "google-play", label: "個人アカウントの場合、16〜20人規模で12人×14日間連続クローズドテスト＋期間中アップデートを完了した" },
  { id: "chk-8", store: "google-play", label: "データセーフティ宣言（SDK自動収集含む）とWebからのアカウント削除URLを登録した" },
  { id: "chk-9", store: "google-play", label: "課金アプリの場合、Google Play Billing Library v8以上＋acknowledgePurchase実装＋15%プログラム登録済み" },

  { id: "chk-10", store: "app-store", label: "Xcode 26以降（iOS 26 SDK）でArchiveし、Validate Appエラーゼロを確認した" },
  { id: "chk-11", store: "app-store", label: "PrivacyInfo.xcprivacy（Required Reason APIs）およびInfo.plist権限理由文言（具体例入り）を記載した" },
  { id: "chk-12", store: "app-store", label: "アカウント作成機能がある場合、アプリ内からの即時アカウント削除UIを実装した" },
  { id: "chk-13", store: "app-store", label: "他社SNSログインを実装している場合、Sign in with Appleを同等に併設した" },
  { id: "chk-14", store: "app-store", label: "StoreKit 2課金画面に「金額・周期」「購入を復元」「利用規約」「プライバシーポリシー」を明記し、初回提出物へ課金アイテムを紐付けた" },

  { id: "chk-15", store: "microsoft-store", label: "MSIXのIdentity Name・Publisher(CN=...)をPartner Center製品IDと一致させ、Versionの4桁目を .0 にした" },
  { id: "chk-16", store: "microsoft-store", label: "Windows App Certification Kit (WACK) をローカル実行し、全項目合格を確認した" },
  { id: "chk-17", store: "microsoft-store", label: "runFullTrust を使う場合、認定メモ（Notes for certification）へ必要理由を英語1文で記載した" },
  { id: "chk-18", store: "microsoft-store", label: "IARC年齢レーティング取得済み・独自課金（非ゲーム0%）かStore Commerce（15%/12%）か方針確定済み" },

  { id: "chk-19", store: "chrome-store", label: "Manifest V3でZIPルート直下にmanifest.jsonを配置し、リモートJS・eval・未使用権限を完全除去した" },
  { id: "chk-20", store: "chrome-store", label: "プライバシー画面の「単一目的」「各権限の正当化」「リモートコード不使用」をすべて具体記述した" },

  { id: "chk-21", store: "edge-addons", label: "Edge実機（edge://extensions）でOAuth含む全機能を検証し、説明文の「Chrome」表記を修正した" },
  { id: "chk-22", store: "edge-addons", label: "Edge用の300×300pxロゴと、審査官向けテスト手順（Notes for certification）を準備した" },

  { id: "chk-23", store: "firefox-amo", label: "manifest.jsonに browser_specific_settings.gecko.id を設定し、npx web-ext lint でエラー0を確認した" },
  { id: "chk-24", store: "firefox-amo", label: "Minify/TSビルド時は未圧縮元ソースZIP（lockファイル同梱・node_modules除外）とビルド再現手順を添付した" }
];
