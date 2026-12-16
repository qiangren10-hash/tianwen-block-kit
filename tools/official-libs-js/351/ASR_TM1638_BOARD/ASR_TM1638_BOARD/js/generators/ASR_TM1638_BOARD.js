Blockly.Arduino['asr_tm1638_board_begin'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.begin();' + '\n';
    return code;
};
Blockly.Arduino['asr_digitnums'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_math_number_bit'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_inout_onoff'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_tm1638_board_display_time'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    var value_m = Blockly.Arduino.valueToCode(block, 'm', Blockly.Arduino.ORDER_ATOMIC);
    var value_s = Blockly.Arduino.valueToCode(block, 's', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.display_time(' + value_h + ', ' + value_m + ', ' + value_s + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_tm1638_board_display_num'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.display_num(' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_tm1638_board_display_bit'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.display_bit(' + value_num + ', (' + value_bit + '- 1 ), ' + value_point + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_tm1638_board_clear'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.clear();' + '\n';
    return code;
};
Blockly.Arduino['asr_tm1638_board_display_float'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.display_float(' + value_num + ', ' + value_precision + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_tm1638_board_read_key'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.read_key()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_tm1638_board_write_all_led'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.write_all_LED(' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_tm1638_board_set_brightness'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dio = Blockly.Arduino.valueToCode(block, 'DIO', Blockly.Arduino.ORDER_ATOMIC);
    var value_stb = Blockly.Arduino.valueToCode(block, 'STB', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ASR_TM1638_BOARD'] = '#include "' + 'myLib/ASR_TM1638_BOARD.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '_' + value_sck + '_ ' + value_dio + '_ ' + value_stb + ''] = 'TM1638_BOARD tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '(' + value_sck + ', ' + value_dio + ', ' + value_stb + ');'
    var code = 'tm1638_' + value_sck + '_' + value_dio + '_' + value_stb + '.set_brightness(' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_flatbitnums'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
