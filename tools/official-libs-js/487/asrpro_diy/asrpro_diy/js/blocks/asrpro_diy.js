Blockly.Blocks['asr_demo'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("演示程序：")
            .appendField(new Blockly.FieldTextInput("https://haohaodada.com/C51/asr_pro.php?id=78924"), "NAME");
        this.setInputsInline(true);
        this.setColour(180);
        this.setTooltip('复制浏览器打开.\n我自己写的一个网络时钟程序，喜欢可以用来参考，如果有问题可以自行修正');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=993&extra=');
    }
};
Blockly.Blocks['asr_pcb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("pcb开源地址")
            .appendField(new Blockly.FieldTextInput("https://oshwhub.com/iiiv/ASPROta-zhan-ban"), "NAME");
        this.setInputsInline(false);
        this.setColour(180);
        this.setTooltip('复制浏览器打开.\nPCB开源工程，欢迎打样');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=993&extra=');
    }
};
Blockly.Blocks['asr_img'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldImage("https://haohaodada.com/jpeguploadfile/headfiles/202305221446176879.png", 20, 20, "※"))
            .appendField("这是一个asrpro拓展板分享");
        this.appendDummyInput()
            .appendField(new Blockly.FieldImage("https://haohaodada.com/jpeguploadfile/hardware/202305221443244835.png", 200, 100, "※"));
        this.appendDummyInput()
            .appendField("                                  作者 : ii🅥");
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=993&extra=');
    }
};
