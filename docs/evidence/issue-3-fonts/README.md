# Issue #3：Hampe 完整字体接入证据

2026-12-04，本轮只接入已经确认的 Hampe Sans／Mono，规范保持 0.5.0。Logo、图标与插画未确认，#3 不关闭。素材采用上游 Release 分发与本地按需取得完整字体，使用方法见 [Hampe 说明](../../../assets/fonts/hampe/README.md)。

## 包与真实字体

下载了原始 `Hampe-0.1.0-preview.2.zip`，99,097,057 字节，SHA-256 `52e2d278c0b266bf8c80da90575b97584ad11c61d36e667fb1fa7279e9926105`，与 GitHub Release API 和逐文件清单相符。导入的 12 个完整字体共 147,936,824 字节；四份许可原样保留。TTF／WOFF2 及 ZIP 保留在忽略目录，不进入 Git 和 Skill。

[font-metadata.json](font-metadata.json)为 fontTools 4.69.1 + Brotli 1.2.1 实际读取的 12 份字体记录：首选家族、传统家族、样式、版本、PostScript 名称、OS/2 字重、Unicode 数量、大小和 SHA-256 全部核对通过；对应 TTF／WOFF2 cmap 一致。Sans 各 33,195、Mono 各 33,223 个 Unicode 字符。字体内部传统 family name 在 Medium 下包含 Medium，应结合首选家族与 PostScript 名称识别。

[coretext.json](coretext.json)记录六份 TTF 在 macOS CoreText 测试进程内注册、打开并检查“字体素材与许可 Hampe 0123456789”字形后注销，均无缺字。没有执行系统级安装，没有修改字体册配置；Windows／Linux／编辑器与物理移动设备未验收。

## 检查与浏览器

以下命令在仓库根目录执行：

```sh
npm run build:skill
npm run build:fonts
npm run fetch:fonts -- --archive work/issue-3-fonts/Hampe-0.1.0-preview.2.zip
npm run check:fonts
npm run check
npm test
```

[check.log](check.log)记录内容、Skill 快照、颜色、许可和样张生成一致性检查通过；[tests.log](tests.log)记录 19 项 Node 测试与 5 项字体导入测试通过。新增测试覆盖损坏发布包、缺失／修改许可、错误包成员、重复导入、已有修改保留、符号链接与路径越界；测试不联网、不下载大文件。默认在线获取与已有 ZIP 离线导入都实际执行成功，逐文件检查通过。

[browser-evidence.json](browser-evidence.json)记录 macOS Chromium 的实际字体与操作结果：

- 两个家族 × 三种字重，正文和代码的实际 PostScript 名称均匹配，使用自定义网页字体；Medium 的浏览器传统家族名带 Medium，以 PostScript 名称与首选家族共同识别。
- 编辑了不在 #2 固定样张中的中文／英文／数字／标点；切换字重、家族、明暗、14–40 px 字号与连字开关，键盘操作字号可用。
- [桌面浅色](desktop-light.png)、[桌面深色](desktop-dark.png)截图为 1725 × 1061；[手机尺寸深色](mobile-dark.png)截图为 390 × 1508，390 px 视口无横向溢出。已查看截图，未发现内容截断；尺寸模拟不代表物理设备验收。
- 通过页面链接实际下载了完整 ZIP（99,097,057 字节）与 OFL（5,985 字节），SHA-256 分别与发布清单一致；完整包包含全部许可。临时签名重定向地址不作为长期来源，记录固定 Release 地址。
- 禁用字体请求并清空本轮请求缓存后重新加载，[缺失字体提示](missing-fonts.png)明确显示尚未准备字体；恢复请求后六款字体重新加载成功。

以上是本地素材和样张的验收，没有部署独立网站，也没有迁移其他产品。首次视觉基础提交为 `b7f9ae2`，本轮字体成果另作本地提交；提交状态在 GitHub #3 进展记录中更新，未推送。

## 剩余事项

Logo 方案及其变体、图标需求与风格、插画方向尚未确认，本轮没有生成冒充正式素材的占位资产。完整排版参数与生产网站字体分块分别由 #4、#5 推进；#3 保持开启，后续从已确认的下一类素材继续。
