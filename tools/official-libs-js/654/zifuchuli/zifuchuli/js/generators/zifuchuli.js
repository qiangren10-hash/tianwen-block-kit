Blockly.Arduino['c51_size'] = function(block) {
    var value_buf = Blockly.Arduino.valueToCode(block, 'buf', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_sting'] = '#include "' + 'mylib/sting.h' + '"'
    var code = 'size(' + value_buf + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['c51_buffercmp'] = function(block) {
    var value_buf = Blockly.Arduino.valueToCode(block, 'buf', Blockly.Arduino.ORDER_ATOMIC);
    var value_buf1 = Blockly.Arduino.valueToCode(block, 'buf1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_sting'] = '#include "' + 'mylib/sting.h' + '"'
    var code = 'Buffercmp(' + value_buf + ',' + value_buf1 + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['c51_sub_sting'] = function(block) {
    var value_buf = Blockly.Arduino.valueToCode(block, 'buf', Blockly.Arduino.ORDER_ATOMIC);
    var value_kaishi = Blockly.Arduino.valueToCode(block, 'kaishi', Blockly.Arduino.ORDER_ATOMIC);
    var value_jieshu = Blockly.Arduino.valueToCode(block, 'jieshu', Blockly.Arduino.ORDER_ATOMIC);
    var value_huanchun = Blockly.Arduino.valueToCode(block, 'huanchun', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_sting'] = '#include "' + 'mylib/sting.h' + '"'
    var code = '_sub_sting(' + value_buf + ',' + value_kaishi + ',' + value_jieshu + ',' + value_huanchun + ');' + '\n';
    return code;
};
Blockly.Arduino['c51_sting'] = function(block) {
    var value_buf = Blockly.Arduino.valueToCode(block, 'buf', Blockly.Arduino.ORDER_ATOMIC);
    var value_kaishi = Blockly.Arduino.valueToCode(block, 'kaishi', Blockly.Arduino.ORDER_ATOMIC);
    var value_jieshu = Blockly.Arduino.valueToCode(block, 'jieshu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_sting'] = '#include "' + 'mylib/sting.h' + '"'
    var code = '_sting(' + value_buf + ',' + value_kaishi + ',' + value_jieshu + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
