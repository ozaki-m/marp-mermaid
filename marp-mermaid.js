#!/usr/bin/env node

// Copyright (c) 2025 masanori ozaki
//
// Released under the MIT license
//
// https://opensource.org/licenses/mit-license.php

// Marp Mermaid Converter - スタンドアロン版
// グローバルインストールされたpuppeteerを使用

const fs = require("fs");
const { execSync } = require("child_process");
const path = require("path");

// puppeteerのパスを動的に解決
function findPuppeteer() {
  try {
    // グローバルインストールされたpuppeteerを探す
    const { execSync } = require("child_process");
    const globalNodeModules = execSync("npm root -g", {
      encoding: "utf8",
    }).trim();
    const puppeteerPath = path.join(globalNodeModules, "puppeteer");

    if (fs.existsSync(puppeteerPath)) {
      return require(puppeteerPath);
    }
  } catch (error) {
    // フォールバック: 相対パスで探す
    try {
      return require("puppeteer");
    } catch (e) {
      console.error("❌ エラー: puppeteerが見つかりません");
      console.error("以下のコマンドでインストールしてください:");
      console.error("npm install -g puppeteer");
      process.exit(1);
    }
  }
}

const puppeteer = findPuppeteer();

// 図表タイプの設定
const DIAGRAM_TYPES = {
  GANTT: {
    name: "gantt",
    displayName: "ガントチャート",
    minWidth: 1000,
    minHeight: 400,
    timeout: 30000,
    padding: 20,
    hasSvgOverride: true,
  },
  TIMELINE: {
    name: "timeline",
    displayName: "タイムライン",
    minWidth: 1000,
    minHeight: 400,
    timeout: 30000,
    padding: 20,
    hasSvgOverride: true,
  },
  SEQUENCE: {
    name: "sequencediagram",
    displayName: "シーケンス図",
    minWidth: 800,
    minHeight: 400,
    timeout: 25000,
    padding: 15,
    hasSvgOverride: true,
  },
  ER: {
    name: "erdiagram",
    displayName: "ER図",
    minWidth: 600,
    minHeight: 400,
    timeout: 20000,
    padding: 15,
    hasSvgOverride: false,
  },
  FLOWCHART: {
    name: "flowchart",
    displayName: "フローチャート",
    minWidth: 500,
    minHeight: 300,
    timeout: 15000,
    padding: 10,
    hasSvgOverride: false,
  },
  STATE: {
    name: "statediagram",
    displayName: "状態図",
    minWidth: 600,
    minHeight: 400,
    timeout: 20000,
    padding: 15,
    hasSvgOverride: false,
  },
  CLASS: {
    name: "classdiagram",
    displayName: "クラス図",
    minWidth: 700,
    minHeight: 500,
    timeout: 25000,
    padding: 20,
    hasSvgOverride: false,
  },
  PIE: {
    name: "pie",
    displayName: "円グラフ",
    minWidth: 500,
    minHeight: 500,
    timeout: 15000,
    padding: 10,
    hasSvgOverride: false,
  },
  GIT: {
    name: "gitgraph",
    displayName: "Gitグラフ",
    minWidth: 800,
    minHeight: 400,
    timeout: 25000,
    padding: 20,
    hasSvgOverride: true,
  },
  JOURNEY: {
    name: "journey",
    displayName: "ユーザージャーニー図",
    minWidth: 900,
    minHeight: 400,
    timeout: 25000,
    padding: 20,
    hasSvgOverride: true,
  },
};

// デフォルト設定
const DEFAULT_CONFIG = {
  timeout: 15000,
  padding: 10,
  minWidth: 500,
  minHeight: 300,
  hasSvgOverride: false,
};

