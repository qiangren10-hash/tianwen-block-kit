Blockly.Arduino['uart_data1'] = function(block) {
    var variable_uart = Blockly.Arduino.variableDB_.getName(block.getFieldValue('uart'), Blockly.Variables.NAME_TYPE);
    var statements_data = Blockly.Arduino.statementToCode(block, 'data');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'typedef struct {' + '\n' + statements_data + '} structure_' + variable_uart + ';' + '\n' + 'typedef union {' + '\n' + '  structure_' + variable_uart + ' dat_' + variable_uart + ';' + '\n' + '  uint8 _buf_' + variable_uart + '[sizeof_structure_' + variable_uart + ')];' + '\n' + '}couse_' + variable_uart + ';' + '\n' + 'couse_' + variable_uart + ' xdata ' + variable_uart + ';'] = 'typedef struct {' + '\n' + statements_data + '} structure_' + variable_uart + ';' + '\n' + 'typedef union {' + '\n' + '  structure_' + variable_uart + ' dat_' + variable_uart + ';' + '\n' + '  uint8 _buf_' + variable_uart + '[sizeof(structure_' + variable_uart + ')];' + '\n' + '}couse_' + variable_uart + ';' + '\n' + 'couse_' + variable_uart + ' xdata ' + variable_uart + ';'
    return '';
};
Blockly.Arduino['uart_data2'] = function(block) {
    var variable_uart = Blockly.Arduino.variableDB_.getName(block.getFieldValue('uart'), Blockly.Variables.NAME_TYPE);
    var dropdown_uint = block.getFieldValue('uint');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_uint + ' ' + variable_uart + ';' + '\n';
    return code;
};
Blockly.Arduino['uart_data3'] = function(block) {
    var variable_uart = Blockly.Arduino.variableDB_.getName(block.getFieldValue('uart'), Blockly.Variables.NAME_TYPE);
    var variable_data = Blockly.Arduino.variableDB_.getName(block.getFieldValue('data'), Blockly.Variables.NAME_TYPE);
    var value_mun = Blockly.Arduino.valueToCode(block, 'mun', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_uart + '.dat_' + variable_uart + '.' + variable_data + ' = ' + value_mun + ';' + '\n';
    return code;
};
Blockly.Arduino['uart_data4'] = function(block) {
    var variable_uart = Blockly.Arduino.variableDB_.getName(block.getFieldValue('uart'), Blockly.Variables.NAME_TYPE);
    var variable_data = Blockly.Arduino.variableDB_.getName(block.getFieldValue('data'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = variable_uart + '.dat_' + variable_uart + '.' + variable_data;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['uart_data5'] = function(block) {
    var variable_uart = Blockly.Arduino.variableDB_.getName(block.getFieldValue('uart'), Blockly.Variables.NAME_TYPE);
    var value_mun = Blockly.Arduino.valueToCode(block, 'mun', Blockly.Arduino.ORDER_ATOMIC);
    var value_mun1 = Blockly.Arduino.valueToCode(block, 'mun1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_uart + '._buf_' + variable_uart + '[' + value_mun + '] = ' + value_mun1 + ';' + '\n';
    return code;
};
Blockly.Arduino['uart_data6'] = function(block) {
    var variable_uart = Blockly.Arduino.variableDB_.getName(block.getFieldValue('uart'), Blockly.Variables.NAME_TYPE);
    var value_mun = Blockly.Arduino.valueToCode(block, 'mun', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_uart + '._buf_' + variable_uart + '[' + value_mun + '] ';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['uart_data7'] = function(block) {
    var variable_uart = Blockly.Arduino.variableDB_.getName(block.getFieldValue('uart'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = 'sizeof(structure_' + variable_uart + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
