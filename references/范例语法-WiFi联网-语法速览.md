# 语法速览 · WiFi联网

> 块 type 来自块速查表与 813 库反查；XML 片段抄自语料真实工程（截断展示）。
> field 名/下拉取值细节查《43-官方库块明细》或《块速查-板型》。

## 相关块（asr_pro 板）

| `espwifi_begin` | 值输入:port |  `corpus-observed (github-hd-c` | 📊6+ |
| `espwifi_check` | 值输入:port |  `corpus-observed (github-hd-c` | 📊6+ |
| `espwifi_checkmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊2+ |
| `espwifi_connectap` | 值输入:TEXT,port |  `corpus-observed (github-hd-c` | 📊6+ |
| `espwifi_connectserver` | 值输入:TEXT,port,enumE |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_getmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊2+ |
| `espwifi_getstate` | 值输入:stus |  `corpus-observed (github-hd-c` | 📊2+ |
| `espwifi_http_get` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊3+ |
| `espwifi_http_post` | 值输入:TEXT,port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttclient` | 值输入:TEXT,port,NUM |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttconnect` | 值输入:port,TEXT,NUM |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttpublish` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_mqttsubscribe` | 值输入:port,TEXT |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_restore` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_sendmessage` | 值输入:port |  `corpus-observed (github-hd-c` | 📊1+ |
| `espwifi_setmode` | 值输入:port,mode |  `corpus-observed (github-hd-c` | 📊6+ |
| `haodabit_setwifi` | 物联网-设置Wi-Fi名称 %1 Wi-Fi密码 %2；值输入:SSID,password | 物联网连接Wi-Fi `iot.js` | |
| `haodabit_wifi_available` | 物联网-检测到消息 | 设备从物联网检测到消息 `iot.js` | |
| `haodabit_wifi_publish_name` | 物联网-发送变量 %2 = %3 到MAC地址 %1；值输入:mac,string,num | 物联网发送变量到mac地址对应设备 `iot.js` | |
| `haodabit_wifi_publish_number` | 物联网-发送数值 %2 到MAC地址 %1；值输入:mac,string | 物联网发送数字到mac地址对应设备 `iot.js` | |

## 真实 XML 片段（来自 songshuqiang__stm32-__语音工程__asr_pro_2024__asr_pro__4.扩展范例__18.ESP32_Wi-Fi_MQT.hd）

```xml
<block type="espwifi_begin" id="*pia%Ec+%pTFPXoxYX?l"><field name="port">Serial2</field><next><block type="controls_if" id="f=8xPo|F*Yi$qF*,-Uh,"><mutation else="1"></mutation><value name="IF0"><block type="espwifi_check" id="a}~~CqbbL2R[J?2%YTLg"><field name="port">Serial2</field></block></value><statement name="DO0"><block type="serial_println" id="!?`~tno^e944%hhXQp5C"><field name="serial_selec
```

```xml
<block type="espwifi_check" id="a}~~CqbbL2R[J?2%YTLg"><field name="port">Serial2</field></block></value><statement name="DO0"><block type="serial_println" id="!?`~tno^e944%hhXQp5C"><field name="serial_select">Serial</field><value name="CONTENT"><block type="text" id="X_1~XJ*TmyWN%2Iz+{$t"><field name="TEXT">check ok</field></block></value></block></statement><statement name="ELSE"><block type="ser
```

```xml
<block type="espwifi_setmode" id="%R%njp353eDqf5Z5$xWN"><field name="port">Serial2</field><field name="mode">WIFI_MODE_STATION</field></block></value><statement name="DO0"><block type="serial_println" id="Ws;6M2XU=YTmxmCuL8Q^"><field name="serial_select">Serial</field><value name="CONTENT"><block type="text" id="[@rm1/b$??Ez{yZ4x:b2"><field name="TEXT">setMode ok</field></block></value></block></s
```

