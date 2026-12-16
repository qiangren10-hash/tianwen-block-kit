Blockly.Arduino['mp3_init'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "mylib/stc_mp3.h"] = '#include "' + "mylib/stc_mp3.h" + '"'
    Blockly.Arduino.setups_[dropdown_chuankou] = dropdown_chuankou
    return '';
};
Blockly.Arduino['mp3_cmd'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    var dropdown_cmd = block.getFieldValue('CMD');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "UARTX             " + dropdown_chuankou] = '#define ' + "UARTX             " + dropdown_chuankou
    var code = " MP3_wie_cmd(" + dropdown_cmd + ",0,0);" + "\n";
    return code;
};
Blockly.Arduino['mp3_cmd1'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    var dropdown_cmd = block.getFieldValue('CMD');
    var dropdown_del = block.getFieldValue('DEL');
    var value_dta = Blockly.Arduino.valueToCode(block, 'dta', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "UARTX             " + dropdown_chuankou] = '#define ' + "UARTX             " + dropdown_chuankou
    var code = " MP3_wie_cmd(" + dropdown_cmd + "," + dropdown_del + "," + value_dta + ");" + "\n";
    return code;
};
Blockly.Arduino['mp3_cmd2'] = function(block) {
    var dropdown_chuankou = block.getFieldValue('chuankou');
    var dropdown_cmd = block.getFieldValue('CMD');
    var dropdown_del = block.getFieldValue('DEL');
    var value_wjj = Blockly.Arduino.valueToCode(block, 'wjj', Blockly.Arduino.ORDER_ATOMIC);
    var value_dta = Blockly.Arduino.valueToCode(block, 'dta', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "UARTX             " + dropdown_chuankou] = '#define ' + "UARTX             " + dropdown_chuankou
    var code = " MP3_wie1_cmd(" + dropdown_cmd + "," + dropdown_del + "," + value_wjj + "," + value_dta + ");" + "\n";
    return code;
};
