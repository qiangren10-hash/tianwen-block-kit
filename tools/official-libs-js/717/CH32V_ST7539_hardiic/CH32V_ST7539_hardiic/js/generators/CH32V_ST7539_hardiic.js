Blockly.Arduino['st7539_int'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_ST7539_hardiic'] = '#include "' + 'myLib/CH32V_ST7539_hardiic.h' + '"'
    var code = 'ST7539_int();//ST7539初始化\n';
    return code;
};
Blockly.Arduino['st7539_writec'] = function(block) {
    var value_icommand = Blockly.Arduino.valueToCode(block, 'icommand', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7539_writec(' + value_icommand + ');' + '\n';
    return code;
};
Blockly.Arduino['st7539_writed'] = function(block) {
    var value_idata = Blockly.Arduino.valueToCode(block, 'idata', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7539_writed(' + value_idata + ');' + '\n';
    return code;
};
Blockly.Arduino['st7539_write_address'] = function(block) {
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7539_write_address(' + value_y + ',' + value_x + ');' + '\n';
    return code;
};
Blockly.Arduino['st7593_set_all'] = function(block) {
    var value_b = Blockly.Arduino.valueToCode(block, 'b', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7593_set_all(' + value_b + ');' + '\n';
    return code;
};
Blockly.Arduino['st7593_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'ST7593_set_all(0); // 清屏' + '\n';
    return code;
};
