# Arduino IDE支持的芯片使用TW-TTS语音合成模块 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=tw-tts%2F01-TW-TTS%E8%AF%AD%E9%9F%B3%E5%90%88%E6%88%90%E6%A8%A1%E5%9D%97%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8CV0.21%2F09-Arduino-IDE%E6%94%AF%E6%8C%81%E7%9A%84%E8%8A%AF%E7%89%87%E4%BD%BF%E7%94%A8TW-TTS%E8%AF%AD%E9%9F%B3%E5%90%88%E6%88%90%E6%A8%A1%E5%9D%97

文档 

# Arduino IDE支持的芯片使用TW-TTS语音合成模块

 更新于 2026-02-25 · 文档路径 tw-tts/01-TW-TTS语音合成模块使用手册V0.21/09-Arduino-IDE支持的芯片使用TW-TTS语音合成模块

# 十一、Arduino IDE支持的芯片使用TW-TTS语音合成模块 
 Arduino IDE 软件下载链接： 
 Arduino官方链接： https://www.arduino.cc/en/software 

## 1 、 在 Arduino IDE 中添加 TW-TTS 库文件 
 从 TW-TTS 语音合成模块学习资料依次找到 --> TW-TTS 开发库 -->Arduino IDE --> 将整个 TW_TTS 文件夹复制，然后找到 Arduino IDE 的安装路径，点击进入 arduino 或者 Arduino IDE 。 
 
 找到 libraries 文件夹并打开 ； 
 
 将复制的 TW_TTS 文件夹粘贴到 libraries 文件夹目录下 ； 

 打开 Arduino IDE （如果在操作前就打开了 Arduino IDE ，建议重启软件，有时候需要重启才能识别新库），依次选择并点击 项目 > 导入库 >TW_TTS 就表明库文件已经导入成功了 。 

## 2 、 ESP32C3 如何使用 TW-TTS 语音合成模块 
 硬件连接 
 
 ESP32C3主板支持任意的GPIO引脚映射；这里我们使用TX0和1；ESP32C3的0（TX）引脚接TW_TTS的(R)引脚，ESP32C3的1（RX）引脚接TW_TTS的(T)引脚。5V引脚接TW-TTS的（V）引脚，G引脚接TW-TTS的（G）引脚。TW-TTS的SPK+和SPK- 分别连接喇叭的+（红线）和-（黑线）。 
 范例代码 
 可直接将范例代码复制粘贴到 Arduino IDE 的代码框中 
 
 （ 1 ） 文本播报，天问五幺，你好； 
 实现效果：单片机上电自动播报：天问五幺，你好 
 #include "HardwareSerial.h"
#include "TW_TTS.h"

TW_TTS tts_Serial;

void setup(){

}

void loop(){
 /*
 播放“天问五幺，你好”
 仅使用TW-TTS的G,V,R三个引脚
 G->GND,V->5V,R->0
 */
 Serial.begin(9600,SERIAL_8N1,1,0);
 tts_Serial.begin(Serial);
 tts_Serial.tts_play("天问五幺，你好");

} 
 （2）长文本播报，展示暂停、继续、停止功能；展示音量、语速、语调的调节功能； 
 实现效果：上电自动播报长文本，每隔几秒钟依次展示暂停、继续、音量 3 语速 1 和语调 1 的短文本、音量 9 语速 9 语调 9 的短文本展示。 
 #include "HardwareSerial.h"
#include "TW_TTS.h"

TW_TTS tts_Serial;

void LLD() {
 tts_Serial.tts_volume(3);
 delay(500);
 tts_Serial.tts_speed(1);
 delay(500);
 tts_Serial.tts_tone(1);
 delay(500);
 tts_Serial.tts_play("已更换声音模式");
 delay(500);
}

void HFU() {
 tts_Serial.tts_volume(9);
 delay(500);
 tts_Serial.tts_speed(9);
 delay(500);
 tts_Serial.tts_tone(9);
 delay(500);
 tts_Serial.tts_play("已更换声音模式");
 delay(500);
}

void setup(){
 /*
 长文本的，播报暂停、继续、停止，音量、速度、音调调节
 仅使用TW-TTS的G,V,R三个引脚
 G->GND,V->5V,R->0
 */
 Serial.begin(9600,SERIAL_8N1,1,0);
 tts_Serial.begin(Serial);
 tts_Serial.tts_play("杭州天问五幺科技 2020 年成立，聚焦单片机开发，自研天问 Block 开发工具，深耕软硬件研发、物联网与人工智能应用开发领域");
 delay(5000);
 tts_Serial.tts_pause();
 delay(3000);
 tts_Serial.tts_resume();
 delay(5000);
 tts_Serial.tts_stop();
 delay(500);
 tts_Serial.tts_play("播放停止");
 delay(2000);
 LLD();
 delay(2000);
 HFU();
}

void loop(){

} 
 （ 3 ） 多文本播报，展示数字、数值、号码 、 多音字的文本标注以及文本中数字数值标注功能 ； 
 实现效果：上电每隔约 5 秒依次播报数字、数值、号码、多音字 。 
 #include "HardwareSerial.h"
