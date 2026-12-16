Blockly.Arduino['ht1621_init'] = function(block) {
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rd = Blockly.Arduino.valueToCode(block, 'RD', Blockly.Arduino.ORDER_ATOMIC);
    var value_wr = Blockly.Arduino.valueToCode(block, 'WR', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'DATA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HT1621'] = '#include "' + 'myLib/CH32V_HT1621.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'HT1621 ht1621_' + value_cs + '_ ' + value_rd + '_ ' + value_wr + '_ ' + value_data + ''] = 'HT1621 ht1621(' + value_cs + ', ' + value_rd + ', ' + value_wr + ', ' + value_data + ');'
    var code = 'ht1621.begin();' + '\n';
    return code;
};
Blockly.Arduino['ht1621_write_data'] = function(block) {
    var value_reg = Blockly.Arduino.valueToCode(block, 'reg', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HT1621'] = '#include "' + 'myLib/CH32V_HT1621.h' + '"'
    var code = 'ht1621.write_data(' + value_reg + ', ' + value_dat + ');' + '\n';
    return code;
};
Blockly.Arduino['ht1621_read_data'] = function(block) {
    var value_reg = Blockly.Arduino.valueToCode(block, 'reg', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HT1621'] = '#include "' + 'myLib/CH32V_HT1621.h' + '"'
    var code = 'ht1621.read_data(' + value_reg + ');';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ht1621_write_all_data'] = function(block) {
    var value_reg = Blockly.Arduino.valueToCode(block, 'reg', Blockly.Arduino.ORDER_ATOMIC);
    var value_cnt = Blockly.Arduino.valueToCode(block, 'cnt', Blockly.Arduino.ORDER_ATOMIC);
    var text_dat = block.getFieldValue('dat');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HT1621'] = '#include "' + 'myLib/CH32V_HT1621.h' + '"'
    var code = 'ht1621.write_all_data(' + value_reg + ', ' + text_dat + ', ' + value_cnt + ');' + '\n';
    return code;
};
Blockly.Arduino['ht1621_read_all_data'] = function(block) {
    var value_reg = Blockly.Arduino.valueToCode(block, 'reg', Blockly.Arduino.ORDER_ATOMIC);
    var value_cnt = Blockly.Arduino.valueToCode(block, 'cnt', Blockly.Arduino.ORDER_ATOMIC);
    var text_dat = block.getFieldValue('dat');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HT1621'] = '#include "' + 'myLib/CH32V_HT1621.h' + '"'
    var code = 'ht1621.read_all_data(' + value_reg + ', ' + text_dat + ', ' + value_cnt + ');' + '\n';
    return code;
};
Blockly.Arduino['ht1621_set_buzzer_frequency'] = function(block) {
    var dropdown_fre = block.getFieldValue('fre');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HT1621'] = '#include "' + 'myLib/CH32V_HT1621.h' + '"'
    var code = 'ht1621.set_buzzer_frequency(' + dropdown_fre + ');' + '\n';
    return code;
};
Blockly.Arduino['ht1621_buzzer_control'] = function(block) {
    var dropdown_runflag = block.getFieldValue('runflag');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_HT1621'] = '#include "' + 'myLib/CH32V_HT1621.h' + '"'
    var code = 'ht1621.buzzer_control(' + dropdown_runflag + ');' + '\n';
    return code;
};
