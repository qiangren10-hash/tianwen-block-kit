Blockly.Blocks['ws2812_demo_33'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内置灯效：【拾音呼吸流光】   亮度")
            .appendField(new Blockly.FieldNumber(5, 0, 10000), "spd")
            .appendField(" ， 声音传感器在引脚")
            .appendField(new Blockly.FieldDropdown([["PC4", "20"]]), "pin")
            .appendField("上");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('本功能需要配合声音传感器使用，我拿max9814测试的\n数字越小,速度越快.\n如果设置了速度，在循环里就不用加延时了\n这些灯效需要放入循环中才能跑起来，建议放在线程中使用');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=860&extra=');
    }
};
