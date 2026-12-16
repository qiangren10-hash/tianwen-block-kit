Blockly.Arduino['zly188_eeprom_read_data'] = function(block) {
    var dropdown_data = block.getFieldValue('data');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/asr_eeprom.h"] = '#include "' + "myLib/asr_eeprom.h" + '"'
    var code = "eeprom_read_" + dropdown_data + "(" + value_addr + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zly_eeprom_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/asr_eeprom.h"] = '#include "' + "myLib/asr_eeprom.h" + '"'
    var code = 'eeprom_init();//eeprom初始化确认存储位置和空间大小\n';
    return code;
};
Blockly.Arduino['zly188_eeprom_read_data_buf'] = function(block) {
    var dropdown_data = block.getFieldValue('data');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/asr_eeprom.h"] = '#include "' + "myLib/asr_eeprom.h" + '"'
    var code = "eeprom_read" + dropdown_data + "(" + value_addr + "," + text_buf + "," + value_len + ");" + "\n";
    return code;
};
Blockly.Arduino['zly188_eeprom_write_data_buf'] = function(block) {
    var dropdown_data = block.getFieldValue('data');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/asr_eeprom.h"] = '#include "' + "myLib/asr_eeprom.h" + '"'
    var code = "eeprom_write" + dropdown_data + "(" + value_addr + "," + text_buf + "," + value_len + ");" + "\n";
    return code;
};
Blockly.Arduino['zly188_eeprom_write_data'] = function(block) {
    var dropdown_data = block.getFieldValue('data');
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/asr_eeprom.h"] = '#include "' + "myLib/asr_eeprom.h" + '"'
    var code = "eeprom_write" + dropdown_data + "(" + value_addr + "," + value_dat + ");" + "\n";
    return code;
};
Blockly.Arduino['zly188_eeprom_sector_erase'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/asr_eeprom.h"] = '#include "' + "myLib/asr_eeprom.h" + '"'
    var code = "eeprom_sector_erase" + "(" + value_addr + ");";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
