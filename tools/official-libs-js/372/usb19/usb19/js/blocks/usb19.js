Blockly.Blocks['usbinit'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("usb初始化");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
