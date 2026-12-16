Blockly.Arduino['tk_per'] = function(block) {
    var dropdown_perer = block.getFieldValue('PERER');
    var value_per = Blockly.Arduino.valueToCode(block, 'PER', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_tsu'] = '#include "' + 'myLib/tsu.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t TKio = 0;'] = 'uint16_t TKio = 0;'
    Blockly.Arduino.setups_['TK_SetBound_' + dropdown_perer + '_' + value_per + ''] = 'TK_SetBound(' + dropdown_perer + ',' + value_per + ');'
    return '';
};
Blockly.Arduino['tk_count'] = function(block) {
    var dropdown_jishu = block.getFieldValue('jishu');
    var value_countt = Blockly.Arduino.valueToCode(block, 'countt', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_tsu'] = '#include "' + 'myLib/tsu.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t TKio = 0;'] = 'uint16_t TKio = 0;'
    var code = 'TK_GetKeyCount(' + dropdown_jishu + ',' + value_countt + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tk_readkey'] = function(block) {
    var dropdown_key = block.getFieldValue('key');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_tsu'] = '#include "' + 'myLib/tsu.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t TKio = 0;'] = 'uint16_t TKio = 0;'
    var code = 'TK_readkey(' + dropdown_key + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tk_recall'] = function(block) {
    var dropdown_recal = block.getFieldValue('recal');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_tsu'] = '#include "' + 'myLib/tsu.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t TKio = 0;'] = 'uint16_t TKio = 0;'
    var code = 'JudgeKey(' + dropdown_recal + ');' + '\n';
    return code;
};
Blockly.Arduino['tk_regulate'] = function(block) {
    var dropdown_linmi = block.getFieldValue('linmi');
    var value_regulate = Blockly.Arduino.valueToCode(block, 'regulate', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t ScanFreq[16] = {15_15_15_15_15_15_15_15_15_15_15_15_15_15_15_15};'] = 'uint16_t ScanFreq[16] = {15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15};'
    Blockly.Arduino.definitions_['include_' + 'myLib_tsu'] = '#include "' + 'myLib/tsu.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t TKio = 0;'] = 'uint16_t TKio = 0;'
    Blockly.Arduino.setups_['ScanFreq[' + dropdown_linmi + '] = ' + value_regulate + ';'] = 'ScanFreq[' + dropdown_linmi + '] = ' + value_regulate + ';'
    return '';
};
Blockly.Arduino['tk_init'] = function(block) {
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t ScanFreq[16] = {15_15_15_15_15_15_15_15_15_15_15_15_15_15_15_15};'] = 'uint16_t ScanFreq[16] = {15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15};'
    Blockly.Arduino.definitions_['include_' + 'myLib_tsu'] = '#include "' + 'myLib/tsu.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t TKio = 0;'] = 'uint16_t TKio = 0;'
    Blockly.Arduino.setups_['tsu_init_TKio'] = 'tsu_init(TKio);'
    return '';
};
Blockly.Arduino['tk_gpio'] = function(block) {
    var dropdown_io = block.getFieldValue('io');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_tsu'] = '#include "' + 'myLib/tsu.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t TKio = 0;'] = 'uint16_t TKio = 0;'
    Blockly.Arduino.setups_['TKio |= ' + dropdown_io + ';'] = 'TKio |= ' + dropdown_io + ';'
    return '';
};
