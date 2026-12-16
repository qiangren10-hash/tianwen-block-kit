Blockly.Arduino['hc595int'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck = Blockly.Arduino.valueToCode(block, 'RCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'HC14 ' + value_sda] = '#define ' + 'HC14 ' + value_sda
    Blockly.Arduino.definitions_['define_' + 'HC12 ' + value_rck] = '#define ' + 'HC12 ' + value_rck
    Blockly.Arduino.definitions_['define_' + 'HC11 ' + value_sck] = '#define ' + 'HC11 ' + value_sck
    return '';
};
Blockly.Arduino['hckai'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'HC12=0;';
    return code;
};
Blockly.Arduino['hc5fs'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'uint8 da;for(da=0;da<8;da++){HC14=dat>>7;dat<<=1;HC11= 0;_nop_(); _nop_(); HC11= 1;}';
    return code;
};
Blockly.Arduino['hckguan'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'HC12=1;';
    return code;
};
