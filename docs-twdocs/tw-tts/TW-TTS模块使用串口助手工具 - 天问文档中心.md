# TW-TTS模块使用串口助手工具 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=tw-tts%2F01-TW-TTS%E8%AF%AD%E9%9F%B3%E5%90%88%E6%88%90%E6%A8%A1%E5%9D%97%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8CV0.21%2F04-TW-TTS%E6%A8%A1%E5%9D%97%E4%BD%BF%E7%94%A8%E4%B8%B2%E5%8F%A3%E5%8A%A9%E6%89%8B%E5%B7%A5%E5%85%B7

文档 

# TW-TTS模块使用串口助手工具

 更新于 2026-02-25 · 文档路径 tw-tts/01-TW-TTS语音合成模块使用手册V0.21/04-TW-TTS模块使用串口助手工具

# 六 、 TW-TTS 模块使用 串口助手工具 

## 1 、 制作一段 编码 
 字符编码转码网页链接： https://www.toolhelper.cn/EncodeDecode/EncodeDecode 
 
 输入中文字符后，在下方字符编码中选择目标编码格式（GB18030和GB2312通用，选择GB18030或者UTF-8即可），格式选择十六进制，点击编码即可生成。建议使用分隔符，添加一个空格为空格符，再进行编码。 
 文本内容编码完成后需要根据生成文本的字节长度，补充帧头等完成整个发送命令帧。 
 GB2312 格式的 “ 天问五幺，你好 ” 
 帧头 
 数据长度 
 命令字 
 编码参数 
 文本 
 
 0XFD 
 0X00 0X10 
 0X01 
 0X00 
 0XCC 0XEC 0XCE 0XCA 0XCE 0XE5 0XE7 0XDB 0XA3 0XAC 0XC4 0XE3 0XBA 0XC3 
 
 FD 00 10 01 00 CC EC CE CA CE E5 E7 DB A3 AC C4 E3 BA C3 
 ( 串口助手复制粘贴使用 ) 
 
 UTF-8 格式的 “ 天问五幺，你好 ” 
 帧头 
 数据长度 
 命令字 
 编码参数 
 文本 
 
 0XFD 
 0X00 0X1 7 
 0X01 
 0X04 
 0X E5 0X A4 0X A9 0X E9 0X 97 0X AE 0X E4 0X BA 0X 94 0X E5 0X B9 0X BA 0X EF 0X BC 0X 8C 0X E4 0X BD 0X A0 0X E5 0X A5 0X BD 
 
 FD 00 17 01 04 E5 A4 A9 E9 97 AE E4 BA 94 E5 B9 BA EF BC 8C E4 BD A0 E5 A5 BD 
 ( 串口助手复制粘贴使用 ) 

## 2 、 USB 转 TTL 模块 与 TW-TTS 模块连线 
 首先将 TW-TTS 语音合成模块通过杜邦线连接到 USB 转 TTL 模块 和喇叭，然后将 USB 转 TTL 模块 连接到电脑的 USB 端口 
 
 USB 转 TTL 模块 连线图 
 将USB转TTL模块的5V连接到TTS模块的V，USB转TTL模块的G连接到TTS模块的G，USB转TTL模块的T连接到TTS模块的R，USB转TTL模块的R连接到TTS模块的T，SPK+和SPK-分别连接到喇叭的红线和黑线； 

## 3 、使用串口助手进行测试 
 将串口助手通过 USB 连接到电脑的 USB 端口 --> 打开学习资料文件夹 --> 各类使用工具文件夹 --> 串口助手软件文件夹 --> 打开 scom.exe 

 按照上图中的选项依次选择好，随后将 上一小节制作的编码内容 （串口助手不支持含 0X 字头的编码） 复制粘贴到发送区的空白处 ( 如果重新粘贴，由于快捷键占用的原因使用 Ctrl+V 无法 粘贴，可以使用鼠标右键进行粘贴 ) ，再打开串口。 
 
 最后点击手动发送---> 就可以从喇叭播报的“天问五幺，你好” ---> 接收区会依次收到TW-TTS模块回复的数据：41（收到正确命令帧） 4F（空闲状态，即播报完毕）

## 4、 使用 stc-isp 软件 进行测试 
 将 USB 转 TTL 模块连接到电脑 --> 打开学习资料文件夹 --> 各类使用工具文件夹 --> 串口助手软件文件夹 --> 找到 stc-isp.zip 
 
 将zip文件解压到本地硬盘目录后打开ISP.exe软件 
 
 选择工具 --> USB-CDC 串口助手 
 
 依次打开接收缓冲区和发送缓冲区的 hex 模式 --> 选择波特率 9600 --> 选择 USB 转 TTL 模块对应的 USB 端口号 --> 打开串口 
 
 GB2312 格式的 “ 天问五幺，你好 ” 
 FD 00 10 01 00 CC EC CE CA CE E5 E7 DB A3 AC C4 E3 BA C3 
 
 0XFD 0X00 0X10 0X01 0X00 0XCC 0XEC 0XCE 0XCA 0XCE 0XE5 0XE7 0XDB 0XA3 0XAC 0XC4 0XE3 0XBA 0XC3 
 
 UTF-8 格式的 “ 天问五幺，你好 ” 
 FD 00 17 01 04 E5 A4 A9 E9 97 AE E4 BA 94 E5 B9 BA EF BC 8C E4 BD A0 E5 A5 BD 
 
 0XFD 0X00 0X17 0X01 0X04 0XE5 0XA4 0XA9 0XE9 0X97 0XAE 0XE4 0XBA 0X94 0XE5 0XB9 0XBA 0XEF 0XBC 0X8C 0XE4 0XBD 0XA0 0XE5 0XA5 0XBD 
 
 将上面的十六进制数据粘贴 （支持含 0X 字头） 到发送缓冲区，随后 点击 发送数据 ---> 可以 听到 从喇叭播报的 “ 天问五幺，你好 ” ---> 接收区会依次收到 TW-TT S 模块回复的数据： 41 （收到正确命令帧） 和 4F （空闲状态，即播报完毕） 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 TW-TTS模块使用语音合成工具 
 下一篇 天问Block支持的芯片使用TW-TTS语音合成模块
