Blockly.Arduino['bluekey_init'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_status = block.getFieldValue('STATUS');
    // TODO: Assemble Arduino into code variable.
        var port = value_ioinput.slice(0, 2);
    var pin = 0x01 << value_ioinput.slice(3);
    if (pin < 0x10) {
        pin = "0x0" + pin.toString(16);
    } else {
        pin = "0x" + pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_BLUE_KEY_PIN'] = '#define BLUE_KEY_PIN ' + value_ioinput;
    Blockly.Arduino.definitions_['define_BLUE_KEY_MODE'] = '#define BLUE_KEY_MODE {' + port + 'M1|=' + pin + ';' + port + 'M0&=~' + pin + ';}//' + value_ioinput + '高阻输入IO口';
    Blockly.Arduino.definitions_['define_BLUE_KEY_LONG_TIME'] = '#define BLUE_KEY_LONG_TIME '+value_arg1;
  Blockly.Arduino.definitions_['define_BLUE_KEY_PRESSED_STATUS'] = '#define BLUE_KEY_PRESSED_STATUS '+dropdown_status;
    Blockly.Arduino.definitions_['include_bluekey.h'] = '#include "myLib/bluekey.h"';
    var code = '';
    return code;
};
Blockly.Arduino['bluekey_scan'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'bluekey_scan();';
    return code;
};
Blockly.Arduino['bluekey_count'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'bluekey_count();';
    return code;
};
Blockly.Arduino['bluekey_type'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'bluekey_type';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bluekey_type_def'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bluekey_type_set'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'ARG1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'bluekey_type=' + value_arg1 + ';';
    return code;
};
