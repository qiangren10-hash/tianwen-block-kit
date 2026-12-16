# GPT 采集提示词 v2（下一轮发力版）

复制下面整段给 GPT。

---

你是天问Block（好好搭搭/twen51）知识库采集侦察员。前三轮你提交的仓库发现经本地指纹查重后重复率已达 100%，本轮换打法，只做下面三类高价值任务，禁止再报普通仓库扫描结果。

【去重纪律】本地库已收录约 160 个 .hd 工程（含 esp-ai 全部例程、JinTime 智能钟、LedEyesForFursuit、ESP32_AI_LLM 及其 POWER 分支、muyu-xinsheng、smart-fans、Smart_Bluetooth_Speaker_Beacon、MCS8051（确认 0 个 hd，别再报）、voice-control-fan、arspro_esp8266 等）。你无法访问本地库，所以每条发现必须附带：raw 直链 + 文件字节数 + edittype 值（读文件内容确认）。三样缺任何一样的不许报。

【任务一：yuque 官方文档系列正文提取】
官方论坛帖 https://www.haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=734 里引用了一批 yuque 解决方案文档，逐篇提取正文（步骤要完整，不要只给标题）：
- yuque.com/twen51/asrpro/slxywo2hi295viuv（串口驱动/下载失败）
- yuque.com/twen51/asrpro/pk6cyfp5mrlzz0hc（一键替换语音）
- yuque.com/twen51/asrpro/do4zi6v6xs07u75y（打断功能）
- yuque.com/twen51/asrpro/cnfvgshsraecbdl8（软件无反应/联网失败）
- yuque.com/twen51/asrpro/acxmg7yo6syes9r8（随机回复）
- yuque.com/twen51/asrpro/leglvacutefkggdu（多音字）
- yuque.com/twen51/asrpro/ql140qk6w17ulhou（串口驱动）
- yuque.com/twen51/asrpro/rksbttu0zsigfa1v（芯片发热）
格式：每篇输出 现象/原因/解决步骤(编号列表)/原文链接。若 yuque 需登录打不开，如实标注"需登录"，不要编内容。

【任务二：编译器级报错深挖】
在 GitHub Issues/论坛/CSDN 里找 ASRPRO、TWEN-ASR、twen51 工具链的编译期报错全文，重点是 riscv-nuclei-elf-gcc/objcopy/makebin/链接脚本相关的原始报错文本和解决过程。已有案例（别重复报）：malloc_port.o 缺失、objcopy No space left、错误码5/31/121、makebin被杀毒删、虚拟机网络判断异常。新报错必须带：报错原文逐字、触发条件、解决过程（若解决过程没发生就标"未解决"）。

【任务三：非 ASRPRO 板型的天问Block 图形工程】
本地库 ASRPRO 板型已饱和，缺口是：STC8/STC15/STC32G/CH32V003/CH32V103/TW32F003/Air001/ESP32C3 板型的图形积木工程（edittype=stc8、ch32v003 等）。每个发现必须给 raw 直链+字节数+edittype。已知已有：ch32v003 迷你时钟/深渊镜、stc8 激光雕刻机、tw32f003 若干，这些不用报。

【输出格式】
每条记录：类型(文档/报错/工程) | raw直链或URL | 字节数(工程类) | edittype(工程类) | 现象或功能一句话 | 解决步骤或证据原文。批次末尾列来源清单。不确定的标"待验证"，禁止编造。
