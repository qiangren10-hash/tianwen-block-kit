Blockly.Blocks['espwifi_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_connectap'] = {
    init: function() {
        this.appendValueInput("ssid")
            .setCheck("String")
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("连接WIFI")
            .appendField("账号");
        this.appendValueInput("passwd")
            .setCheck("String")
            .appendField("密码");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_connectserver'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("连接服务器")
            .appendField("  网络类型")
            .appendField(new Blockly.FieldDropdown([["TCP", "enumTCP"], ["UDP", "enumUDP"]]), "enumE");
        this.appendValueInput("ip")
            .setCheck("String")
            .appendField("服务器IP");
        this.appendValueInput("ComNum")
            .setCheck("String")
            .appendField("服务器端口");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_setpuredatamode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("进入透传模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_enableap'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("配置AP参数");
        this.appendValueInput("ssid")
            .setCheck("String")
            .appendField("  账号");
        this.appendValueInput("pwd")
            .setCheck("String")
            .appendField("密码");
        this.appendValueInput("chl")
            .setCheck("Number")
            .appendField("通道号");
        this.appendDummyInput()
            .appendField("加密方式")
            .appendField(new Blockly.FieldDropdown([["OPEN", "OPEN"], ["WPA_PSK", "WPA_PSK"], ["WPA2_PSK", "WPA2_PSK"], ["WPA_WPA2_PSK", "WPA_WPA2_PSK"]]), "ecn");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_enable_multipleid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("设置为")
            .appendField(new Blockly.FieldDropdown([["单连接", "Single"], ["多连接", "Multi"]]), "enumEnUnvarnishTx");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_opentcpserver'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("创建TCP服务器");
        this.appendValueInput("port")
            .setCheck(null)
            .appendField("端口");
        this.appendValueInput("timeout")
            .setCheck(null)
            .appendField("超时时间");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_exitpuredatamode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("退出透传模式");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_sendmessage'] = {
    init: function() {
        this.appendValueInput("pStr")
            .setCheck(null)
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("发送字符串(非透传模式)");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_sendmessage_index'] = {
    init: function() {
        this.appendValueInput("pStr")
            .setCheck("String")
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("发送字符串(多连接)");
        this.appendValueInput("ucid")
            .setCheck(null)
            .appendField("网络连接号");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_reset'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("模块复位");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_restore'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("恢复出厂设置");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_getgmr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("查询版本信息");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_getip'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("查询本地IP地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_getcwlap'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("查询附近WIFI");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_http_get'] = {
    init: function() {
        this.appendValueInput("url")
            .setCheck("String")
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("GET请求网址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_http_post'] = {
    init: function() {
        this.appendValueInput("url")
            .setCheck(null)
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("POST请求网址");
        this.appendValueInput("dat")
            .setCheck(null)
            .appendField("提交的数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_mqttclient'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port");
        this.appendDummyInput()
            .appendField("MQTT");
        this.appendValueInput("id")
            .setCheck("String")
            .appendField("client_id");
        this.appendValueInput("user")
            .setCheck("String")
            .appendField("user");
        this.appendValueInput("pswd")
            .setCheck("String")
            .appendField("password");
        this.appendValueInput("keepalive")
            .setCheck("Number")
            .appendField("keepalive");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_mqttconnect'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port");
        this.appendDummyInput()
            .appendField("连接MQTT");
        this.appendValueInput("server")
            .setCheck("String")
            .appendField("server");
        this.appendValueInput("port")
            .setCheck("Number")
            .appendField("port");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_mqttpublish'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port");
        this.appendValueInput("str")
            .setCheck(null)
            .appendField("MQTT发送");
        this.appendValueInput("topic")
            .setCheck("String")
            .appendField("至   主题");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_mqttsubscribe'] = {
    init: function() {
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("MQTT订阅主题");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_mqttunsubscribe'] = {
    init: function() {
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("MQTT取消订阅主题");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_mqttclean'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("MQTT断开连接");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_check'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("是否连接");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_setmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("设置工作模式")
            .appendField(new Blockly.FieldDropdown([["STA", "WIFI_MODE_STATION"], ["AP", "WIFI_MODE_AP"], ["STA+AP", "WIFI_MODE_BOTH"]]), "mode");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_checkmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取工作模式");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_checkmessage'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("处理消息并返回当前状态");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_getmessage'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取消息");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_gettopicname'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取接收到的主题名");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['espwifi_getstate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["空闲", "ESP_IDLE"], ["接收到服务器数据", "TCPIP_NEW_MESSAGE"], ["服务已关闭", "TCPIP_CLOSED"], ["客户端连接(模块作为服务器)", "TCPIP_CLIENT_ON"], ["MQTT接收到主题消息", "MQTT_RECV_TOPIC"]]), "stus");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
Blockly.Blocks['asr_esp8266_getworkingid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取多连接ID");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=1276&page=1&extra=');
    }
};
