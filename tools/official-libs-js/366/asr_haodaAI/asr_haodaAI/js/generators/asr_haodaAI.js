Blockly.Arduino['haodaai_getlabel'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'haodaai.getLabel()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaai_set_algorithm'] = function(block) {
    var dropdown_algorithm = block.getFieldValue('algorithm');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'haodaai.set_algorithm_' + dropdown_algorithm + '();' + '\n';
    return code;
};
Blockly.Arduino['haodaai_set_param_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'haodaai.set_param_Num(' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaai_set_param_blob'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_color = block.getFieldValue('color');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'haodaai.set_param_Blob(' + value_index + ', ' + value_w + ', ' + value_h + ', kColor' + dropdown_color + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaai_set_param_color'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_w = Blockly.Arduino.valueToCode(block, 'w', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'haodaai.set_param_Color(' + value_index + ', ' + value_x + ', ' + value_y + ', ' + value_w + ', ' + value_h + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaai_getresult'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'haodaai.getResult()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaai_getresult_buf'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t haodaai_result[10];'] = 'uint8_t haodaai_result[10];'
    var code = 'haodaai.getResult(' + value_index + ', haodaai_result);' + '\n';
    return code;
};
Blockly.Arduino['haodaai_getqrcodevalue'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'haodaai.getQrCodeValue()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaai_20classes'] = function(block) {
    var dropdown_class20 = block.getFieldValue('class20');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'k' + dropdown_class20;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaai_card'] = function(block) {
    var dropdown_card = block.getFieldValue('card');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    var code = 'kCard' + dropdown_card;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaai_begin'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_haodaAI'] = '#include "' + 'myLib/asr_haodaAI.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'haodaAI haodaai_0x60'] = 'haodaAI haodaai(0x60);'
    var code = 'taskENTER_CRITICAL();\n' + '  haodaai.begin();\n' + 'taskEXIT_CRITICAL();' + '\n';
    return code;
};
Blockly.Arduino['haodaai_getresult_buf_get1'] = function(block) {
    var dropdown_info = block.getFieldValue('info');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t haodaai_result[10];'] = 'uint8_t haodaai_result[10];'
    var code = '((uint16_t)haodaai_result[' + (2 * dropdown_info - 2) + '] << 8) + haodaai_result[' + (2 * dropdown_info - 1) + ']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaai_getresult_buf_get2'] = function(block) {
    var dropdown_info = block.getFieldValue('info');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t haodaai_result[10];'] = 'uint8_t haodaai_result[10];'
    var code = '((uint16_t)haodaai_result[' + (2 * dropdown_info - 2) + '] << 8) + haodaai_result[' + (2 * dropdown_info - 1) + ']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaai_getresult_buf_get3'] = function(block) {
    var dropdown_info = block.getFieldValue('info');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t haodaai_result[10];'] = 'uint8_t haodaai_result[10];'
    var code = '((uint16_t)haodaai_result[' + (2 * dropdown_info - 2) + '] << 8) + haodaai_result[' + (2 * dropdown_info - 1) + ']';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
