/* ==========================================================================
   Store Manual Data — Part 1: Mobile & Desktop App Stores
   (Google Play / App Store / Microsoft Store — 2026年12月最新要件準拠)
   ========================================================================== */
window.STORE_MANUAL_APPS = [
  {
    id: "google-play",
    category: "app",
    shortName: "Google Play",
    name: "Google Play ストア（Android）",
    tagClass: "tag-play",
    dotColor: "#0f9d58",
    feeBadge: "$25 (初回のみ)",
    badges: ["Android 16 (API 36) 必須", "個人: 12人×14日テスト", "Billing Library v8 / v9"],
    summary:
      "2023年11月以降作成の個人アカウントには「12人以上のテスター×14日間連続オプトイン」が必須。2026年8月31日以降は新規・更新ともAPI 36（Android 16）およびBilling Library v8以上が義務化されています。",
    quickFacts: [
      { label: "登録費", value: "$25（買い切り）" },
      { label: "審査目安", value: "初回 3〜7日 / 更新 1〜2日" },
      { label: "パッケージ", value: ".aab 必須 + Play署名" }
    ],
    stages: [
      {
        id: "account",
        label: "アカウント登録",
        heading: "1. Google Play Console アカウント登録（個人 vs 組織）",
        intro:
          "個人アカウントと組織アカウントで「クローズドテスト義務」と「公開される住所情報」が大きく異なります。法人・屋号を持つ場合はD-U-N-S取得のうえ組織アカウントを選ぶと12人テストを免除できます。",
        steps: [
          {
            title: "アカウント種別の選択（個人 or 組織）",
            desc: "個人は運転免許証・パスポート等で本人確認（数日）。組織は D-U-N-S 番号（Dun & Bradstreet発行・最大30日）＋法人確認書類が必須ですが、12人×14日クローズドテスト要件が免除されます。"
          },
          {
            title: "登録料 $25 の決済とGoogleお支払いプロファイル紐付け",
            desc: "初回のみ $25 をクレジットカード決済。ここで登録した法的氏名・住所は、収益化（課金・広告）を行う場合ストアページに公開される点に注意（バーチャルオフィスや自宅住所の扱いを事前検討）。"
          },
          {
            title: "電話番号・メールアドレス・公式Webサイトの認証",
            desc: "開発者連絡先メール（公開用）とアカウント確認用電話番号のSMS認証を完了。Play Consoleに「アカウントの確認期限」が表示されるので期限前に必ず提出します。"
          }
        ],
        callout: {
          type: "warn",
          title: "重要：後から「個人 → 組織」へ直接変更は不可",
          body: "個人アカウントで登録後に法人化する場合、新しく組織アカウントを作成してアプリ移管手続きを行う必要があります。最初から組織で出せるなら組織登録が最短です。"
        },
        screen: {
          url: "https://play.google.com/console/signup/account-type",
          title: "Google Play Console — 開発者アカウント種別と本人確認 (2026)",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0f9d58"></span>Play Console</div>
                <div class="ui-nav-item is-play is-active">アカウント設定</div>
                <div class="ui-nav-item">お支払いプロファイル</div>
                <div class="ui-nav-item">本人確認</div>
                <div class="ui-nav-item">ユーザーと権限</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">アカウントの種類を選択</h4>
                  <span class="ui-status-pill ui-pill-blue">登録料 $25（初回のみ）</span>
                </div>
                <div class="ui-grid-2">
                  <div class="ui-block" data-spot="1">
                    <div class="ui-block-head">
                      <span class="ui-block-title">個人（Personal）</span>
                      <span class="spot-pin">1</span>
                    </div>
                    <ul class="ui-check-list">
                      <li><span>政府発行の身分証明書</span><span class="ui-status-pill ui-pill-ok">即日〜3日</span></li>
                      <li><span>クローズドテスト</span><span class="ui-status-pill ui-pill-warn">12人×14日 必須</span></li>
                      <li><span>公開情報</span><span>氏名・国/住所</span></li>
                    </ul>
                  </div>
                  <div class="ui-block" data-spot="2">
                    <div class="ui-block-head">
                      <span class="ui-block-title">組織（Organization）</span>
                      <span class="spot-pin">2</span>
                    </div>
                    <ul class="ui-check-list">
                      <li><span>D-U-N-S 番号</span><span class="ui-status-pill ui-pill-blue">取得 5〜30日</span></li>
                      <li><span>クローズドテスト</span><span class="ui-status-pill ui-pill-ok">免除</span></li>
                      <li><span>公開情報</span><span>法人名・登記住所</span></li>
                    </ul>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">開発者本人確認ステータス</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-grid-2">
                    <div class="ui-field"><span class="ui-field-label">確認用メール / 電話番号</span><span class="ui-field-val">dev@example.com · 認証済 ✓</span></div>
                    <div class="ui-field"><span class="ui-field-label">お支払いプロファイル</span><span class="ui-field-val">一致確認済（住所・氏名）</span></div>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "個人アカウントは12人×14日テストが必須",
              body: "2023年11月13日以降に作成した個人アカウントは、最初の本番公開前にクローズドテスト（12人以上・14日連続オプトイン）が義務付けられています。収益化しない無料アプリでも氏名と国は表示されます。"
            },
            {
              id: "2",
              title: "組織アカウントはD-U-N-S番号が必要だがテスト免除",
              body: "東京商工リサーチ経由でD-U-N-S番号を無料取得（通常1〜2週間、急ぎは有料オプションあり）。法人登記住所・公式ドメインメール（info@company.co.jp等）が一致していることが確認ポイントです。"
            },
            {
              id: "3",
              title: "お支払いプロファイルとの名義不一致に注意",
              body: "Googleお支払いプロファイルの漢字/ローマ字表記と提出する身分証・D-U-N-S登録情報が1文字でもズレると本人確認が差し戻されます。事前に表記を統一しておきましょう。"
            }
          ]
        }
      },
      {
        id: "signing",
        label: "署名・AAB作成",
        heading: "2. Playアプリ署名（Play App Signing）＆ AABパッケージ作成",
        intro:
          "Google Playでは `.apk` ではなく **`.aab`（Android App Bundle）** が必須です。鍵管理はGoogleが配信用署名鍵を安全に保管する「Playアプリ署名」を使い、開発者はアップロード鍵（`.jks`）で署名します。",
        steps: [
          {
            title: "アップロード鍵（Upload Keystore `.jks`）の生成",
            desc: "Android Studio の `Build > Generate Signed App Bundle` または `keytool` コマンドで RSA 2048bit・有効期限25年以上（10,000日）の鍵を作成。鍵ファイルとパスワードは必ず安全なクラウド/パスワード管理ツールに二重バックアップします。"
          },
          {
            title: "targetSdk = 36（Android 16）と 16KBページサイズ対応",
            desc: "2026年8月31日以降、新規・更新ともに `targetSdk = 36` が必須。NDK/C++ネイティブライブラリを含むアプリは **16KBメモリページサイズ** 互換（AGP 8.5+ / NDK r28+）も確認してください。"
          },
          {
            title: "Playアプリ署名の有効化と `.aab` ビルド検証",
            desc: "Play Console上で「Googleが管理する鍵を使用する」を選択して `.aab` を初回アップロードすると自動でPlayアプリ署名が有効化されます。難読化（R8/ProGuard）有効時は `mapping.txt` も自動同梱されます。"
          }
        ],
        code: {
          title: "アップロード鍵生成 ＆ app/build.gradle.kts（2026 API 36準拠）",
          content: `# 1) アップロード用キーストア (.jks) を生成
keytool -genkeypair -v -keystore upload-keystore.jks \\
  -keyalg RSA -keysize 2048 -validity 10000 -alias upload

# 2) Gradle設定 (app/build.gradle.kts)
android {
    compileSdk = 36
    defaultConfig {
        applicationId = "com.example.myapp"
        minSdk = 24
        targetSdk = 36      // 2026年8月31日以降 必須
        versionCode = 1
        versionName = "1.0.0"
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            signingConfig = signingConfigs.getByName("release")
        }
    }
}

# 3) リリース用 AAB をビルド
./gradlew bundleRelease
# 出力: app/build/outputs/bundle/release/app-release.aab`
        },
        screen: {
          url: "https://play.google.com/console/u/0/developers/app/keymanagement",
          title: "Google Play Console — Playアプリ署名 ＆ AABリリース確認",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0f9d58"></span>Play Console</div>
                <div class="ui-nav-item">テストとリリース</div>
                <div class="ui-nav-item is-play is-active">アプリの署名</div>
                <div class="ui-nav-item">App Bundle Explorer</div>
                <div class="ui-nav-item">事前テストレポート</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">Play アプリ署名（Play App Signing）</h4>
                  <span class="ui-status-pill ui-pill-ok">有効 ✓</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">アプリ署名鍵の証明書（Google管理）</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">SHA-1 フィンガープリント（Firebase / Googleログイン登録用）</span>
                    <span class="ui-field-val">A4:9B:12:E7:09:4F:C8:21:6B:33:90:DE:FA:11:08:7C:54:2A:19:F1</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">アップロードされた App Bundle (.aab)</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-dropzone">
                    <span><strong>app-release.aab</strong> (18.4 MB) · versionCode 1</span>
                    <span class="ui-status-pill ui-pill-ok">targetSdk 36 ✓</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">自動プリチェック結果</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>16KB ページサイズ互換（ネイティブ .so）</span><span class="ui-status-pill ui-pill-ok">合格</span></li>
                    <li><span>R8 難読化マッピングファイル (mapping.txt)</span><span class="ui-status-pill ui-pill-ok">同梱済</span></li>
                  </ul>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "FirebaseやGoogleログインには「アプリ署名鍵」のSHA-1を登録",
              body: "本番配信されるAPKはGoogle側のアプリ署名鍵で再署名されます。ローカルのアップロード鍵のSHA-1だけ登録していると、本番版でGoogleログインが失敗する定番トラブルが起きます。必ずPlay ConsoleのSHA-1/SHA-256をFirebase等に追加してください。"
            },
            {
              id: "2",
              title: "targetSdk 36 未満はアップロード時にブロック",
              body: "2026年8月31日以降は Android 16 (API 36) 対応が必須です。Edge-to-Edge描画の強制や予測型戻るジェスチャーの崩れがないか実機・エミュレータで確認しましょう。"
            },
            {
              id: "3",
              title: "アップロード鍵を紛失してもリセット申請可能",
              body: "Playアプリ署名を有効にしていれば、万一ローカルの `.jks` を紛失してもPlay Consoleから「アップロード鍵のリセット」を申請して新しい鍵で更新を継続できます。"
            }
          ]
        }
      },
      {
        id: "closed-test",
        label: "クローズドテスト(12人×14日)",
        heading: "3. クローズドテスト要件（12人×14日連続）の完全攻略",
        intro:
          "個人開発者最大の関門が「クローズドテスト」です。かつて20人必要だった要件は **12人以上・14日間連続オプトイン** へ緩和されましたが、単に人数を並べるだけでなく **実際に起動・操作・フィードバック収集した証拠** が本番アクセス審査で厳しく問われます。",
        steps: [
          {
            title: "クローズドテストトラック作成 ＆ Googleグループ連携",
            desc: "「メーリングリスト」より **Googleグループ** を使う方がテスターの追加・管理が圧倒的に楽です。公開範囲を「ウェブ上の誰でも参加可能」にしたGoogleグループを作成し、Play Consoleのテスター欄にグループアドレスを設定します。"
          },
          {
            title: "16〜20人を目安にオプトインしてもらう（離脱バッファ）",
            desc: "カウントされるのは「オプトインURLをクリックし、Google Playからインストール・参加完了した人数」です。期間中に1人でも抜けて11人になると **14日カウントが停止・やり直し** になるため、必ず16〜20人確保します。"
          },
          {
            title: "14日間中に最低1〜2回はフィードバック反映アップデートを実施",
            desc: "テスターが一度も起動せず、アプリ更新もゼロのままだと、14日経過後の「本番環境へのアクセス申請」で **『テストが不十分』として追加14日間やり直し** を食らいます。軽微なUI改善やバグ修正でもよいので期間中に1回リリース更新を挟みましょう。"
          },
          {
            title: "14日満了後に「本番環境へのアクセス申請」フォームを具体記述",
            desc: "「テスターをどう募集したか」「どんなフィードバックがあり、何を修正したか」「本番公開の準備ができた根拠」を具体的に回答します（下部のシミュレーターに模範回答テンプレあり）。"
          }
        ],
        callout: {
          type: "ok",
          title: "下の専用シミュレーターで日程と回答テンプレを即作成できます",
          body: "本ページの「Google Play クローズドテスト14日間シミュレーター」で、開始日からの申請可能日・推奨バッファ人数・本番申請アンケートの模範回答を確認できます。"
        },
        screen: {
          url: "https://play.google.com/console/u/0/developers/app/tracks/closed-testing",
          title: "Google Play Console — クローズドテスト進捗 ＆ 本番アクセス申請 (2026)",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0f9d58"></span>Play Console</div>
                <div class="ui-nav-item">ダッシュボード</div>
                <div class="ui-nav-item is-play is-active">クローズドテスト</div>
                <div class="ui-nav-item">製品版（ロック中）</div>
                <div class="ui-nav-item">アプリのコンテンツ</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">製品版へのアクセス要件</h4>
                  <span class="ui-status-pill ui-pill-ok">申請可能</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">クローズドテスト進捗（直近14日間連続）</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-meter-row"><span>オプトイン済みテスター</span><span>18 / 12人以上 ✓</span></div>
                  <div class="ui-meter-bar"><div class="ui-meter-fill" style="width:100%"></div></div>
                  <div class="ui-meter-row"><span>連続テスト日数</span><span>14 / 14日間 完了 ✓</span></div>
                  <div class="ui-meter-bar"><div class="ui-meter-fill" style="width:100%"></div></div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">テスター参加方法（Googleグループ推奨）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">ウェブ参加リンク（テスターへ共有）</span>
                    <span class="ui-field-val">https://play.google.com/apps/testing/com.example.myapp</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">本番環境へのアクセス申請</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-btn-row">
                    <span class="ui-btn">リリースを更新 (v1.0.2)</span>
                    <span class="ui-btn ui-btn-primary">製品版へのアクセスを申請</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "「直近14日間の連続」が条件（累計ではない）",
              body: "12人を1日でも下回ると連続カウントが途切れます。また、アプリ審査が通ってクローズドテストが「公開中」になってからカウントが始まります（下書き状態はカウント外）。"
            },
            {
              id: "2",
              title: "メアド登録だけでなく必ず「オプトイン」を押してもらう",
              body: "テスターリストにメールアドレスを登録しただけでは「0人」のままです。テスター本人が参加リンクを開き「テスターになる」をクリック＋Playストアからインストールして初めてカウントされます。"
            },
            {
              id: "3",
              title: "申請フォームの回答品質が合否を分ける",
              body: "14日経てば自動合格ではなく、Google担当者がテスト活動ログ（起動頻度・クラッシュ修正・更新履歴）と申請回答を審査します。期間中のアップデート履歴があると通過率が劇的に上がります。"
            }
          ]
        }
      },
      {
        id: "review",
        label: "審査・コンテンツ宣言",
        heading: "4. アプリのコンテンツ宣言・データセーフティ・アカウント削除",
        intro:
          "Play Consoleの「ポリシーとプログラム > アプリのコンテンツ」にある全項目の宣言が必須です。特に **データセーフティの申告と実コード（SDK）の不一致**、**Webからのアカウント削除URL未設置** は一発リジェクトの原因になります。",
        steps: [
          {
            title: "プライバシーポリシー ＆ データセーフティの完全一致",
            desc: "AdMob・Firebase Analytics・Crashlytics 等のSDKが自動収集する「デバイスID」「クラッシュログ」「おおよその位置情報」も含めて正確に申告します。HTTPS公開のプライバシーポリシーURLが必須です。"
          },
          {
            title: "アカウント削除URLの設置（アカウント作成機能がある場合）",
            desc: "アプリ内でアカウント作成できる場合、アプリ内からの削除導線に加えて、**アンインストール後でもWebブラウザからアカウント・データ削除を依頼できるURL** の登録が義務付けられています。"
          },
          {
            title: "機密権限の宣言とデモ動画提出",
            desc: "`FOREGROUND_SERVICE`、全ファイルアクセス (`MANAGE_EXTERNAL_STORAGE`)、SMS/通話ログ、アクセシビリティ等の権限を使う場合、用途説明と実際の動作を示すYouTube限定公開動画の提出が必要です。"
          }
        ],
        screen: {
          url: "https://play.google.com/console/u/0/developers/app/app-content",
          title: "Google Play Console — アプリのコンテンツ宣言チェック画面",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0f9d58"></span>Play Console</div>
                <div class="ui-nav-item">ストアの掲載情報</div>
                <div class="ui-nav-item is-play is-active">アプリのコンテンツ</div>
                <div class="ui-nav-item">公開の概要</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">アプリのコンテンツ（必須宣言一覧）</h4>
                  <span class="ui-status-pill ui-pill-ok">8 / 8 完了</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">データセーフティ ＆ アカウント削除</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>プライバシーポリシーURL</span><span class="ui-status-pill ui-pill-ok">HTTPS確認済</span></li>
                    <li><span>データセーフティ（SDK自動収集含む）</span><span class="ui-status-pill ui-pill-ok">送信済</span></li>
                    <li><span>アカウント削除用Web URL</span><span class="ui-status-pill ui-pill-blue">設置済</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">アプリアクセス（審査用ログイン情報）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">テスト用デモアカウント</span>
                    <span class="ui-field-val">reviewer@example.com / DemoPass2026!（2FA無効化済）</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">広告ID・ターゲットユーザー・コンテンツレーティング</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>IARC 年齢レーティング</span><span class="ui-status-pill ui-pill-ok">全年齢 (3+)</span></li>
                    <li><span>ターゲット層（13歳未満を含めない場合）</span><span class="ui-status-pill ui-pill-gray">13歳以上</span></li>
                  </ul>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "データセーフティの自動スキャン不一致が多発",
              body: "「データを収集しない」と申告しても、FirebaseやAdMobが内部で広告IDやクラッシュログを送信しているとPlayの自動解析でリジェクトされます。導入SDKの公式データ開示ガイドを必ず確認してください。"
            },
            {
              id: "2",
              title: "審査用アカウントは有効期限なし＆SMS認証なしで用意",
              body: "ログインが必要なアプリでテストアカウントを未提出、またはOTP認証で審査官が入れないと即リジェクトされます。審査専用アカウントは必ずテストデータ入りで用意します。"
            },
            {
              id: "3",
              title: "子ども向け（13歳未満）を含めると審査基準が激変",
              body: "ターゲット層に13歳未満を含めると「ファミリーポリシー」対象となり、利用可能な広告SDKや収集データが厳格制限されます。一般向けユーティリティなら「13歳以上」または「18歳以上」を適切に選択してください。"
            }
          ]
        }
      },
      {
        id: "billing",
        label: "課金・収益化連携",
        heading: "5. Google Play Billing v8/v9 ＆ 日本のスマホ新法（MSCA）対応",
        intro:
          "デジタルコンテンツ・サブスクリプションは原則 **Google Play Billing Library v8 以上**（2026年秋時点でv7は非推奨・期限切れ、最新はv9系）を実装します。さらに日本のスマホ新法（MSCA）対応により、2026年9月改定の新手数料体系・外部決済オプションも選択可能になりました。",
        steps: [
          {
            title: "Play Consoleで定期購入（基本プラン＆特典）を作成",
            desc: "1つの「定期購入ID」配下に複数の「基本プラン（月額/年額）」と「特典（無料トライアル等）」を定義します。価格設定前に「支払いアカウント（銀行口座・W-8BEN税務情報）」の登録が必要です。"
          },
          {
            title: "Billing Library v8 / v9 実装と「購入の承認（Acknowledge）」",
            desc: "購入完了後にサーバー検証または `acknowledgePurchase()` を **3日以内** に実行しないと **Google Playによって自動返金** されます。バックエンドの Real-Time Developer Notifications (RTDN / Cloud Pub/Sub) と連携するのが安全です。"
          },
          {
            title: "15%軽減プログラム ＆ 日本MSCAの最新手数料体系を活用",
            desc: "通常年間売上100万ドルまでは **15%手数料**（要Play Console登録）。日本向けは2026年9月30日改定により、最初の100万ドルはサービス手数料10%（＋Play Billing利用時は課金手数料5%）、代替決済・Webリンク誘導時は課金手数料5%が免除されます。"
          }
        ],
        code: {
          title: "Google Play Billing Library v8/v9（Kotlin 購入承認フロー要点）",
          content: `// build.gradle.kts (2026年8月31日以降は v8.0.0 以上が必須)
dependencies {
    implementation("com.android.billingclient:billing-ktx:8.1.0")
}

// 購入完了後、必ず3日以内にサーバー検証＋acknowledgePurchase()を実行
suspend fun handlePurchase(billingClient: BillingClient, purchase: Purchase) {
    if (purchase.purchaseState == Purchase.PurchaseState.PURCHASED && !purchase.isAcknowledged) {
        // 1. 自社サーバーへ purchaseToken を送り Google Play Developer API で検証
        val verified = verifyOnBackend(purchase.purchaseToken, purchase.products)
        if (verified) {
            val params = AcknowledgePurchaseParams.newBuilder()
                .setPurchaseToken(purchase.purchaseToken)
                .build()
            billingClient.acknowledgePurchase(params)
        }
    }
}`
        },
        screen: {
          url: "https://play.google.com/console/u/0/developers/app/subscriptions",
          title: "Google Play Console — 定期購入・基本プラン ＆ 手数料プログラム",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0f9d58"></span>Play Console</div>
                <div class="ui-nav-item">収益化の設定</div>
                <div class="ui-nav-item is-play is-active">定期購入</div>
                <div class="ui-nav-item">アプリ内アイテム</div>
                <div class="ui-nav-item">ライセンステスト</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">定期購入（Subscription）管理</h4>
                  <span class="ui-status-pill ui-pill-ok">15%軽減プログラム適用済</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">Pro プラン（product_id: pro_plan）</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>base-monthly（月額 ¥680 · 自動更新）</span><span class="ui-status-pill ui-pill-ok">有効</span></li>
                    <li><span>base-yearly（年額 ¥6,800 · 7日間無料トライアル）</span><span class="ui-status-pill ui-pill-ok">有効</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">RTDN（リアルタイムデベロッパー通知）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">Cloud Pub/Sub トピック名</span>
                    <span class="ui-field-val">projects/myapp-prod/topics/play-billing-rtdn</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">ライセンステスター（無料課金テスト）</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">テストカード応答モード</span>
                    <span class="ui-field-val">テストカード（常に承認）· 月額→5分で自動更新テスト</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "基本プランを有効化しないとアプリから取得できない",
              body: "定期購入アイテムを作成しただけでは `queryProductDetailsAsync()` で返却されません。配下の「基本プラン」を必ず「有効化」し、対象国・価格を保存してください。"
            },
            {
              id: "2",
              title: "解約・猶予期間・返金の検知にRTDN連携が必須",
              body: "定期購入の更新・キャンセル・保留（Account Hold）をクライアントだけで追うと権限不整合が起きます。Google Cloud Pub/Sub 経由でバックエンドへ通知を受ける構成が王道です（RevenueCat等の活用も有効）。"
            },
            {
              id: "3",
              title: "ライセンステスター登録で課金テストは完全無料",
              body: "Play Consoleの「設定 > ライセンステスト」にテスト用Googleアカウントを登録すると、テストカードで月額契約が5分ごとに更新されるサンドボックス挙動を実費ゼロで検証できます。"
            }
          ]
        }
      }
    ]
  },

  {
    id: "app-store",
    category: "app",
    shortName: "App Store",
    name: "App Store（iOS / iPadOS / macOS）",
    tagClass: "tag-apple",
    dotColor: "#1d1d1f",
    feeBadge: "$99 / 年",
    badges: ["Xcode 26 / iOS 26 SDK 必須", "StoreKit 2 推奨", "PrivacyInfo.xcprivacy"],
    summary:
      "2026年4月28日より Xcode 26 以降（iOS 26 SDK）でのビルドが必須。人間による厳格な手動審査が特徴ですが、Guideline 2.1 / 4.2 / 5.1.1 / 3.1.1 の急所を押さえれば初回24〜48時間で承認されます。",
    quickFacts: [
      { label: "登録費", value: "$99 / 年（約12,980円）" },
      { label: "審査目安", value: "通常 24〜48時間" },
      { label: "署名・配布", value: "Xcode 26 + .ipa / TestFlight" }
    ],
    stages: [
      {
        id: "account",
        label: "アカウント登録",
        heading: "1. Apple Developer Program 登録 ＆ App Store Connect 準備",
        intro:
          "個人・法人ともに年間 $99（自動更新）が必要です。現在は Apple Developer アプリ（iPhone/iPad/Mac）からの本人確認手続きが最もスムーズで承認が早いです。",
        steps: [
          {
            title: "2ファクタ認証済み Apple Account ＆ Developerアプリで申請",
            desc: "iPhoneまたはMacの公式「Apple Developer」アプリから申し込むと、運転免許証・パスポートの撮影による本人確認がその場で完結し、個人なら通常1〜2営業日で有効化されます。"
          },
          {
            title: "法人（Organization）登録は D-U-N-S 番号＋電話確認が必須",
            desc: "法人名義でストア表示したい場合はD-U-N-S番号が必須。Apple担当者から代表電話への在籍確認コールが入るため、登記情報とWebサイトの連絡先を一致させておきます。"
          },
          {
            title: "App Store Connect でアプリレコードを作成 ＆ 税務・口座登録",
            desc: "Bundle ID（例: `com.example.myapp`）をIdentifiersに登録後、App Store Connectで新規アプリを作成。有料アプリ・課金を行う場合は「ビジネス」画面で銀行口座・米国税務フォーム（W-8BEN）を承認させます。"
          }
        ],
        callout: {
          type: "info",
          title: "Small Business Program（手数料 30% → 15%）は必ず事前申請",
          body: "年間収益100万ドル未満の開発者は「App Store Small Business Program」へ申請するだけで課金手数料が半額の15%になります。アカウント有効化直後に申し込んでおきましょう。"
        },
        screen: {
          url: "https://appstoreconnect.apple.com/apps",
          title: "App Store Connect — 新規アプリ作成 ＆ ビジネス契約ステータス (2026)",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#1d1d1f"></span>App Store Connect</div>
                <div class="ui-nav-item is-active">アプリ</div>
                <div class="ui-nav-item">アナリティクス</div>
                <div class="ui-nav-item">ビジネス（契約・税務）</div>
                <div class="ui-nav-item">ユーザーとアクセス</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">新規アプリ登録（New App）</h4>
                  <span class="ui-status-pill ui-pill-ok">Developer Program 有効</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">基本識別子・プラットフォーム</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-grid-2">
                    <div class="ui-field"><span class="ui-field-label">バンドルID（完全一致必須）</span><span class="ui-field-val">com.example.myapp</span></div>
                    <div class="ui-field"><span class="ui-field-label">SKU（社内管理用・非公開）</span><span class="ui-field-val">MYAPP-IOS-2026</span></div>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">契約・税金・口座（Paid Apps Agreement）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>有料アプリ契約（Paid Apps）</span><span class="ui-status-pill ui-pill-ok">有効</span></li>
                    <li><span>W-8BEN 税務フォーム / 日本口座</span><span class="ui-status-pill ui-pill-ok">承認済</span></li>
                    <li><span>Small Business Program (15%)</span><span class="ui-status-pill ui-pill-blue">登録済</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">EU DSA 事業者ステータス（Trader Status）</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">デジタルサービス法コンプライアンス</span>
                    <span class="ui-field-val">申告済（EU圏配信する場合は必須設定）</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "Bundle ID は公開後に変更不可",
              body: "Xcodeプロジェクトの `PRODUCT_BUNDLE_IDENTIFIER` と1文字でも異なるとアップロードできません。逆ドメイン形式（`jp.example.appname`）で恒久的に使えるIDを決めてください。"
            },
            {
              id: "2",
              title: "Paid Apps契約が「有効」でないと課金テストも動かない",
              body: "有料アプリ契約・口座・税務が未完了のままだと、StoreKit 2で商品一覧を取得しても空配列が返ります。課金実装前に必ず「有効（Active）」にしておきましょう。"
            },
            {
              id: "3",
              title: "EU配信時のDSA（Trader Status）申告を忘れずに",
              body: "2025年2月以降、EUのApp Storeで配信する全アプリに事業者ステータス申告が義務化されています。収益化するアプリは原則「Trader（事業者）」として住所・連絡先の確認が必要です（日本限定配信なら非対象）。"
            }
          ]
        }
      },
      {
        id: "signing",
        label: "証明書・Xcode 26署名",
        heading: "2. 証明書・Provisioning Profile・PrivacyInfo.xcprivacy",
        intro:
          "2026年4月28日以降、App Store Connectへのアップロードは **Xcode 26以降（iOS 26 SDK）** が必須です。証明書管理は原則「Automatically manage signing」＋CI/CD用のApp Store Connect API Key（`.p8`）を使うのが現代のベストプラクティスです。",
        steps: [
          {
            title: "Signing & Capabilities で自動署名（Automatic Signing）を設定",
            desc: "Xcodeのターゲット設定で Team を選び `Automatically manage signing` をONにします。Push通知・Sign in with Apple・In-App Purchase などの Capability もここで追加します。"
          },
          {
            title: "`PrivacyInfo.xcprivacy`（プライバシーマニフェスト）を同梱",
            desc: "`UserDefaults`・ファイルタイムスタンプ・ディスク容量・起動時間など Apple指定の **Required Reason APIs** を使うアプリ（およびSDK）は、理由コードを記載した `PrivacyInfo.xcprivacy` が必須です。未記載だとアップロード直後にメール警告・拒否されます。"
          },
          {
            title: "Xcode 26 で Archive → Validate App → Distribute App",
            desc: "`Product > Archive` でリリースビルドを作成し、Organizer画面から「Validate App」で事前チェック→「Distribute App > App Store Connect」でアップロード。CI（GitHub Actions / Xcode Cloud）では `.p8` APIキーで自動化できます。"
          }
        ],
        code: {
          title: "PrivacyInfo.xcprivacy 最小必須テンプレート ＆ CLIアップロード",
          content: `<!-- PrivacyInfo.xcprivacy (UserDefaults利用時の必須宣言例) -->
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>NSPrivacyTracking</key><false/>
  <key>NSPrivacyAccessedAPITypes</key>
  <array>
    <dict>
      <key>NSPrivacyAccessedAPIType</key>
      <string>NSPrivacyAccessedAPICategoryUserDefaults</string>
      <key>NSPrivacyAccessedAPITypeReasons</key>
      <array><string>CA92.1</string></array>
    </dict>
  </array>
</dict>
</plist>

# CI/CD用: App Store Connect API Key (.p8) でのアーカイブ＆アップロード
xcodebuild -scheme MyApp -configuration Release -archivePath build/MyApp.xcarchive archive
xcodebuild -exportArchive -archivePath build/MyApp.xcarchive \\
  -exportOptionsPlist ExportOptions.plist -exportPath build/ipa \\
  -authenticationKeyPath AuthKey_XXXXXX.p8 \\
  -authenticationKeyID XXXXXX -authenticationKeyIssuerID YOUR-ISSUER-UUID`
        },
        screen: {
          url: "Xcode 26.2 — Organizer › Archives › Distribute App",
          title: "Xcode 26 — Signing & Archive 配信ウィザード (2026)",
          html: `
            <div class="ui-shell ui-xcode">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#38bdf8"></span>Xcode 26</div>
                <div class="ui-nav-item is-active">Archives</div>
                <div class="ui-nav-item">Signing &amp; Capabilities</div>
                <div class="ui-nav-item">TestFlight Feedback</div>
                <div class="ui-nav-item">Crashes</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">MyApp 1.0.0 (Build 42) — Distribution</h4>
                  <span class="ui-status-pill ui-pill-blue">iOS 26.0 SDK ✓</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">コード署名 ＆ プロビジョニング</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-grid-2">
                    <div class="ui-field"><span class="ui-field-label">Certificate</span><span class="ui-field-val">Apple Distribution (自動管理)</span></div>
                    <div class="ui-field"><span class="ui-field-label">Profile</span><span class="ui-field-val">iOS Team Store Provisioning</span></div>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">PrivacyInfo.xcprivacy ＆ バイナリ検証</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>Required Reason APIs (UserDefaults: CA92.1)</span><span class="ui-status-pill ui-pill-ok">一致 ✓</span></li>
                    <li><span>Info.plist 権限文言 (NSCameraUsageDescription等)</span><span class="ui-status-pill ui-pill-ok">記載済</span></li>
                    <li><span>dSYM シンボル同梱（クラッシュ解析）</span><span class="ui-status-pill ui-pill-ok">ON</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">App Store Connect へ配信</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-btn-row">
                    <span class="ui-btn" style="background:#3f3f46;color:#f8fafc;border-color:#52525b;">Validate App</span>
                    <span class="ui-btn ui-btn-apple">Distribute App ▸</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "手動証明書（.p12）の地獄を避けて自動署名 or Fastlane Matchへ",
              body: "個人開発ならXcodeのAutomatic Signing一択。チーム開発・CIではApp Store Connect API Key（`.p8`）か Fastlane Match を使うと証明書の期限切れ・競合トラブルを防げます。"
            },
            {
              id: "2",
              title: "Info.plistの権限理由文言は「具体的な機能名」を書く",
              body: "「写真にアクセスします」だけの曖昧な文言は Guideline 5.1.1 で即リジェクトされます。「プロフィールアイコンを設定するために写真ライブラリを使用します」のように具体例を書いてください。"
            },
            {
              id: "3",
              title: "アップロード前に必ず「Validate App」を実行",
              body: "Validate App を先に通すことで、アプリアイコンのアルファチャンネル混入、SDKバージョン不足、プライバシーマニフェスト漏れを送信前にローカル検知できます。"
            }
          ]
        }
      },
      {
        id: "review",
        label: "審査提出・ガイドライン",
        heading: "3. App Store Connect 審査提出 ＆ 初回一発通過のコツ",
        intro:
          "Appleの審査官は実際にアプリを起動して全画面を触ります。**審査メモ（App Review Information）の丁寧さ** と **スクリーンショット・プライバシー栄養ラベルの整合性** が通過スピードを決定づけます。",
        steps: [
          {
            title: "TestFlight で実機検証 ＆ iPadレイアウトも確認",
            desc: "アップロード後、まず TestFlight の内部テストで実機インストールし、初回起動・課金復元・オフライン挙動・iPad互換モード（iPhone専用でも審査官はiPadで起動して確認することがある！）を必ずチェックします。"
          },
          {
            title: "輸出コンプライアンス（ITSAppUsesNonExemptEncryption）を設定",
            desc: "通常のHTTPS通信のみであれば `Info.plist` に `ITSAppUsesNonExemptEncryption = NO` を書いておくと、毎回アップロード時に暗号化質問へ答える手間を省けます。"
          },
          {
            title: "審査メモに操作手順・デモアカウント・課金確認手順を明記",
            desc: "ログイン必須ならID/PW（SNSログインのみ不可）、位置情報やハードウェア連携があるなら動画URLを審査メモに記載。SNSログイン（Google/LINE等）を提供する場合は **Sign in with Apple の併設が必須（Guideline 4.8）** です。"
          }
        ],
        screen: {
          url: "https://appstoreconnect.apple.com/apps/6400000001/distribution/ios/version/inflight",
          title: "App Store Connect — 1.0 提出準備 ＆ 審査情報入力画面",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#1d1d1f"></span>App Store</div>
                <div class="ui-nav-item is-active">1.0 提出準備中</div>
                <div class="ui-nav-item">アプリのプライバシー</div>
                <div class="ui-nav-item">価格および配信状況</div>
                <div class="ui-nav-item">サブスクリプション</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">iOS App 1.0 — 審査提出フォーム</h4>
                  <span class="ui-status-pill ui-pill-blue">提出準備完了</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">スクリーンショット（6.9インチ必須）＆ ビルド</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>iPhone 6.9" ディスプレイ (1320×2868px)</span><span class="ui-status-pill ui-pill-ok">5枚 登録済</span></li>
                    <li><span>ビルド 1.0.0 (42) · 輸出コンプライアンス</span><span class="ui-status-pill ui-pill-ok">免除 (NO)</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">App Review に関する情報（超重要）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-grid-2">
                    <div class="ui-field"><span class="ui-field-label">サインインが必要 ✓</span><span class="ui-field-val">review@example.com / Test2026!</span></div>
                    <div class="ui-field"><span class="ui-field-label">審査メモ</span><span class="ui-field-val">課金画面は設定＞Proから確認可</span></div>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">バージョンリリース方式</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-btn-row">
                    <span class="ui-btn">承認後に手動リリース ✓</span>
                    <span class="ui-btn ui-btn-apple">審査へ提出</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "スクリーンショットにAndroid端末枠や未実装UIを入れない",
              body: "他社OS（Android）のステータスバーや、実アプリに存在しない架空機能・ダミーテキスト（Lorem Ipsum）が写っていると Guideline 2.3.3 でリジェクトされます。現在は6.9インチを登録すれば下位サイズへ自動スケール可能です。"
            },
            {
              id: "2",
              title: "審査メモを英語＋日本語で簡潔に書くと往復が減る",
              body: "海外の審査官が担当することも多いため、デモアカウントや特殊機能の操作手順、アカウント削除の場所を英語でも添えると一発通過率が大きく向上します。"
            },
            {
              id: "3",
              title: "初回は「手動リリース」推奨",
              body: "「自動的にリリース」だと深夜に審査通過した瞬間に公開されます。プレスリリースやWebサイト更新と合わせたい場合は「このバージョンを手動でリリース」を選びましょう。"
            }
          ]
        }
      },
      {
        id: "billing",
        label: "課金・StoreKit 2",
        heading: "4. StoreKit 2 課金実装 ＆ サブスクリプション審査要件",
        intro:
          "新規実装は JWS署名によるローカル検証が可能な **StoreKit 2** 一択です。サブスクリプション画面の表記ルール（自動更新の明示・利用規約/プライバシーポリシーリンク・**復元ボタン**）は審査で100%チェックされます。",
        steps: [
          {
            title: "StoreKit 2 での購入・トランザクション監視・復元実装",
            desc: "アプリ起動時に `Transaction.updates` を常時監視し、購入完了後は必ず `transaction.finish()` を呼びます。機種変更時のために **`AppStore.sync()` を呼ぶ「購入を復元（Restore Purchases）」ボタン** をペイウォール画面に必ず配置します。"
          },
          {
            title: "初回提出時はアプリ本体と「同じ提出物」に課金アイテムを紐付け",
            desc: "初回リリース時、App Store Connectのアプリバージョン画面の「アプリ内課金およびサブスクリプション」セクションに課金商品を明示的に添付しないと、審査官が課金テストできずリジェクトされます。"
          },
          {
            title: "日本スマホ新法（MSCA）対応の代替決済オプション",
            desc: "2025年12月施行のMSCAにより、日本国内配信のiOSアプリでは通常のStoreKit課金（Small Business 15% / 標準30%）に加え、外部決済プロセッサやWebリンク誘導（ストアサービス手数料15%/10%、5%軽減）の選択も可能になりました。ただし外部リンク遷移にはApple所定の警告シート表示・7日間売上の報告義務・13歳未満制限が伴うため、まずは標準StoreKit 2＋Small Business 15%が最も低コストで運用しやすいです。"
          }
        ],
        code: {
          title: "StoreKit 2 購入・復元・検証の最小Swiftコード (iOS 15+ / Xcode 26)",
          content: `import StoreKit

@MainActor
final class BillingManager: ObservableObject {
    func purchase(productId: String) async throws -> Bool {
        let products = try await Product.products(for: [productId])
        guard let product = products.first else { return false }

        let result = try await product.purchase()
        switch result {
        case .success(let verification):
            // StoreKit 2 が JWS 署名を自動検証
            let transaction = try verification.payloadValue
            await unlockEntitlement(for: transaction.productID)
            await transaction.finish() // 必須: 完了通知
            return true
        case .userCancelled, .pending:
            return false
        @unknown default:
            return false
        }
    }

    // 審査必須: 「購入を復元」ボタンから呼び出す
    func restorePurchases() async throws {
        try await AppStore.sync()
    }
}`
        },
        screen: {
          url: "https://appstoreconnect.apple.com/apps/6400000001/distribution/subscriptions",
          title: "App Store Connect — サブスクリプション設定 ＆ ペイウォール必須要素",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#1d1d1f"></span>収益化</div>
                <div class="ui-nav-item is-active">サブスクリプション</div>
                <div class="ui-nav-item">アプリ内課金</div>
                <div class="ui-nav-item">プロモーションコード</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">サブスクリプショングループ：Pro Access</h4>
                  <span class="ui-status-pill ui-pill-ok">審査提出可能</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">登録済みアイテム ＆ ローカライズ</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>pro_monthly（月額 ¥680 · 1か月）</span><span class="ui-status-pill ui-pill-ok">準備完了</span></li>
                    <li><span>pro_yearly（年額 ¥6,800 · 1年）</span><span class="ui-status-pill ui-pill-ok">準備完了</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">審査で100%見られるペイウォール必須項目 (Guideline 3.1.2)</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>金額・課金周期（月額/年額）の明瞭表示</span><span class="ui-status-pill ui-pill-ok">必須</span></li>
                    <li><span>「購入を復元」ボタン（AppStore.sync）</span><span class="ui-status-pill ui-pill-ok">必須</span></li>
                    <li><span>利用規約（EULA）＆ プライバシーポリシー リンク</span><span class="ui-status-pill ui-pill-ok">必須</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">審査用スクリーンショット（Review Screenshot）</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-dropzone">
                    <span><strong>paywall_review.png</strong>（課金UIのスクショ）</span>
                    <span class="ui-status-pill ui-pill-ok">アップロード済</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "ステータスが「メタデータが不足しています」のままでは審査不可",
              body: "各課金アイテムについて「配信地域」「価格」「ローカライズ表示名/説明」「審査用スクリーンショット」の4点が揃うと『審査提出可能』に変わります。"
            },
            {
              id: "2",
              title: "利用規約（EULA）リンクはアプリ内とストア説明欄の両方に設置",
              body: "Apple標準EULAを使う場合でも、サブスクリプション購入画面およびApp Store説明文（またはEULA欄）にタップ可能な利用規約・プライバシーポリシーのリンクがないと Guideline 3.1.2(c) で高確率リジェクトされます。"
            },
            {
              id: "3",
              title: "ローカルテストは Xcode の StoreKit Configuration File が爆速",
              body: "Xcode内で `.storekit` ファイルを作れば、App Store Connectに繋がずに課金成功・解約・更新失敗・返金の全パターンをオフラインで即座にテストできます。"
            }
          ]
        }
      }
    ]
  },

  {
    id: "microsoft-store",
    category: "app",
    shortName: "Microsoft Store",
    name: "Microsoft Store（Windows）",
    tagClass: "tag-ms",
    dotColor: "#0067b8",
    feeBadge: "$0（完全無料）",
    badges: ["個人・法人とも登録無料", "MSIX自動署名 / Win32対応", "独自課金は手数料0%"],
    summary:
      "2025年9月に個人、2026年5月に法人も登録料が完全無料（$0）化！MSIXなら高価なEV署名証明書不要でストアが自動署名し、非ゲームアプリは独自課金（Stripe等）で手数料0%・収益100%還元が可能です。",
    quickFacts: [
      { label: "登録費", value: "$0（個人・法人とも無料）" },
      { label: "審査目安", value: "通常 1〜3営業日" },
      { label: "パッケージ", value: "MSIX / .exe / .msi / PWA" }
    ],
    stages: [
      {
        id: "account",
        label: "無料アカウント登録",
        heading: "1. Partner Center 無料開発者アカウント開設（2026年最新）",
        intro:
          "かつて個人$19・法人$99かかっていた登録料は完全撤廃され、**個人・法人どちらも登録費 $0・クレジットカード不要** で始められます（2026年最新オンボーディング）。",
        steps: [
          {
            title: "storedeveloper.microsoft.com から「無料で開始」を選択",
            desc: "個人のMicrosoftアカウント（MSA）または法人のMicrosoft Entra IDでサインイン。「個人開発者（Individual）」または「法人（Company）」を選びます。"
          },
          {
            title: "政府発行ID＋セルフィーによるオンライン本人確認",
            desc: "個人開発者はスマートフォンのカメラでパスポート／運転免許証と顔写真を撮影して本人確認（通常数分〜数時間で完了）。法人はドメイン所有確認と登記情報の検証を行います。"
          },
          {
            title: "Partner Center「アプリとゲーム」からアプリ名を予約",
            desc: "アカウント有効化後、「新しい製品を作成」でストア上のアプリ名を予約します。ここで発行される `Package Identity Name` と `Publisher ID`（`CN=...`）をMSIXマニフェストに設定します。"
          }
        ],
        callout: {
          type: "ok",
          title: "MSIX配布なら年間数万円のコード署名証明書が不要！",
          body: "Web直配布の `.exe` は SmartScreen 警告を消すために高価なEV証明書やTrusted Signingが必要ですが、Microsoft Store 経由の **MSIX** なら Microsoft が自動で信頼済み署名を付与してくれるため SmartScreen 警告が一切出ません。"
        },
        screen: {
          url: "https://partner.microsoft.com/dashboard/windows/onboarding",
          title: "Microsoft Partner Center — 登録料無料オンボーディング (2026)",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0067b8"></span>Partner Center</div>
                <div class="ui-nav-item is-ms is-active">アカウント設定</div>
                <div class="ui-nav-item">アプリとゲーム</div>
                <div class="ui-nav-item">支払いと税務</div>
                <div class="ui-nav-item">Microsoft Edge</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">Microsoft Store 開発者登録</h4>
                  <span class="ui-status-pill ui-pill-ok">登録料 $0 · クレカ不要</span>
                </div>
                <div class="ui-grid-2">
                  <div class="ui-block" data-spot="1">
                    <div class="ui-block-head">
                      <span class="ui-block-title">個人 / 法人とも無料化</span>
                      <span class="spot-pin">1</span>
                    </div>
                    <ul class="ui-check-list">
                      <li><span>個人開発者登録費</span><span class="ui-status-pill ui-pill-ok">$0（2025/9〜）</span></li>
                      <li><span>法人開発者登録費</span><span class="ui-status-pill ui-pill-ok">$0（2026/5〜）</span></li>
                    </ul>
                  </div>
                  <div class="ui-block" data-spot="2">
                    <div class="ui-block-head">
                      <span class="ui-block-title">本人確認（Identity Verification）</span>
                      <span class="spot-pin">2</span>
                    </div>
                    <ul class="ui-check-list">
                      <li><span>政府発行ID + セルフィー</span><span class="ui-status-pill ui-pill-ok">認証完了 ✓</span></li>
                      <li><span>パブリッシャー表示名</span><span>登録済</span></li>
                    </ul>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">製品ID情報（MSIXマニフェストへ転記）</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">Package/Identity/Publisher</span>
                    <span class="ui-field-val">CN=8A1F3C90-4B2E-4D7A-9C12-001122334455</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "2025〜2026年で個人・法人とも完全無料に刷新",
              body: "以前はクレジットカード決済での登録料が参入障壁でしたが、現在は約200の国と地域で個人・法人ともに完全無料化されました。Windows開発者ならまずアカウントを作っておいて損はありません。"
            },
            {
              id: "2",
              title: "本人確認の氏名表記はIDと完全一致させる",
              body: "パスポート等と登録名のローマ字・順序が食い違うと自動確認が保留になります。完了後、Partner Center上に「アプリとゲーム」メニューが反映されるまで数時間かかる場合があります。"
            },
            {
              id: "3",
              title: "CN=... のPublisher値はPartner Centerからコピー",
              body: "MSIXパッケージの `Package.appxmanifest` にある `Identity Name` と `Publisher` は、Partner Centerの「製品管理 > 製品ID」に表示される値と完全一致させないとアップロード時にエラーになります。"
            }
          ]
        }
      },
      {
        id: "packaging",
        label: "MSIX / Win32 作成",
        heading: "2. MSIX パッケージ作成（または Win32 `.exe`/`.msi` 登録）＆ WACK テスト",
        intro:
          "Microsoft Storeは **MSIX（`.msix` / `.msixbundle`）** と **従来型 Win32（`.exe` / `.msi` のURL指定）** の両方に対応しています。インストール体験・自動更新・ストア自動署名の観点では **MSIX** が圧倒的に推奨です。",
        steps: [
          {
            title: "MSIXビルド（Visual Studio / Flutter / Electron / MakeAppx）",
            desc: "Visual Studioの「ストアと関連付け → アプリパッケージの作成」なら自動で `.msixupload` を生成できます。Flutterは `msix` パッケージ、Electronは `electron-builder` の `appx` ターゲット、Rust/TauriやC++は `MakeAppx.exe` で生成可能です。"
          },
          {
            title: "Win32（`.exe` / `.msi`）を選ぶ場合の条件",
            desc: "自社HTTPSサーバーに署名済みインストーラーを配置し、Partner CenterにURLと **サイレントインストール引数**（例: Inno Setupなら `/VERYSILENT /SUPPRESSMSGBOXES`、NSISなら `/S`）を登録します。"
          },
          {
            title: "WACK（Windows App Certification Kit）で事前テスト",
            desc: "Windows SDK付属の WACK をローカルで実行し、クラッシュ・禁止API・マニフェスト不備・アイコンサイズ漏れを提出前に100%潰しておきます。"
          }
        ],
        code: {
          title: "AppxManifest.xml 重要箇所 ＆ MakeAppx.exe パッケージ生成",
          content: `<!-- Package.appxmanifest (Partner Center 製品IDと完全一致させる) -->
<Identity Name="12345YourPublisher.MyWindowsApp"
          Publisher="CN=8A1F3C90-4B2E-4D7A-9C12-001122334455"
          Version="1.0.0.0"
          ProcessorArchitecture="x64" />

<!-- Win32デスクトップアプリがフル権限で動作するための必須Capability -->
<Capabilities>
  <rescap:Capability Name="runFullTrust" />
</Capabilities>

# Windows SDK の MakeAppx.exe で .msix を生成
MakeAppx.exe pack /d ./dist-msix /p ./MyWindowsApp_1.0.0.0_x64.msix

# ローカル検証用: Windows App Certification Kit (WACK) をCLI実行
appcert.exe test -appxpackagepath ./MyWindowsApp_1.0.0.0_x64.msix -reportoutputpath ./wack-report.xml`
        },
        screen: {
          url: "https://partner.microsoft.com/dashboard/products/9NBLGGH00001/submissions/1/packages",
          title: "Microsoft Partner Center — パッケージ提出 ＆ WACK認定画面",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0067b8"></span>Submission 1</div>
                <div class="ui-nav-item">価格と配信状況</div>
                <div class="ui-nav-item">プロパティ / 年齢制限</div>
                <div class="ui-nav-item is-ms is-active">パッケージ</div>
                <div class="ui-nav-item">ストア登録情報</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">パッケージのアップロード（MSIX / Win32）</h4>
                  <span class="ui-status-pill ui-pill-ok">WACK 事前テスト合格</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">MSIX / MSIXUpload（ストア自動署名・推奨）</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-dropzone">
                    <span><strong>MyApp_1.0.0.0_x64_arm64.msixbundle</strong> (42.8 MB)</span>
                    <span class="ui-status-pill ui-pill-ok">検証済 ✓</span>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">（代替）Win32 .exe / .msi パッケージ URL登録</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <div class="ui-grid-2">
                    <div class="ui-field"><span class="ui-field-label">インストーラーURL</span><span class="ui-field-val">https://cdn.example.com/setup.exe</span></div>
                    <div class="ui-field"><span class="ui-field-label">サイレント引数</span><span class="ui-field-val">/VERYSILENT /NORESTART</span></div>
                  </div>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">バージョン番号ルール（4桁必須）</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">Store提出ルール</span>
                    <span class="ui-field-val">1.0.0.0 → 更新時は 1.0.1.0（4桁目はストア予約のため .0 固定）</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "MSIXはストアに上げるとき署名なしでOK（自動署名される）",
              body: "ローカルテスト時だけ自己署名証明書で署名し、Partner Centerへ提出するパッケージはMicrosoftが公式証明書で署名してくれます。x64とARM64の両対応を `.msixbundle` にまとめるとCopilot+ PC対応も完璧です。"
            },
            {
              id: "2",
              title: "Win32 .exe/.msi のサイレント引数が動かないと即リジェクト",
              body: "Microsoft Store（wingetバックエンド）はバックグラウンドで無音インストールを行います。ダイアログが出て止まるインストーラーは認定テストで落ちるため、事前にコマンドプロンプトで無音完走を確認してください。"
            },
            {
              id: "3",
              title: "MSIXの4桁目（Revision）は必ず 0 にする",
              body: "Microsoft Storeの仕様上、パッケージの4番目の数字（`Major.Minor.Build.Revision` の Revision）はストア側が管理するため、開発者側は常に `.0`（例: `1.2.3.0`）にする必要があります。"
            }
          ]
        }
      },
      {
        id: "review-billing",
        label: "審査・課金（100%還元）",
        heading: "3. Microsoft Store 審査通過 ＆ 収益100%還元の独自課金戦略",
        intro:
          "Microsoft Store最大の魅力は **非ゲームアプリにおける独自課金エンジン持ち込み（手数料0%・収益100%還元）** です。もちろん Microsoft Store Commerce（15% / ゲーム12%）によるワンクリック課金も選べます。",
        steps: [
          {
            title: "年齢レーティング（IARC）とプライバシーポリシーURL入力",
            desc: "Partner Centerの「年齢制限」でIARCアンケートに回答（無料・即時発行）。ネットワーク通信を行うアプリはすべてプライバシーポリシーURLの記載が必須です。"
          },
          {
            title: "「認定メモ（Notes for certification）」に動作説明・アカウントを記入",
            desc: "`runFullTrust` 権限を使うデスクトップアプリは「なぜフル権限が必要か（例：ローカルファイルの読み書きとPDF出力のため）」を認定メモに1〜2行書くだけで審査が非常にスムーズになります。"
          },
          {
            title: "課金モデルの選択：Store Commerce vs 独自課金（Stripe等）",
            desc: "サブスクや買い切りライセンスを **Stripe / Paddle / Lemon Squeezy** 等の独自決済で実装すれば **Microsoftへの手数料は 0%** です（ゲームカテゴリのみ12%のStore Commerce必須）。Microsoftの請求代行を使いたい場合は `Windows.Services.Store.StoreContext` で実装します。"
          }
        ],
        screen: {
          url: "https://partner.microsoft.com/dashboard/products/9NBLGGH00001/submissions/1/overview",
          title: "Microsoft Partner Center — 申請ステータス ＆ 課金モデル選択",
          html: `
            <div class="ui-shell">
              <div class="ui-sidebar">
                <div class="ui-sidebar-brand"><span class="store-dot" style="background:#0067b8"></span>Certification</div>
                <div class="ui-nav-item is-ms is-active">提出の概要</div>
                <div class="ui-nav-item">アドオン（Store課金）</div>
                <div class="ui-nav-item">年齢制限 (IARC)</div>
                <div class="ui-nav-item">認定メモ</div>
              </div>
              <div class="ui-main">
                <div class="ui-topbar">
                  <h4 class="ui-page-title">認定プロセス（Certification）</h4>
                  <span class="ui-status-pill ui-pill-ok">ストア公開準備完了</span>
                </div>
                <div class="ui-block" data-spot="1">
                  <div class="ui-block-head">
                    <span class="ui-block-title">課金方式と手数料（2026年ルール）</span>
                    <span class="spot-pin">1</span>
                  </div>
                  <div class="ui-grid-2">
                    <div class="ui-field"><span class="ui-field-label">非ゲーム × 独自決済 (Stripe等)</span><span class="ui-field-val" style="color:#059669;">手数料 0%（100%還元）</span></div>
                    <div class="ui-field"><span class="ui-field-label">Store Commerce利用時</span><span class="ui-field-val">アプリ 15% / PCゲーム 12%</span></div>
                  </div>
                </div>
                <div class="ui-block" data-spot="2">
                  <div class="ui-block-head">
                    <span class="ui-block-title">認定パイプライン（自動＋手動）</span>
                    <span class="spot-pin">2</span>
                  </div>
                  <ul class="ui-check-list">
                    <li><span>1. プリプロセッシング &amp; セキュリティスキャン</span><span class="ui-status-pill ui-pill-ok">合格</span></li>
                    <li><span>2. テクニカルコンプライアンス / ポリシー審査</span><span class="ui-status-pill ui-pill-ok">合格</span></li>
                    <li><span>3. ストア署名 &amp; グローバル配信</span><span class="ui-status-pill ui-pill-blue">1〜24時間</span></li>
                  </ul>
                </div>
                <div class="ui-block" data-spot="3">
                  <div class="ui-block-head">
                    <span class="ui-block-title">認定メモ（runFullTrust 正当化）</span>
                    <span class="spot-pin">3</span>
                  </div>
                  <div class="ui-field">
                    <span class="ui-field-label">Notes for certification</span>
                    <span class="ui-field-val">runFullTrust is required to edit local PDF/Office files chosen by the user.</span>
                  </div>
                </div>
              </div>
            </div>
          `,
          spots: [
            {
              id: "1",
              title: "Windows・Android横断のSaaS/ツールなら独自課金が圧倒的に有利",
              body: "HisatorNotebookのようなPC/モバイル連携ツールでは、Windows版をMicrosoft Storeで配布しつつ独自決済（Stripe等）でライセンス管理すれば、ストア信頼性（SmartScreen回避）と手数料0%を両立できます。"
            },
            {
              id: "2",
              title: "リジェクトされても原因コードと詳細レポートが返る",
              body: "認定失敗時は Partner Center に「ポリシー10.2.8（クラッシュ）」「11.1（メタデータ不一致）」などの詳細ログとスクリーンショットが届くため、修正して再提出すれば最短翌日に通過します。"
            },
            {
              id: "3",
              title: "runFullTrust 権限の理由を1文添えるだけで通過が安定",
              body: "デスクトップブリッジ（MSIX + runFullTrust）は審査対象になるため、何のためにローカルアクセスが必要かを英語1文で認定メモに書いておくと確認往復を防げます。"
            }
          ]
        }
      }
    ]
  }
];
