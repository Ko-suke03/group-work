/**
- 年間カリキュラム表：詳細モーダル・区分絞り込み制御
- - 即時関数で既存サイトのグローバル変数を汚染しない
 */
(() => {
  const section = document.querySelector(".cur-section");
  if (!section) return;

  const grid = section.querySelector(".cur-grid");
  const modal = section.querySelector(".cur-modal");
  const legend = section.querySelector(".cur-legend");
  if (!grid || !modal) return;

  const ui = {
    badge: modal.querySelector(".cur-badge"),
    title: modal.querySelector(".cur-modal-title"),
    desc: modal.querySelector(".cur-desc"),
    period: modal.querySelector(".js-period"),
    goal: modal.querySelector(".js-goal"),
    output: modal.querySelector(".js-output"),
    booksRow: modal.querySelector(".js-books-row"),
    booksList: modal.querySelector(".js-books"),
  };

  /**
- 各科目の詳細データ（HTMLの data-id と対応）
- - books は配列で複数冊記載可能。空配列 [] にすると「使用教材・参考書」の行ごと非表示になります
   */
  const DETAILS = {
    "java-b": {
      group: "試験対策・IT基礎",
      title: "Java Bronze 試験対策",
      desc: "Javaの基本文法・制御構文・クラスとオブジェクト指向の基礎を体系的に学びます。",
      period: "4月上旬 〜 7月下旬",
      goal: "基本構文とオブジェクト指向の概念を読み書きできる",
      output: "Oracle認定 Java SE Bronze",
      books: ["Java入門テキスト（仮）", "Java SE Bronze 試験対策問題集（仮）"],
    },
    "java-s": {
      group: "試験対策・IT基礎",
      title: "Java Bronze, Silver 試験対策",
      desc: "例外処理・標準API・継承・ラムダ式など実務レベルのJava仕様を演習形式で習得します。",
      period: "8月下旬 〜 3月下旬",
      goal: "実務で通用するJavaの仕様理解と設計基礎を身につける",
      output: "Oracle認定 Java SE Silver",
      books: ["Java SE Silver 試験対策問題集（仮）"],
    },
    "itpass": {
      group: "試験対策・IT基礎",
      title: "ITパスポート 兼 基本情報技術者（科目AB）",
      desc: "IT基礎・情報セキュリティ・ネットワークの原理を横断的に学習し、国家試験の土台を固めます。",
      period: "4月上旬 〜 7月下旬",
      goal: "IT全般・セキュリティ・ネットワークの基礎用語と仕組みを説明できる",
      output: "ITパスポート試験",
      books: ["ITパスポート試験 標準テキスト（仮）", "基本情報技術者 科目A・B 基礎テキスト（仮）"],
    },
    "fe": {
      group: "試験対策・IT基礎",
      title: "基本情報技術者試験対策（科目AB）",
      desc: "科目Aの頻出問題と、科目B（アルゴリズム・プログラミング・セキュリティ）の読解演習を集中的に行います。",
      period: "8月下旬 〜 12月中旬",
      goal: "擬似言語のトレースとセキュリティ事例の判断ができる",
      output: "基本情報技術者試験（FE）",
      books: ["基本情報技術者 科目B アルゴリズム演習書（仮）", "基本情報技術者 過去問題集（仮）"],
    },
    "aws": {
      group: "試験対策・IT基礎",
      title: "基本情報試験対策・AWS",
      desc: "基本情報試験の総仕上げに加え、AWSの基本サービス（EC2・S3・ネットワーク構成等）を学びます。",
      period: "1月中旬 〜 2月下旬",
      goal: "クラウド基盤の基本構成と主要サービスの役割を理解する",
      output: "基本情報技術者試験 / AWS基礎実習",
      books: ["AWSクラウド基礎テキスト（仮）"],
    },
    "html": {
      group: "Web制作・開発",
      title: "HTML, CSS基礎 / Webクリエイター能力認定試験対策",
      desc: "セマンティックなマークアップとレスポンシブ設計の基礎を学び、静的Webサイトを制作します。",
      period: "4月上旬 〜 6月下旬",
      goal: "デザインカンプからレスポンシブ対応の静的ページを組める",
      output: "Webクリエイター能力認定試験 / 静的Webサイト",
      books: ["HTML&CSS Webデザイン基礎テキスト（仮）", "Webクリエイター能力認定試験 公式問題集（仮）"],
    },
    "wp": {
      group: "Web制作・開発",
      title: "WordPress テーマ制作",
      desc: "静的HTMLからWordPressオリジナルテーマを構築し、テンプレート階層やカスタム投稿を実装します。",
      period: "8月下旬 〜 12月中旬",
      goal: "クライアント運用を想定したオリジナルCMSサイトを構築できる",
      output: "WordPressオリジナルテーマ",
      books: ["WordPress テーマ開発実践テキスト（仮）"],
    },
    "php": {
      group: "Web制作・開発",
      title: "PHP",
      desc: "フォーム処理・セッション管理・DB連携など、サーバサイドWebアプリケーションの仕組みを学びます。",
      period: "7月上旬 〜 8月下旬（夏季休校を挟む）",
      goal: "PHPとデータベースを連携した基本的な動的サイトを作れる",
      output: "簡易Webアプリ（問い合わせ・CRUD等）",
      books: ["PHP Webアプリ開発入門テキスト（仮）"],
    },
    "laravel": {
      group: "Web制作・開発",
      title: "Laravel",
      desc: "MVC設計・ルーティング・マイグレーション・Eloquent ORMを用いた実践的な開発を行います。",
      period: "9月上旬 〜 12月中旬",
      goal: "認証機能やDB連携を備えたWebアプリケーションを設計・実装できる",
      output: "Laravel Webアプリケーション",
      books: ["Laravel Webアプリケーション開発実践書（仮）"],
    },
    "js": {
      group: "Web制作・開発",
      title: "JavaScript",
      desc: "DOM操作・イベント制御・非同期通信（fetch）など、ブラウザ上で動くUI実装の基礎を学びます。",
      period: "7月上旬 〜 8月下旬（夏季休校を挟む）",
      goal: "画面操作に応じた動的なUIやAPI連携処理を実装できる",
      output: "インタラクティブUI演習",
      books: ["JavaScript 標準入門テキスト（仮）"],
    },
    "react": {
      group: "Web制作・開発",
      title: "React",
      desc: "コンポーネント設計・Hooksによる状態管理・API連携などモダンフロントエンド開発を習得します。",
      period: "11月下旬 〜 3月下旬",
      goal: "状態管理を伴うSPA（シングルページアプリ）を設計・実装できる",
      output: "Reactフロントエンドアプリ",
      books: ["React フロントエンド開発入門書（仮）"],
    },
    "sql": {
      group: "データ・事務実務",
      title: "SQL言語・データベース設計",
      desc: "正規化・ER図によるテーブル設計と、SELECT・JOIN・集計などのSQLクエリ作成を学びます。",
      period: "8月下旬 〜 11月下旬",
      goal: "業務要件からテーブルを設計し、必要なデータをSQLで抽出できる",
      output: "ER図・DB設計書",
      books: ["SQL・リレーショナルデータベース入門書（仮）"],
    },
    "vba": {
      group: "データ・事務実務",
      title: "ExcelVBA",
      desc: "マクロ記録からVBAの基本構文までを学び、集計・転記など定型業務の自動化基礎を身につけます。",
      period: "11月上旬 〜 11月下旬",
      goal: "繰り返し処理や条件分岐を用いた業務自動化マクロを書ける",
      output: "集計自動化マクロ",
      books: ["Excel VBA 基礎テキスト（仮）"],
    },
    "access": {
      group: "データ・事務実務",
      title: "Access / ExcelVBA",
      desc: "Accessによる業務データベース・フォーム・レポート構築とExcelVBA連携を実践します。",
      period: "12月上旬 〜 2月下旬",
      goal: "小規模業務向けの入力フォーム・帳票出力ツールを構築できる",
      output: "Access業務管理ツール",
      books: ["Microsoft Access 基礎・応用テキスト（仮）"],
    },
    "linux": {
      group: "インフラ・サーバ",
      title: "Linuxコマンド・設定・仮想環境サーバ構築",
      desc: "基本コマンド操作・権限管理・ネットワーク設定から、仮想環境上でのWeb/DBサーバ構築を学びます。",
      period: "8月下旬 〜 3月下旬",
      goal: "CLIでLinux環境を操作し、Webアプリケーションの稼働環境を構築できる",
      output: "仮想環境Web/DBサーバ構築",
      books: ["Linuxコマンド・サーバ構築入門テキスト（仮）"],
    },
    "career": {
      group: "キャリア・実践",
      title: "キャリアコンサルティング",
      desc: "学習の振り返り、志望職種の整理、応募書類・ポートフォリオの個別相談を年4回実施します。",
      period: "4月下旬・7月下旬・11月中旬・2月上旬",
      goal: "自身の強みと志望職種を言語化し、就活スケジュールを具体化できる",
      output: "キャリアシート・応募書類",
      books: [], // 教材なしのためモーダル側で行ごと非表示
    },
    "practice": {
      group: "キャリア・実践",
      title: "就職希望先に合わせた実習・作品制作",
      desc: "Web開発・インフラ・業務システムなど志望職種に合わせ、習得技術を統合した作品を制作します。",
      period: "2月中旬 〜 3月下旬",
      goal: "要件定義から実装・公開までを自走し、面接で説明できる作品を完成させる",
      output: "就活用ポートフォリオ作品",
      books: [],
    },
  };

  /* 1. 凡例クリックによる区分絞り込み（トグル動作） */
  if (legend) {
    const filterButtons = legend.querySelectorAll(".cur-filter");
    legend.addEventListener("click", (e) => {
      const btn = e.target.closest(".cur-filter");
      if (!btn) return;

      const target = btn.dataset.g;
      const next = section.dataset.filter === target ? "" : target;

      if (next) {
        section.dataset.filter = next;
      } else {
        delete section.dataset.filter;
      }

      filterButtons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.g === next));
      });
    });
  }

  /* 2. 科目・面談・実習クリックで詳細モーダルを開く */
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-id]");
    if (!btn) return;

    const item = DETAILS[btn.dataset.id];
    if (!item) return;

    modal.dataset.g = btn.dataset.g;
    ui.badge.textContent = item.group;
    ui.title.textContent = item.title;
    ui.desc.textContent = item.desc;
    ui.period.textContent = item.period;
    ui.goal.textContent = item.goal;
    ui.output.textContent = item.output;

    // 使用教材リストの描画（0件なら行ごと非表示）
    ui.booksList.textContent = "";
    const hasBooks = Array.isArray(item.books) && item.books.length > 0;
    ui.booksRow.hidden = !hasBooks;
    if (hasBooks) {
      item.books.forEach((bookTitle) => {
        const li = document.createElement("li");
        li.textContent = bookTitle;
        ui.booksList.appendChild(li);
      });
    }

    modal.showModal();
  });

  /* 3. 閉じるボタン・背景クリックで閉じる（テキスト選択ドラッグの誤爆は除外） */
  let startedOnBackdrop = false;

  modal.addEventListener("pointerdown", (e) => {
    startedOnBackdrop = e.target === modal;
  });

  modal.addEventListener("click", (e) => {
    const isCloseBtn = Boolean(e.target.closest(".cur-close"));
    const isBackdropClick = startedOnBackdrop && e.target === modal;
    if (isCloseBtn || isBackdropClick) modal.close();
    startedOnBackdrop = false;
  });
})();