// Mermaid設定
const MERMAID_CONFIG = {
  startOnLoad: true,
  theme: "default",
  securityLevel: "loose",
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: "basis",
  },
  sequence: {
    useMaxWidth: true,
    diagramMarginX: 50,
    diagramMarginY: 10,
    actorMargin: 50,
    width: 150,
    height: 65,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    mirrorActors: true,
    bottomMarginAdj: 1,
    rightAngles: false,
    showSequenceNumbers: false,
  },
  er: {
    useMaxWidth: true,
    diagramPadding: 20,
    layoutDirection: "TB",
    minEntityWidth: 100,
    minEntityHeight: 75,
    entityPadding: 15,
    stroke: "gray",
    fill: "lightgray",
    fontSize: 12,
  },
  gantt: {
    useMaxWidth: true,
    leftPadding: 50,
    gridLineStartPadding: 10,
    fontSize: 11,
    sectionFontSize: 24,
    numberSectionStyles: 4,
  },
  timeline: {
    useMaxWidth: true,
  },
  pie: {
    useMaxWidth: true,
    textPosition: 0.5,
  },
  gitgraph: {
    useMaxWidth: true,
    theme: "base",
    themeVariables: {
      primaryColor: "#ff0000",
    },
  },
  journey: {
    useMaxWidth: true,
    diagramMarginX: 50,
    diagramMarginY: 10,
  },
  state: {
    useMaxWidth: true,
  },
  classDiagram: {
    useMaxWidth: true,
  },
};

class MarpMermaidConverter {
  constructor() {
    this.browser = null;
    this.imagesDir = "images";
  }

  async init() {
    this.browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    if (!fs.existsSync(this.imagesDir)) {
      fs.mkdirSync(this.imagesDir);
    }
  }

  // 図表タイプを判定する
  detectDiagramType(diagramCode) {
    const diagramText = diagramCode.trim().toLowerCase();

    // 各図表タイプの判定ロジック
    const typeChecks = [
      {
        type: DIAGRAM_TYPES.GANTT,
        check: () => diagramText.startsWith("gantt"),
      },
      {
        type: DIAGRAM_TYPES.TIMELINE,
        check: () =>
          diagramText.includes("timeline") || diagramText.includes("gantt"),
      },
      {
        type: DIAGRAM_TYPES.SEQUENCE,
        check: () =>
          diagramText.startsWith("sequencediagram") ||
          diagramText.includes("participant") ||
          diagramText.includes("actor"),
      },
      {
        type: DIAGRAM_TYPES.ER,
        check: () =>
          diagramText.startsWith("erdiagram") ||
          diagramText.startsWith("er") ||
          diagramText.includes("entity"),
      },
      {
        type: DIAGRAM_TYPES.FLOWCHART,
        check: () =>
          diagramText.startsWith("flowchart") ||
          diagramText.startsWith("graph"),
      },
      {
        type: DIAGRAM_TYPES.STATE,
        check: () =>
          diagramText.startsWith("statediagram-v2") ||
          diagramText.startsWith("statediagram") ||
          diagramText.includes("state"),
      },
      {
        type: DIAGRAM_TYPES.CLASS,
        check: () => diagramText.startsWith("classdiagram"),
      },
      { type: DIAGRAM_TYPES.PIE, check: () => diagramText.startsWith("pie") },
      {
        type: DIAGRAM_TYPES.GIT,
        check: () =>
          diagramText.startsWith("gitgraph") ||
          diagramText.startsWith("gitGraph"),
      },
      {
        type: DIAGRAM_TYPES.JOURNEY,
        check: () => diagramText.startsWith("journey"),
      },
    ];

    // 最初にマッチしたタイプを返す
    for (const { type, check } of typeChecks) {
      if (check()) {
        return type;
      }
    }

    // デフォルト設定を返す
    return DEFAULT_CONFIG;
  }

  // 図表タイプに応じたスタイルを生成
  generateDiagramStyles(diagramType) {
    const svgOverride = diagramType.hasSvgOverride
      ? `
        .mermaid svg {
          max-width: none !important;
          width: auto !important;
        }
      `
      : "";

    return `
      .mermaid {
        min-width: ${diagramType.minWidth}px;
        min-height: ${diagramType.minHeight}px;
      }
      ${svgOverride}
    `;
  }

