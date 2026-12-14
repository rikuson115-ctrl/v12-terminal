V12 GARAGE TERMINAL ULTIMATE 3.0 — ST-02
2026-12-14 / 非公式・個人用技術支援Webアプリ

【最初に】
V12_Ultimate_preview.html は単体デモで、画像・CSS・JSを内蔵。WindowsのEdge/Chromeでファイルを開く。PWA導入にはZIPの展開内容を使用する（単体デモではService Workerなし）。

【iPhone 6へ導入】
1. 会社ネットワークや業務アカウントではなく、許可された個人環境で行う。古いiOS端末には機密情報を保存しない。
2. ZIPを展開し、index.html, style.css, data.js, app.js, manifest.json, sw.js, assets/ をHTTPSの静的ホスティングに配置する。
3. GitHub Pages等に公開する場合、アップロードするソースや提供写真が一般に公開されることに注意。写真の権利が未確認なら公開しない。必要なら写真を権利確認済みの同名JPEGへ差し替える。公開先はこの成果物には含まれない。
4. iPhone 6のSafariでサイトのURLを開く。共有→ホーム画面に追加→ホーム画面のアイコンから起動。
5. MORE→設定・診断でCACHEが20/20ファイルになり、制御中であることを確認する。表示はキャッシュ存在の確認のみ。機内モードでアプリを終了し、再起動して時計・計算・写真・メモを試験する。iOS 12のPWA制約、容量不足・OSによるキャッシュ消去でオフライン起動できない場合がある。
6. Ver.2から同一URLを更新する場合は、旧キャッシュの影響を避けるため新規のURL/フォルダを推奨。旧データは必要に応じてコピー。Ver.2のメモとチェックを同一オリジンのlocalStorageから参照する処理あり（旧タイマー等は移行対象外）。

【操作】
STRADA: 時刻・退勤目標まで・完了した集中時間・タスク数
SPORT: 電気計算・通信解析・公式・試験記録
CORSA: 集中タイマーを主メーターに表示
EGO: 8色、3種類のメーター、内装3種、自由キー6個
GARAGE: 提供写真10枚・お気に入り・12車種の概要（写真の車種は外観推定）
NOTTE: 夜間向けの暗い配色（端末の物理輝度は変えない）
MORE: 公式集、試験記録、ガレージ、タスク・メモ、設定・診断
起動音を含む合成音8種類は初期OFF。設定で個別に切替。iOSの音声再生制約あり。
設定→V12 EDITIONを5回押すとSECRET GARAGE（GOLD/SVJ/MIDNIGHT）が開く。記念日は設定日に星印を表示。SHOWROOM、SHUTDOWNは表示上のモードのみで端末の電源操作はしない。

【計算・記録】
電気計算57種類、通信19ツール、公式・知識131項目（計算機へのリンク付き項目を含む）。Modbusはフレームの生成・検算・解析だけで送信はしない。計算例と前提を表示。電圧降下・短絡・力率改善等は参考計算であり、実設備の設計・保護設定・安全判断には機器仕様と適用規格等を別途確認。漏れ電流の単純計算はIo/Iorの実測判定ではない。
集中記録は完了した5分休憩以外のプリセットを集計（実際の仕事時間を自動検知するものではない）。タイマーのバックグラウンド通知・音は保証しない。時刻変更の影響を受ける。
試験記録は1試験500件、測定値が同じ単位なら最大・最小・平均・グラフを表示。PASS/FAILは手動。CSVをテキストでも生成（古いSafariはファイル保存不可の場合あり）。
計算履歴100件、集中履歴1000件、ラップ100件。メモ、タスク等はlocalStorage。バックアップJSONを生成して安全な個人環境に保存。復元時は既存データを置換。データ消去・OSの容量管理により消える可能性あり。

【実機試験】
Safari表示 → 6モード → 時計・タイマー → 例題入力で三相200V/10A/PF0.8=2.77128kW → Modbus CRC 01 03 00 00 00 0A = C5 CD → メモ再起動 → オフライン再起動 → 縦/横 → 30分以上の発熱・充電確認。
バッテリー膨張、液晶浮き、異常発熱があれば使用中止。卓上補助端末であり正式な監視装置ではない。

【検証・制約】
開発環境ではChromiumの375×667相当で単体HTMLのUI試験。57計算・19通信ツールの例題実行、三相電力・CRCの既知値、CSV生成、バックアップ形式検証を実施。環境のブラウザ制限でHTTP/File直接ナビゲーション・PWAオフライン試験はできなかった。iOS 12実機、実際の永続保存、音量・音声、長時間負荷は未検証。公式の完全な車両諸元表、写真の権利、車種の厳密な同定は未確定。

【参考資料】
Modbus Organization: https://www.modbus.org/modbus-specifications
Lamborghini history: https://www.lamborghini.com/en-en/history
Milestones: https://www.lamborghini.com/en-en/history/milestones
Aventador: https://www.lamborghini.com/en-en/history/aventador
SVJ: https://www.lamborghini.com/en-en/history/aventador-svj
Centenario: https://www.lamborghini.com/en-en/masterpieces/centenario
SC20: https://www.lamborghini.com/en-en/motorsport/motorsport-models/sc20
Revuelto: https://www.lamborghini.com/en-en/models/revuelto-models/revuelto
