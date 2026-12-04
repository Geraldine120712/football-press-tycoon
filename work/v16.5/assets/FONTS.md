# 固定手写字体

仅记者回报、同事条子正文及署名使用。标题／正文／报纸保持常规字体；不把全界面改成手写。

- 伊内斯（welcome、keeping）与当前采访记录：MondayDeskInes，基于 [LXGW WenKai TC Regular](https://github.com/google/fonts/tree/main/ofl/lxgwwenkaitc)。原始文件 `ines.ttf`，许可 `ines-OFL.txt`。
- 值班编辑（quiet）：MondayDeskEditor，基于 [Long Cang Regular](https://github.com/google/fonts/tree/main/ofl/longcang)。原始文件 `editor.ttf`，许可 `editor-OFL.txt`。
- 两个 WOFF2 字集经过重命名，原版权及 OFL 记录保留；许可文本也内嵌于可玩 HTML。
- 手写字体按作者 ID 固定，不按日期／刷新随机。未来有新同事时应显式分配作者，不随机换字。
- `python3 work/v16.5/subset-fonts.py` 可在修改文本后重新生成。`build.py` 嵌入 WOFF2，无在线字体请求。
- H3 提供的 `interface.woff` 继续仅用于既有报头与少数字符；付印按钮使用它确实包含的字。
