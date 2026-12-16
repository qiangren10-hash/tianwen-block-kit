Blockly.Arduino['irsendrev_recv_begin'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.begin(' + value_pin + ');\n';
    return code;
};
Blockly.Arduino['irsendrev_recv_addr'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.recv_addr()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['irsendrev_recv'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.recv()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['irsendrev_available'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.available()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['irsendrev_recv_callback'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.recv_callback();\n';
    return code;
};
Blockly.Arduino['irsendrev_send_begin'] = function(block) {
    var dropdown_channel = block.getFieldValue('channel');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.begin(' + dropdown_channel +');\n';
    return code;
};
Blockly.Arduino['irsendrev_send_nec'] = function(block) {
    var value_address = Blockly.Arduino.valueToCode(block, 'address', Blockly.Arduino.ORDER_ATOMIC);
    var value_command = Blockly.Arduino.valueToCode(block, 'command', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.send_nec(' + value_address + ', ' + value_command + ');\n';
    return code;
};
Blockly.Arduino['irsendrev_send_raw'] = function(block) {
    var value_buf = Blockly.Arduino.valueToCode(block, 'buf', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_asr_IRSendRev'] = '#include "myLib/My_IR.h"'
    Blockly.Arduino.definitions_['var_declare_irsendrev'] = 'IRSendRev irsendrev;'
    var code = 'irsendrev.sendRaw(' + value_buf + ', ' + value_length + ', 38000);\n';
    return code;
};
