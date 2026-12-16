Blockly.Arduino['wnnhs'] = function(block) {
    var value_hsname = Blockly.Arduino.valueToCode(block, 'hsname', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsdef = Blockly.Arduino.valueToCode(block, 'hsdef', Blockly.Arduino.ORDER_ATOMIC);
    var text_str = block.getFieldValue('str');
    var statements_hsrun = Blockly.Arduino.statementToCode(block, 'hsrun');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void ' + value_hsname + '_' + value_hsdef + ''] = 'void ' + value_hsname + '(' + value_hsdef + ');'
    Blockly.Arduino.definitions_['var_declare_' + 'void ' + value_hsname + '_' + value_hsdef + ')__' + text_str + '\n {' + statements_hsrun + '}'] = 'void ' + value_hsname + '(' + value_hsdef + ')//' + text_str + '\n {' + statements_hsrun + '}'
    return '';
};
Blockly.Arduino['structyes'] = function(block) {
    var text_structnames = block.getFieldValue('structnames');
    var text_jiegouti = block.getFieldValue('jiegouti');
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = 'struct   ' + text_jiegouti + '  ' + text_structnames + ';//' + text_str + '\n';
    return code;
};
Blockly.Arduino['enuminits'] = function(block) {
    var text_enumnames = block.getFieldValue('enumnames');
    var text_str = block.getFieldValue('str');
    var statements_yujunames = Blockly.Arduino.statementToCode(block, 'yujunames');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'typedef enum {__' + text_str + ' \n' + statements_yujunames + '\n }    ' + text_enumnames + ';\n'] = 'typedef enum {//' + text_str + ' \n' + statements_yujunames + '\n }    ' + text_enumnames + ';\n'
    return '';
};
Blockly.Arduino['yiweicc'] = function(block) {
    var value_cfgss = Blockly.Arduino.valueToCode(block, 'CFGSS', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_hextobit = block.getFieldValue('HEXTOBIT');
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = '(' + value_cfgss + ' ' + dropdown_hextobit + ')/*' + text_str + '*/';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hongdingyi'] = function(block) {
    var text_defined = block.getFieldValue('defined');
    var text_curr = block.getFieldValue('curr');
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '   ' + text_defined + '   ' + text_curr + '__' + text_str] = '#define ' + '   ' + text_defined + '   ' + text_curr + '//' + text_str
    return '';
};
Blockly.Arduino['structinits'] = function(block) {
    var text_structs = block.getFieldValue('structs');
    var text_str = block.getFieldValue('str');
    var statements_yujunames = Blockly.Arduino.statementToCode(block, 'yujunames');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'struct   ' + text_structs + '{__' + text_str + '\n' + statements_yujunames + '\n};  '] = 'struct   ' + text_structs + '{//' + text_str + '\n' + statements_yujunames + '\n};  '
    return '';
};
Blockly.Arduino['structbianliang'] = function(block) {
    var text_struct_types = block.getFieldValue('struct_types');
    var text_struct_names = block.getFieldValue('struct_names');
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = text_struct_types + ' ' + text_struct_names + ';//' + text_str + '\n';
    return code;
};
Blockly.Arduino['unioninits'] = function(block) {
    var text_union = block.getFieldValue('union');
    var text_str = block.getFieldValue('str');
    var statements_yujunames = Blockly.Arduino.statementToCode(block, 'yujunames');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'typedef union ' + text_union + '{__' + text_str + ' \n' + statements_yujunames + '\n};  '] = 'typedef union ' + text_union + '{//' + text_str + ' \n' + statements_yujunames + '\n};  '
    return '';
};
Blockly.Arduino['enumtbianliang'] = function(block) {
    var text_enumnamesss = block.getFieldValue('enumnamesss');
    var text_num = block.getFieldValue('num');
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = text_enumnamesss + ' = ' + text_num + ',//' + text_str + '\n';
    return code;
};
Blockly.Arduino['wnnhsr'] = function(block) {
    var value_hstype = Blockly.Arduino.valueToCode(block, 'hstype', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsname = Blockly.Arduino.valueToCode(block, 'hsname', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsdef = Blockly.Arduino.valueToCode(block, 'hsdef', Blockly.Arduino.ORDER_ATOMIC);
    var text_str = block.getFieldValue('str');
    var statements_hsrun = Blockly.Arduino.statementToCode(block, 'hsrun');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + value_hstype + ' ' + value_hsname + '_' + value_hsdef + ');' + text_str] = value_hstype + ' ' + value_hsname + '(' + value_hsdef + ');' + text_str
    Blockly.Arduino.definitions_['var_declare_' + value_hstype + ' ' + value_hsname + '_' + value_hsdef + ')__' + text_str + '\n {' + statements_hsrun + '}'] = value_hstype + ' ' + value_hsname + '(' + value_hsdef + ')//' + text_str + '\n {' + statements_hsrun + '}'
    return '';
};
Blockly.Arduino['wnnhsrbak'] = function(block) {
    var value_hsname = Blockly.Arduino.valueToCode(block, 'hsname', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsdef = Blockly.Arduino.valueToCode(block, 'hsdef', Blockly.Arduino.ORDER_ATOMIC);
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = value_hsname + '(' + value_hsdef + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wnnhsrun'] = function(block) {
    var value_hsname = Blockly.Arduino.valueToCode(block, 'hsname', Blockly.Arduino.ORDER_ATOMIC);
    var value_hsdef = Blockly.Arduino.valueToCode(block, 'hsdef', Blockly.Arduino.ORDER_ATOMIC);
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = value_hsname + '(' + value_hsdef + ');//' + text_str + '\n' + '\n';
    return code;
};
Blockly.Arduino['bianliang_tyes'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_blsme = Blockly.Arduino.valueToCode(block, 'blsme', Blockly.Arduino.ORDER_ATOMIC);
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_type + '  ' + value_blsme + '/*' + text_str + '*/';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['bianliang32_tyes'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_blsme = Blockly.Arduino.valueToCode(block, 'blsme', Blockly.Arduino.ORDER_ATOMIC);
    var text_str = block.getFieldValue('str');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_type + '  ' + value_blsme + '/*' + text_str + '*/';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
