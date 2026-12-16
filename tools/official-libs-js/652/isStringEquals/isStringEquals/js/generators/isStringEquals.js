Blockly.Arduino['inttocharpoint'] = function(block) {
    var value_pin1 = Blockly.Arduino.valueToCode(block, 'PIN1', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin2 = Blockly.Arduino.valueToCode(block, 'PIN2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'if(1){\n    char buffer[20];\n    sprintf(buffer, "%d", ' + value_pin1 + ' );\n    size_t length = strlen(buffer);\n    ' + value_pin2 + '= (char*)malloc((length + 1) * sizeof(char));\n    strcpy( ' + value_pin2 + ' , buffer);\n}\n' + '\n';
    return code;
};
Blockly.Arduino['freecharpoint'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'if( ' + ' NULL != ' + value_pin + ' ){\n    free( ' + value_pin + ' );\n    ' + value_pin + ' = NULL ;\n}\n' + '\n';
    return code;
};
Blockly.Arduino['newlocalcharpointtypevalue'] = function(block) {
    var value_lcpn = Blockly.Arduino.valueToCode(block, 'lcpn', Blockly.Arduino.ORDER_ATOMIC);
    var value_lcpv = Blockly.Arduino.valueToCode(block, 'lcpv', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'char* ' + value_lcpn + ' = ' + value_lcpv + '\n';
    return code;
};
Blockly.Arduino['insertnull'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'NULL';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['isstringequals'] = function(block) {
    var value_pin1 = Blockly.Arduino.valueToCode(block, 'PIN1', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin2 = Blockly.Arduino.valueToCode(block, 'PIN2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.setups_['value_pin1 = "";' + 'value_pin2 = "";'] = 'value_pin1 = "";' + 'value_pin2 = "";'
    var code = value_pin1 + '.equals(' + value_pin2 + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['newglobalcharpointtypevalue'] = function(block) {
    var value_gcpn = Blockly.Arduino.valueToCode(block, 'gcpn', Blockly.Arduino.ORDER_ATOMIC);
    var value_gcpv = Blockly.Arduino.valueToCode(block, 'gcpv', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'char* ' + value_gcpn + ' = NULL;'] = 'char* ' + value_gcpn + ' = NULL;'
    var code = value_gcpn + ' = ' + value_gcpv + ';' + '\n';
    return code;
};