#include "TW_TTS.h"

TW_TTS tts_Serial;

void setup(){
 /*
 数值、号码、多音字标注等特殊标注
 仅使用TW-TTS的G,V,R三个引脚
 G->GND,V->5V,R->0
 */
 Serial.begin(9600,SERIAL_8N1,1,0);
 tts_Serial.begin(Serial);
 tts_Serial.tts_play("[n2]88888888");
 delay(5000);
 tts_Serial.tts_play("[n1]12345678905");
 delay(5000);
 tts_Serial.tts_play("[n3]1148148488");
 delay(5000);
 tts_Serial.tts_play("这首乐[=yue4]曲太难了，我得[=dei3]乐[=le4]观一点，才能坚持练下去.不然连调[=diao4]都找不到，更别说调[=tiao2]音了。");
 delay(6000);
 tts_Serial.tts_play("他倒[=dao4]了一杯水，想倒[=dao3]下休息，却怕文件被别人倒[=dao2]腾乱了。");
 delay(6000);
 tts_Serial.tts_play("订单号[n1]20250401，金额[n2]1280元，验证码[n3]7391。", 请拨打客服电话[n3]4008889999，重[=chong2]复一遍：[n3]4008889999。");
 }

 void loop(){

 } 
 （ 4 ） 提示音效和正品验证音效 ； 
 实现效果：上电依次自动播报提示音 1 （天问正品验证）、警示音 1 、铃声 1 。 
 #include "HardwareSerial.h"
#include "TW_TTS.h"

TW_TTS tts_Serial;

void setup(){
 /*
 警示音、提示音、铃声、正版测试
 仅使用TW-TTS的G,V,R三个引脚
 G->GND,V->5V,R->0
 */
 Serial.begin(9600,SERIAL_8N1,1,0);
 tts_Serial.begin(Serial);
 tts_Serial.tts_play_msg(1);
 delay(3000);
 tts_Serial.tts_play_alert(1);
 delay(2000);
 tts_Serial.tts_play_ring(1);
}
void loop(){

} 
 （5）实现效果：实时查询播报状态和正确帧检查并在串口打印，初始化完成通过TTS播报 
 #include "HardwareSerial.h"
#include "TW_TTS.h"

volatile unsigned int state;
TW_TTS tts_Serial;

/*
 检测状态范例
 TW-TTS使用G,V,R,T四线引脚T引脚负责发送芯片当前状态
 G->GND,V->5V,R->0,T->1
*/

void setup(){
 state = 0;
 Serial.begin(9600,SERIAL_8N1,1,0);
 tts_Serial.begin(Serial);
 Serial.begin(9600);
}

void loop(){
 while (true) {
 state = (tts_Serial.tts_queryState());
 switch (state) {
 case TTS_STATE_PLAYING:
 Serial.println("播放状态");
 break;
 case TTS_STATE_IDLE:
 Serial.println("空闲状态");
 break;
 case TTS_STATE_INIT:
 Serial.println("初始化状态");
 tts_Serial.tts_play("初始化完成");
 break;
 case TTS_STATE_CHECK:
 Serial.println("正确帧检查");
 break;
 case TTS_STATE_ERROR:
 Serial.println("查询失败/命令错误");
 break;
 }
 delay(500);
 } 
 程序下载 
 将 ESP32C3 主板通过 TypeC 数据线连接到电脑的 USB 端口，选择对应的 USB 串口，串口处会正常显示 ESP32C3 Dev Module 。 
 
 如果串口处没有出现 ESP32C3 Dev Module ，需要点击 “ 选择其他开发版和接口 ” 根据下图所示找到并选择 ESP32C3 Dev Module ，然后点击 “ 确定 ” 。 
 
 再点击 “ 上传 ” 即可通过编译下载程序到主板上，下载完成后 ESP32C3 会自动重启系统。 
 
 点击上传后下方会有显示编译 --> 下载 --> 下载完成 

## 3 、 Arduino Uno 如何使用 TW-TTS 语音合成模块 
 硬件连接 
 
 Uno的1（TX）引脚接TW_TTS的(R)引脚，Uno的0（RX）引脚接TW_TTS的(T)引脚； 这个串口同样是程序下载的默认串口，程序下载前需要将RX线拔掉再进行下载 ；5V引脚接TW-TTS的（V）引脚，G引脚接TW-TTS的（G）引脚；TW-TTS的SPK+和SPK- 分别连接喇叭的+（红线）和-（黑线）。 
 范例代码 
 可直接将范例代码复制粘贴到 Arduino IDE 的代码框中 
 （ 1 ） 文本播报，天问五幺，你好； 
 实现效果：单片机上电自动播报：天问五幺，你好 。 
 #include <TW_TTS.h>
// 创建对象
TW_TTS tts;

// 主程序开始
void setup() {
 tts.begin();
 // TTS初始化完成
 tts.tts_play("播放“天问五幺，你好”");
}
void loop() {

} 
 （ 2 ） 长文本播报，展示暂停、继续、停止功能；展示音量、语速、语调的调节功能 ； 
 实现效果：上电自动播报长文本，每隔几秒钟依次展示暂停、继续、音量 3 语速 1 和语调 1 的短文本、音量 9 语速 9 语调 9 的短文本展示。 
 #include <TW_TTS.h>
// 函数声明
void LLD();
void HFU();
// 创建对象
TW_TTS tts;

// 主程序开始
void setup() {
 tts.begin();
 // TTS初始化完成
 tts.tts_play("杭州天问五幺科技 2020 年成立，聚焦单片机开发，自研天问 Block 开发工具，深耕软硬件研发、物联网与人工智能应用开发领域。");
 delay(5000);
 tts.tts_pause();
 delay(3000);
 tts.tts_resume();
 delay(5000);
 tts.tts_stop();
 delay(500);
 tts.tts_play("播放停止");
 delay(2000);
 LLD();
 delay(2000);
 HFU();
}
void loop() {

}

// 自定义函数
void LLD() {
 tts.tts_tone(3);
 delay(500);
 tts.tts_speed(1);
 delay(500);
 tts.tts_volume(1);
 delay(500);
 tts.tts_play("已更换声音模式");
 delay(500);
}
void HFU() {
 tts.tts_tone(9);
 delay(500);
 tts.tts_speed(9);
 delay(500);
 tts.tts_volume(9);
 delay(500);
 tts.tts_play("已更换声音模式");
 delay(500);
} 
 （ 3 ） 多文本播报，展示数字、数值、号码 、 多音字的文本标注以及文本中数字数值标注功能 ； 
 实现效果：上电每隔约 5 秒依次播报数字、数值、号码、多音字 。 
 #include <TW_TTS.h>
// 创建对象
TW_TTS tts;

// 主程序开始
void setup() {
 tts.begin();
 // TTS初始化完成
 tts.tts_play("[n2]88888888");
 delay(5000);
 tts.tts_play("[n1]12345678905");
 delay(5000);
 tts.tts_play("[n3]1148148488");
 delay(5000);
 tts.tts_play("这首乐[=yue4]曲太难了，我得[=dei3]乐[=le4]观一点，才能坚持练下去.不然连调[=diao4]都找不到，更别说调[=tiao2]音了。");
 delay(5000);
 tts.tts_play("他倒[=dao4]了一杯水，想倒[=dao3]下休息，却怕文件被别人倒[=dao2]腾乱了。");
 delay(5000);
 tts.tts_play("订单号[n1]20250401，金额[n2]1280元，验证码[n3]7391。\", 请拨打客服电话[n3]4008889999，重[=chong2]复一遍：[n3]4008889999。");
}
void loop() {

} 
 （ 4 ） 提示音效和正品验证音效 ； 
 实现效果：上电依次自动播报提示音 1 （天问正品验证）、警示音 1 、铃声 1 。 
 #include <TW_TTS.h>
// 创建对象
TW_TTS tts;

// 主程序开始
void setup() {
 tts.begin();
 // TTS初始化完成
 tts.tts_play_msg(1);
 delay(3000);
 tts.tts_play_alert(1);
 delay(2000);
 tts.tts_play_ring(1);
}
void loop() {

} 
 （ 5 ） 实现效果：实时查询播报状态和正确帧检查并在串口打印，初始化完成通过 TTS 播报 。 
 #include <TW_TTS.h>

// 动态变量
volatile float state;
// 创建对象
TW_TTS tts;

// 主程序开始
void setup() {
 Serial.begin(9600);
 tts.begin();
 // TTS初始化完成
}
void loop() {
 state = tts.tts_queryState();
 if ((state==TTS_STATE_PLAYING)) {
 Serial.println("播放状态");
 }
 else if ((state==TTS_STATE_IDLE)) {
 Serial.println("空闲状态");
 }
 else if ((state==TTS_STATE_INIT)) {
 Serial.println("初始化状态");
 tts.tts_play("初始化完成");
 }
 else if ((state==TTS_STATE_CHECK)) {
 Serial.println("正确帧检查");
 }
 else if ((state==TTS_STATE_ERROR)) {
 Serial.println("查询失败/命令错误");
 }
 delay(1000);
} 
 程序下载 
 将 Uno 主板通过数据线连接到电脑的 USB 端口，选择对应的 USB 串口，串口处出会正常显示 Arduino Uno 
 
 如果串口处没有出现 Arduino Uno ，需要点击 “ 选择其他开发版和接口 ” 根据下图所示找到并选择 ESP32C3 Dev Module ，然后点击 “ 确定 ” 。 
 
 再点击 “ 上传 ” 即可通过编译下载程序到主板上，下载完成后 Uno 会自动重启系统。 
 
 点击上传后下方会有显示正在编译 --> 下载 --> 下载完成 。 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 Mind+支持的芯片使用TW-TTS语音合成模块 
 下一篇 常见问题解决
