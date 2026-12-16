Blockly.Arduino['fram_init'] = function(block) {
    var dropdown__ = block.getFieldValue('_');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_CS_PIN'] = '#define CS_PIN ' + dropdown__
    var dropdown___port = dropdown__.slice(0, 2);
    var dropdown___pin = 0x01 << dropdown__.slice(3);
    if (dropdown___pin < 0x10) {
        dropdown___pin = '0x0' + dropdown___pin.toString(16);
    } else {
        dropdown___pin = '0x' + dropdown___pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_CS_INIT'] = '#define CS_INIT {' + dropdown___port + 'M1&=~' + dropdown___pin + ';' + dropdown___port + 'M0|=' + dropdown___pin + ';} //' + dropdown__ + '推挽输出'
    var code = 'CS_INIT;' + '\n';
    return code;
};
