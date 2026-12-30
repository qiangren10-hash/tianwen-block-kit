# 06 开发工作流

接到天问编程需求时按此顺序执行，保证编译通过、少走弯路。

## 标准流程

1. 确认芯片/主板
   - 用户没指定就用当前配置（`C:\twenblock\board_config.json` 的 board 字段）。
   - 跨芯片代码不通用，需切换主板重写。

2. 查官方范例（关键，禁止跳过）
   - `example_search(query, chip)` 找功能范例。
   - `example_get(chip, file)` 取完整代码作为标准参考。
   - 官方范例是编译通过率的最高保障，绝不凭空写寄存器配置。

3. 查芯片手册（涉及底层时）
   - `manual_list_sections(chip)` → `manual_get_section(chip, section)`。
   - 或 stc-manual：`list_files` → `list_chapters` → `query_section`。
   - 确认寄存器名、位定义、地址、时序。

4. 查外设库（第三方模块）
   - 传感器/OLED/舵机等：`arduino_search_libraries` → `arduino_list_files` → `arduino_get_file` / `arduino_search_code`。
   - 引入驱动时注意引脚冲突、RAM 占用。

5. 产出文件
   - 图形编程：生成/修改 `.hd` 工程（见 [04](04-hd-project-format.md)），放 D 盘，让用户在软件里"打开项目"加载。
   - 字符编程：写 C 源码到对应主板工作区，如 `C:\twenblock\<chip>\main.c`。

6. 编译烧录（用户侧完成）
   - 软件内点"编译"/"编译下载"，或目录里 `build.bat` 编译、`flash.bat` 烧录。
   - ASRPRO/TWEN-ASR 语音芯片需先"生成模型"（需实名认证账号，1-3 分钟）再手动下载。
   - AI 无法远程烧录硬件，需明确告知用户这一步在软件里做。

7. 交付
   - 成品文件放 D 盘，把路径发给用户。
   - 说明功能、硬件连接、代码逻辑。

## 修改已有工程

- 图形工程：`hd_tool.py set-field` 改字段，或在 XML 层增删块。
- 字符代码：直接改源码，或让用户在 AI 助手里说"把 PA0 改成 PA2"。
- 改完重新编译验证。

## 编译报错处理

1. 贴出报错信息，分析定位。
2. 常见原因：头文件路径错（扩展库驱动要放 myLib）、引脚冲突、变量声明位置、内存溢出、语音伪注释被删。
3. 无法解决时简化需求先做核心功能，再逐步加。

## 调试

- 串口监视器：文本/绘图双模式，十六进制收发，数据导出。
- 图形化串口绘图工具可绘制数据波形。
