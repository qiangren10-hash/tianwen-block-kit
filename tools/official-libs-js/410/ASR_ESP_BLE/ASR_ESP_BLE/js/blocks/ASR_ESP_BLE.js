Blockly.Blocks['espble_begin'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_check'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("是否连接");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_reset'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("复位");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_restore'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("恢复出厂设置");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_getgmr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("查询版本信息");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_setmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("设置模式")
            .appendField(new Blockly.FieldDropdown([["注销BLE", "ESPBLE_CANCE"], ["client角色", "ESPBLE_CLIENT"], ["server角色", "ESPBLE_SERVER"]]), "mode");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_set_name'] = {
    init: function() {
        this.appendValueInput("name")
            .setCheck("String")
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("设置设备名称");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_set_adv_data'] = {
    init: function() {
        this.appendValueInput("dat")
            .setCheck("String")
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("设置广播数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_adv_start'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("开始广播");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_adv_stop'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("停止广播");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_gatts_start'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port");
        this.appendDummyInput()
            .appendField("创建并开启内置服务");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_gatts_set_attr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("设置特征值");
        this.appendValueInput("srv")
            .setCheck(null)
            .appendField("服务序号");
        this.appendValueInput("char")
            .appendField("服务特征序号");
        this.appendValueInput("str")
            .appendField("数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_gatts_set_attrdesc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("设置特征描述符值");
        this.appendValueInput("srv")
            .appendField("服务序号");
        this.appendValueInput("char")
            .appendField("服务特征序号");
        this.appendValueInput("desc")
            .appendField("特征描述符序号");
        this.appendValueInput("str")
            .appendField("数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_gatts_notify'] = {
    init: function() {
        this.appendValueInput("str")
            .setCheck("String")
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("发送notify");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_gatts_indicate'] = {
    init: function() {
        this.appendValueInput("str")
            .setCheck(null)
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("发送indicate");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_hidinit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("HID初始化");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_hidsendmus'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-WIFI")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("发送鼠标信息");
        this.appendValueInput("x")
            .setCheck(null)
            .appendField("X");
        this.appendValueInput("y")
            .setCheck(null)
            .appendField("Y");
        this.appendValueInput("wheel")
            .setCheck(null)
            .appendField("滑轮滚动");
        this.appendDummyInput()
            .appendField("后")
            .appendField(new Blockly.FieldDropdown([["无点击事件", "0"], ["单击左键", "1"], ["单击右键", "2"], ["单击中键", "4"]]), "buttons");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_hidsendkb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("发送键盘信息");
        this.appendValueInput("skey1");
        this.appendValueInput("skey2")
            .setCheck(null);
        this.appendValueInput("key")
            .setCheck(null);
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_getmessage'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取消息");
        this.setInputsInline(false);
        this.setOutput(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_checkmessage'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("处理消息并返回消息类型");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_getstate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["客户端连接", "BLE_CONNECTED"], ["接收到消息", "BLE_NEW_MESSAGE"], ["NOTIFY开启", "BLE_NOTIFY_OPEN"], ["NOTIFY关闭", "BLE_NOTIFY_CLOSE"], ["INDICATE开启", "BLE_INDICATE_OPEN"], ["INDICATE关闭", "BLE_INDICATE_CLOSE"], ["空闲", "ESPBLE_IDLE"]]), "stus");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_getserverid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取服务序号");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_getcharid'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取特征序号");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_getclientaddr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("获取客户端设备地址");
        this.setInputsInline(false);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_setsppmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("进入SPP模式");
        this.appendValueInput("tx_service_index")
            .setCheck(null)
            .appendField("TX服务序号");
        this.appendValueInput("tx_char_index")
            .setCheck(null)
            .appendField("TX服务特征序号");
        this.appendValueInput("rx_service_index")
            .setCheck(null)
            .appendField("RX服务序号");
        this.appendValueInput("rx_char_index")
            .setCheck(null)
            .appendField("RX服务特征序号");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_exitsppmode'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("ESP-BLE")
            .appendField(new Blockly.FieldDropdown([["Serial", "Serial"], ["Serial1", "Serial1"], ["Serial2", "Serial2"]]), "port")
            .appendField("退出SPP模式");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_kb1_enum'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["无", "0"], ["Ctrl", "1"], ["Shift", "2"], ["Alt", "4"], ["Windows", "8"]]), "port");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['espble_kb2_enum'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["无", "0"], ["↑", "82"], ["↓", "81"], ["←", "80"], ["→", "79"], ["PageUp", "75"], ["PageDown", "78"], ["a", "4"], ["b", "5"], ["c", "6"], ["d", "7"], ["e", "8"], ["f", "9"], ["g", "10"], ["h", "11"], ["i", "12"], ["j", "13"], ["k", "14"], ["l", "15"], ["m", "16"], ["n", "17"], ["o", "18"], ["p", "19"], ["q", "20"], ["r", "21"], ["s", "22"], ["t", "23"], ["u", "24"], ["v", "25"], ["w", "26"], ["x", "27"], ["y", "28"], ["z", "29"], ["1", "30"], ["2", "31"], ["3", "32"], ["4", "33"], ["5", "34"], ["6", "35"], ["7", "36"], ["8", "37"], ["9", "38"], ["0", "39"], ["回车键(Enter)", "40"], ["退出键(Esc)", "41"], ["退格键(Backspace)", "42"], ["制表键(Tab)", "43"], ["空格键(Space)", "44"], ["-", "45"], ["=", "46"], ["[", "47"], ["]", "48"], ["\\", "49"], ["#", "50"], [";", "51"], ["‘", "52"], ["`", "53"], [",", "54"], [".", "55"], ["/", "56"], ["大写锁定(CapsLock)", "57"], ["F1", "58"], ["F2", "59"], ["F3", "60"], ["F4", "61"], ["F5", "62"], ["F6", "63"], ["F7", "64"], ["F8", "65"], ["F9", "66"], ["F10", "67"], ["F11", "68"], ["F12", "69"], ["PrintScreen", "70"], ["ScrollLock", "71"], ["Pause", "72"], ["Insert", "73"], ["Home", "74"], ["Delete", "76"], ["End", "77"]]), "port");
        this.setInputsInline(true);
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
