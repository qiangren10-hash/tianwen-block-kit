Blockly.Arduino['ir_mibox_begin'] = function(block) {
    var dropdown_channel = block.getFieldValue('channel');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_myLib_ir_MiBox'] = '#include "myLib/ir_MiBox.h"'
    Blockly.Arduino.definitions_['var_declare_mibox'] = 'IRMiBox mibox;'
    var code = 'mibox.begin(' + dropdown_channel +');//MiBox红外发送初始化\n';
    return code;
};
Blockly.Arduino['ir_mibox_send'] = function(block) {
    var value_data_code = Blockly.Arduino.valueToCode(block, 'data_code', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_myLib_ir_MiBox'] = '#include "myLib/ir_MiBox.h"'
    Blockly.Arduino.definitions_['var_declare_mibox'] = 'IRMiBox mibox;'
    var code = 'mibox.send_MiBox(' + value_data_code + ');//MiBox红外单次发送\n';
    return code;
};
Blockly.Arduino['ir_mibox_send_repeat'] = function(block) {
    var value_data_code = Blockly.Arduino.valueToCode(block, 'data_code', Blockly.Arduino.ORDER_ATOMIC);
    var value_t = Blockly.Arduino.valueToCode(block, 't', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_myLib_ir_MiBox'] = '#include "myLib/ir_MiBox.h"'
    Blockly.Arduino.definitions_['var_declare_mibox'] = 'IRMiBox mibox;'
    var code = 'mibox.send_MiBox_repeat(' + value_data_code + ', ' + value_t + ');//MiBox红外循环多次发送\n';
    return code;
};
Blockly.Arduino['ir_mibox_data_code'] = function(block) {
    var dropdown_data_code = block.getFieldValue('data_code');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_data_code;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
