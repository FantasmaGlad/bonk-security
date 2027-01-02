// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 FantasmaGlad
import { ADVISORY, MAIL } from "../links";
import type { Text } from "./text";

export const ZH: Text = {
  lang: "zh",
  copy: ["复制", "已复制"],
  title: "Bonk 安全",
  description: "私下报告 Bonk 的安全漏洞：OpenPGP 密钥、指纹和已签名的 security.txt。",
  lead: "私下报告 Bonk 任何仓库或服务中的安全漏洞。请用下方的密钥加密报告。",
  key: "密钥",
  labels: ["身份", "指纹", "算法", "过期时间", "文件"],
  report: "报告",
  steps: [
    "1. 获取密钥，并将其指纹与上方的指纹进行核对：",
    "2. 加密报告。附上您自己的公钥，以便收到加密的回复：",
    <>
      3. 将加密文件发送至 <a href={`mailto:${MAIL}`}>{MAIL}</a>，或打开一个{" "}
      <a href={ADVISORY}>私密的 GitHub 报告</a>。
    </>,
  ],
  file: "report.txt",
  scope: {
    title: "范围",
    terms: [
      [
        "涵盖范围",
        "Bonk 的最新发布版本、已签名的目录、软件包仓库和安装脚本、网站、Homebrew tap、Gentoo overlay、GitLab 副本以及工作流。",
      ],
      ["目标时限", "7 天内确认收到，30 天内完成初步评估，90 天内随修复公开披露。"],
    ],
  },
  policy: "完整政策：",
  history: "历史",
  events: [
    ["2026-11-01", "本网站上线。"],
    ["2026-10-31", "当前密钥投入使用。"],
  ],
};
