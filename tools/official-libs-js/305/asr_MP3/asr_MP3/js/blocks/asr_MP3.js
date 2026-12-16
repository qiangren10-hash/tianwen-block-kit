Blockly.Blocks['asr_mp3_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["TWEN_ASR(UART0)", "Serial.begin(9600);  "], ["TWEN_ASR(UART1)", "Serial1.begin(9600);  "], ["ASRPRO(UART0)", "  Serial.begin(9600);     setPinFun(13,SECOND_FUNCTION);   setPinFun(14,SECOND_FUNCTION);"], ["ASRPRO(UART1)", "   Serial1.begin(9600);       setPinFun(2,FORTH_FUNCTION);   setPinFun(3,FORTH_FUNCTION);"], ["ASRPRO(UART3)", "   Serial2.begin(9600);     setPinFun(5,FORTH_FUNCTION);   setPinFun(6,FORTH_FUNCTION);"]]), "mcu")
            .appendField("初始化MP3模块");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_cmd'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART0", " Serial"], ["UART1", " Serial1"], ["UART2", " Serial2"]]), "chuankou")
            .appendField("MP3模块");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["下一首", "0x01"], ["上一首", "0x02"], ["音量+", "0x04"], ["音量-", "0x05"], ["播放", "0x0D"], ["暂停", "0x0E"], ["停止播放", "0x16"], ["进入睡眠", "0x0A"], ["模块复位", "0x0C"], ["停止插播，播放背景", "0x15"], ["查询音量", "0x43"], ["查询当前 EQ", "0x44"], ["TF 当前曲目", "0x4C"]]), "CMD");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_cmd1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART0", " Serial"], ["UART1", " Serial1"], ["UART2", " Serial2"]]), "chuankou")
            .appendField("MP3模块");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["指定曲目(1~2999)", "0x03"], ["音量(1~30)", "0x06"], ["指定 EQ0/1/2/3/4/5", "0x07"], ["环指定曲目播放(1~2999)", "0x08"], ["指定播放设1/2/3/4/5(U/SD/AUX/SLEEP/FLASH)", "0x09"], ["指定文件夹播放1-10(需要自己设定)", "0x0F"], ["全部循环播放(0停1开始）", "0x11"], ["指定 MP3文件夹曲目(0~9999)", "0x12"], ["插播广告(0~9999)", "0x13"], ["查询文件夹曲目总数", "0x4E"]]), "CMD");
        this.appendDummyInput()
            .appendField("命令反馈(0关1开)")
            .appendField(new Blockly.FieldDropdown([["0", "0x00"], ["1", "0x01"]]), "DEL");
        this.appendValueInput("dta")
            .setCheck(null)
            .appendField("数据");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_cmd2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART0", " Serial"], ["UART1", " Serial1"], ["UART2", " Serial2"]]), "chuankou")
            .appendField(new Blockly.FieldDropdown([["指定文件夹和曲目播放", "0x14"]]), "CMD");
        this.appendDummyInput()
            .appendField("命令反馈(0关1开)")
            .appendField(new Blockly.FieldDropdown([["0", "0x00"], ["1", "0x01"]]), "DEL");
        this.appendValueInput("wjj")
            .setCheck(null)
            .appendField("文件夹(1~10)");
        this.appendValueInput("dta")
            .setCheck(null)
            .appendField("曲目(1~1999)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_rx'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART0", " Serial"], ["UART1", " Serial1"], ["UART2", " Serial2"]]), "chuankou")
            .appendField("查询MP3是否有返回数据");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_dq'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取MP3返回CMD指令");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_dq1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("读取MP3返回CMD值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_cmdzl'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("CMD")
            .appendField(new Blockly.FieldDropdown([["错误", "0x40"], ["应答", "0x41"], ["播放结束", "0x3D"], ["TF卡插入", "0x3A"], ["TF卡拔出", "0x3B"], ["音量", "0x43"], ["当前 EQ", "0x44"], ["文件夹曲目总数", "0x4C"]]), "cmd");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
Blockly.Blocks['asr_mp3_cmd_sz'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("CMD值")
            .appendField(new Blockly.FieldDropdown([["初始化中", "0x01"], ["当前处于睡眠模式", "0x02"], ["串口接收错误", "0x03"], ["校验出错", "0x04"], ["指定文件超范围", "0x05"], ["未找到指定的文件", "0x06"], ["插播指令错误", "0x07"], ["插入优盘", "0x01"], ["插入内存卡", "0x02"], ["插入内存卡优盘", "0x03"], ["拔出优盘", "0x01"], ["拔出内存卡", "0x02"]]), "cmd");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(75);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=572&extra=');
    }
};