  // HTMLテンプレートを生成
  generateHtmlTemplate(diagramCode, diagramStyles) {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
          <style>
            body { 
              margin: 0; 
              padding: 20px; 
              background: white;
              font-family: Arial, sans-serif;
              overflow: visible;
            }
            .mermaid { 
              text-align: center; 
              background: white;
              width: 100%;
              height: 100%;
              overflow: visible;
            }
            .mermaid svg {
              max-width: 100%;
              height: auto;
              overflow: visible;
            }
            ${diagramStyles}
          </style>
        </head>
        <body>
          <div class="mermaid">${diagramCode}</div>
          <script>
            mermaid.initialize({
              ...${JSON.stringify(MERMAID_CONFIG)},
              theme: 'base',
              securityLevel: 'loose',
              themeVariables: {
                primaryColor: '#1976d2',
                primaryTextColor: '#333',
                primaryBorderColor: '#1976d2',
                lineColor: '#666',
                secondaryColor: '#e3f2fd',
                tertiaryColor: '#f8f9fa',
                background: '#f8f9fa',
                mainBkg: '#ffffff',
                secondBkg: '#e3f2fd',
                tertiaryBkg: '#f3e5f5'
              }
            });
          </script>
        </body>
      </html>
    `;
  }

  // スクリーンショットを取得
  async takeScreenshot(page, diagramName, diagramType) {
    // SVG要素のサイズを取得
    const svgElement = await page.$(".mermaid svg");
    if (!svgElement) {
      throw new Error("SVG element not found");
    }

    const boundingBox = await svgElement.boundingBox();
    if (!boundingBox) {
      throw new Error("Could not get bounding box for SVG");
    }

    // architecture-beta図の場合は最大サイズを拡大
    const maxWidth = 1920;
    const maxHeight = 1080;

    await page.screenshot({
      path: `${this.imagesDir}/${diagramName}.png`,
      clip: {
        x: Math.max(0, boundingBox.x - diagramType.padding),
        y: Math.max(0, boundingBox.y - diagramType.padding),
        width: Math.min(boundingBox.width + diagramType.padding * 2, maxWidth),
        height: Math.min(
          boundingBox.height + diagramType.padding * 2,
          maxHeight
        ),
      },
      type: "png",
    });
  }

  async convertMermaidDiagrams(mdFile) {
    const page = await this.browser.newPage();
    const mdContent = fs.readFileSync(mdFile, "utf8");

    // Mermaid図を抽出して置換
    let modifiedContent = mdContent;
    const mermaidRegex = /```mermaid\n([\s\S]*?)\n```/g;
    let match;
    let diagramCount = 0;

    console.log(`Searching for Mermaid diagrams in ${mdFile}...`);

    while ((match = mermaidRegex.exec(mdContent)) !== null) {
      const diagramCode = match[1];
      const diagramName = `mermaid-diagram-${diagramCount}`;

      console.log(`Processing diagram ${diagramCount + 1}: ${diagramName}`);

      try {
        // 図を生成
        await this.generateMermaidImage(page, diagramCode, diagramName);

        // Markdown内のMermaid図を画像参照に置換
        const imageRef = `![${diagramName}](${this.imagesDir}/${diagramName}.png)`;
        modifiedContent = modifiedContent.replace(match[0], imageRef);

        diagramCount++;
      } catch (error) {
        console.error(
          `Error processing diagram ${diagramCount + 1}:`,
          error.message
        );
        // エラーが発生した場合も処理を続行
        diagramCount++;
      }
    }

    if (diagramCount === 0) {
      console.log("No Mermaid diagrams found in the file.");
    }

    // 修正されたMarkdownファイルを保存
    const modifiedFile = mdFile.replace(".md", "-modified.md");
    fs.writeFileSync(modifiedFile, modifiedContent);

    await page.close();
    return { modifiedFile, diagramCount };
  }

  async generateMermaidImage(page, diagramCode, diagramName) {
    try {
      // 図表タイプを判定
      const diagramType = this.detectDiagramType(diagramCode);

      // スタイルを生成
      const diagramStyles = this.generateDiagramStyles(diagramType);

      // HTMLテンプレートを生成
      const html = this.generateHtmlTemplate(diagramCode, diagramStyles);

      // ページにコンテンツを設定
      await page.setContent(html);

      // SVGの読み込みを待機
      await page.waitForSelector(".mermaid svg", {
        timeout: diagramType.timeout,
      });

      // スクリーンショットを取得
      await this.takeScreenshot(page, diagramName, diagramType);

      // ログ出力
      const displayName = diagramType.displayName || "図";
      console.log(
        `✓ Generated: ${this.imagesDir}/${diagramName}.png (${displayName})`
      );
    } catch (error) {
      console.error(`✗ Failed to generate ${diagramName}:`, error.message);
      throw error;
    }
  }

  async convertToPPTX(originalFile) {
    let modifiedFile = null;

    try {
      // ファイル名から拡張子を除いてベース名を取得
      const baseName = path.basename(originalFile, ".md");
      const outputFileName = `${baseName}.pptx`;

      console.log(
        `🚀 Starting conversion: ${originalFile} → ${outputFileName}`
      );

      await this.init();

      console.log(
        `🔍 Converting Mermaid diagrams to images for: ${originalFile}`
      );
      const result = await this.convertMermaidDiagrams(originalFile);
      modifiedFile = result.modifiedFile;
      const diagramCount = result.diagramCount;

      console.log(`✅ Converted ${diagramCount} Mermaid diagrams to images`);

      // MarpでPPTXに変換
      console.log(`📄 Converting to PPTX: ${outputFileName}`);
      try {
        execSync(
          `marp --html --allow-local-files --pptx-editable --output "${outputFileName}" ${modifiedFile}`,
          {
            stdio: "inherit",
          }
        );
        console.log(`✅ PPTX conversion completed: ${outputFileName}`);
      } catch (marpError) {
        console.error("❌ Marp conversion failed:", marpError.message);
        throw new Error(`Marp conversion failed: ${marpError.message}`);
      }

      console.log("🎉 Conversion completed successfully!");
      console.log(`📁 Output: ${outputFileName}`);

      if (diagramCount > 0) {
        console.log(`🖼️  Images saved in: ${this.imagesDir}/`);
      }
    } catch (error) {
      console.error("❌ Error during conversion:", error.message);
      process.exit(1);
    } finally {
      // 一時ファイルを削除
      if (modifiedFile && fs.existsSync(modifiedFile)) {
        try {
          fs.unlinkSync(modifiedFile);
          console.log("🧹 Cleaned up temporary file");
        } catch (cleanupError) {
          console.warn(
            "⚠️  Warning: Could not delete temporary file:",
            cleanupError.message
          );
        }
      }

      if (this.browser) {
        await this.browser.close();
      }
    }
  }
}

// コマンドライン引数の処理
function parseArguments() {
  const args = process.argv.slice(2);

  // npmスクリプトから実行された場合の引数処理
  if (args.length === 0 || (args.length === 1 && args[0] === "--")) {
    console.log("🚀 Marp Mermaid Converter");
    console.log();
    console.log("使用方法:");
    console.log("  marp-mermaid <markdown-file>");
    console.log();
    console.log("例:");
    console.log("  marp-mermaid presentation.md");
    console.log("  marp-mermaid slides.md");
    console.log();
    console.log("利用可能なファイル:");
    const mdFiles = require("fs")
      .readdirSync(".")
      .filter((file) => file.endsWith(".md"));
    if (mdFiles.length > 0) {
      mdFiles.forEach((file) => console.log(`  - ${file}`));
    } else {
      console.log("  (Markdownファイルが見つかりません)");
    }
    process.exit(1);
  }

  // npmスクリプトの引数処理（-- を除去）
  const mdFile = args[0] === "--" ? args[1] : args[0];

  if (!mdFile) {
    console.error("❌ エラー: Markdownファイルが指定されていません");
    process.exit(1);
  }

  // ファイルの存在確認
  if (!fs.existsSync(mdFile)) {
    console.error(`❌ エラー: ファイル '${mdFile}' が見つかりません`);
    process.exit(1);
  }

  // .md拡張子の確認
  if (!mdFile.endsWith(".md")) {
    console.error(
      `❌ エラー: ファイル '${mdFile}' はMarkdownファイルではありません`
    );
    process.exit(1);
  }

  return mdFile;
}

// 実行
const mdFile = parseArguments();
const converter = new MarpMermaidConverter();
converter.convertToPPTX(mdFile);
