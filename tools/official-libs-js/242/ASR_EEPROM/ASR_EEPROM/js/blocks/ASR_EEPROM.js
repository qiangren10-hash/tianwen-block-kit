Blockly.Blocks['zly188_eeprom_read_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EEPROM读")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "one_uchar"], ["无符号16位整数", "one_ushort"], ["无符号32位整数", "one_uint32"], ["8位整数", "one_char"], ["16位整数", "one_short"], ["32位整数", "one_int32"]]), "data");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("地址");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('从EEPROM区读出一个数据，地址大小0~32768');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['zly_eeprom_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EEPROM初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('eeprom存储地址在存储器末尾区域最小有32K');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['zly188_eeprom_read_data_buf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EEPROM读")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "_uchar"], ["无符号16位整数", "_ushort"], ["无符号32位整数", "_uint32"], ["8位整数", "_char"], ["16位整数", "_short"], ["32位整数", "_int32"]]), "data");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("从地址");
        this.appendValueInput("len")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("到")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('从地址读出多少字节到数组中，地址最大值32768，长度最大32K');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['zly188_eeprom_write_data_buf'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EEPROM写")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "_uchar"], ["无符号16位整数", "_ushort"], ["无符号32位整数", "_uint32"], ["8位整数", "_char"], ["16位整数", "_short"], ["32位整数", "_int32"]]), "data");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("到地址");
        this.appendValueInput("len")
            .setCheck("Number")
            .appendField("长度");
        this.appendDummyInput()
            .appendField("从")
            .appendField(new Blockly.FieldTextInput("buf"), "buf");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('把数组中的数据写入EEPROM中地址最大32768，注意长度整个区域32K');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['zly188_eeprom_write_data'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EEPROM写")
            .appendField(new Blockly.FieldDropdown([["无符号8位整数", "_one_uchar"], ["无符号16位整数", "_one_ushort"], ["无符号32位整数", "_one_uint32"], ["8位整数", "_one_char"], ["16位整数", "_one_short"], ["32位整数", "_one_int32"]]), "data");
        this.appendValueInput("dat")
            .setCheck("Number");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("到地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('写一个数据到指定地址的EEPROM中，地址最大值为32768');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
Blockly.Blocks['zly188_eeprom_sector_erase'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("EEPROM擦除");
        this.appendValueInput("addr")
            .setCheck("Number")
            .appendField("第");
        this.appendDummyInput()
            .appendField("扇区");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('EEPROM共有32768字节，每个扇区4096字节，共有8个扇区');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=288');
    }
};
