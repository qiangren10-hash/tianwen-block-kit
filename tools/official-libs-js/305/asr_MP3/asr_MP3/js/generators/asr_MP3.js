Blockly.Arduino['asr_mp3_init'] = function(block) {
    var dropdown_mcu = block.getFieldValue('mcu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_mp3'] = '#include "' + 'myLib/asr_mp3.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'unsigned char i;'] = 'unsigned char i;'
    Blockly.Arduino.setups_[dropdown_mcu] = dropdown_mcu
    return '';
};
Blockly.Arduino['asr_mp3_cmd'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    var dropdown_cmd = block.getFieldValue('CMD');
    // TODO: Assemble Arduino into code variable.
    var code = "for (i = 0; i < 8; i = i + 1) {" + '\n' + dropdown_chuankou + ".write(MP3_wie_cmd(i," + dropdown_cmd + ",0,0));" + '\n' + "}" + "\n";
    return code;
};
Blockly.Arduino['asr_mp3_cmd1'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    var dropdown_cmd = block.getFieldValue('CMD');
    var dropdown_del = block.getFieldValue('DEL');
    var value_dta = Blockly.Arduino.valueToCode(block, 'dta', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "for (i = 0; i < 8; i = i + 1) {" + '\n' + dropdown_chuankou + ".write(MP3_wie_cmd(i," + dropdown_cmd + "," + dropdown_del + "," + value_dta + "));" + '\n' + "}" + "\n";
    return code;
};
Blockly.Arduino['asr_mp3_cmd2'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    var dropdown_cmd = block.getFieldValue('CMD');
    var dropdown_del = block.getFieldValue('DEL');
    var value_wjj = Blockly.Arduino.valueToCode(block, 'wjj', Blockly.Arduino.ORDER_ATOMIC);
    var value_dta = Blockly.Arduino.valueToCode(block, 'dta', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "for (i = 0; i < 8; i = i + 1) {" + '\n' + dropdown_chuankou + ".write(MP3_wie1_cmd(i," + dropdown_cmd + "," + dropdown_del + "," + value_wjj + "," + value_dta + "));" + '\n' + "}" + "\n";
    return code;
};
Blockly.Arduino['asr_mp3_rx'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    // TODO: Assemble Arduino into code variable.
    var code = "(UART_BUF(" + dropdown_chuankou + ".available()," + dropdown_chuankou + ".read()))";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_mp3_dq'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "UART_DQ(3)";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_mp3_dq1'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "(((UART_DQ(5))<<8)|(UART_DQ(6)))";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_mp3_cmdzl'] = function(block) {
    var dropdown_cmd = block.getFieldValue('cmd');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_cmd;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_mp3_cmd_sz'] = function(block) {
    var dropdown_cmd = block.getFieldValue('cmd');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_cmd;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
