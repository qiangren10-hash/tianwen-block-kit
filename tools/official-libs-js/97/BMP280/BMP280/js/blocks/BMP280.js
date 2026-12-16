Blockly.Blocks['bmp280_read'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("BMP280读取")
            .appendField(new Blockly.FieldDropdown([["气压", "pressure"], ["温度", "temperature"]]), "state");
        this.setOutput(true, "Number");
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=282');
    }
};
Blockly.Blocks['bmp280_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("BMP280初始化");
        this.appendValueInput("SCL")
            .setCheck(null)
            .appendField("SCL");
        this.appendValueInput("SDA")
            .setCheck(null)
            .appendField("SDA");
        this.appendValueInput("ADDR")
            .setCheck(null)
            .appendField("设备地址");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=282');
    }
};

/* Scoped pin selector: other chips keep their original pins_digital block behavior. */
Blockly.Blocks['bmp280_i2c_pin'] = {
    init: function() {
        if (typeof board_type !== 'undefined' && board_type === 'stc32g144k') {
            var options = [];
            var ports = '0123456789AB';
            for (var port = 0; port < ports.length; port++) {
                for (var bit = 0; bit <= (port === 5 ? 4 : 7); bit++) {
                    var pin = 'P' + ports.charAt(port) + '_' + bit;
                    options.push([pin, pin]);
                }
            }
            this.setColour(260);
            this.appendDummyInput().appendField(new Blockly.FieldDropdown(options), 'PIN');
            this.setOutput(true, [Number, 'Number']);
            this.setTooltip('STC32G144K GPIO.h: P0-PB; P5.0-P5.4. I2C requires external pull-ups.');
        } else {
            Blockly.Blocks.pins_digital.init.call(this);
        }
    }
};
