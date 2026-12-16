Blockly.Arduino['max98357_simple'] = function(block) {
    var value_bclk = Blockly.Arduino.valueToCode(block, 'BCLK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    
    Blockly.Arduino.definitions_['include_' + '#include<Arduino.h>'] = '#include "' + '#include<Arduino.h>' + '"'
    
    Blockly.Arduino.setups_['pinMode_BCLK_OUTPUT)；digitalWrite_BCLK_LOW);Serial_println_MAX98357测试OK'] = 'pinMode(BCLK,OUTPUT)；digitalWrite(BCLK,LOW);Serial.println(MAX98357测试OK);'
    return '';
};
Blockly.Arduino['sdard'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'LED PA0'] = '#define ' + 'LED PA0'
    Blockly.Arduino.definitions_['include_' + 'myLib_xxx'] = '#include "' + 'myLib/xxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_pin + '_' + value_pin + ''] = 'class_name myclass_' + value_pin + '(' + value_pin + ');'
    Blockly.Arduino.setups_['myclass_' + value_pin + '_init'] = 'myclass_' + value_pin + '.init();'
    var code = 'myclass_' + value_pin + '.write();' + '\n';
    return code;
};
Blockly.Arduino['sdcard'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'LED PA0'] = '#define ' + 'LED PA0'
    Blockly.Arduino.definitions_['include_' + 'myLib_xxx'] = '#include "' + 'myLib/xxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_pin + '_' + value_pin + ''] = 'class_name myclass_' + value_pin + '(' + value_pin + ');'
    Blockly.Arduino.setups_['myclass_' + value_pin + '_init'] = 'myclass_' + value_pin + '.init();'
    var code = 'myclass_' + value_pin + '.write();' + '\n';
    return code;
};
Blockly.Arduino['sdcard_begin'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_SDCARD'] = '#include "myLib/CH32V_SDCARD.h"'
    Blockly.Arduino.definitions_['var_declare_sdcard'] = 'SDCARD sdcard('+value_pin+');'
    var code = 'sdcard.begin();\n';
    return code;
};
Blockly.Arduino['sdcard_get_sector_count'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_SDCARD'] = '#include "myLib/CH32V_SDCARD.h"'
    var code = 'sdcard.get_sector_count()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['sdcard_read_disk'] = function(block) {
    var value_sector = Blockly.Arduino.valueToCode(block, 'sector', Blockly.Arduino.ORDER_ATOMIC);
    var value_cnt = Blockly.Arduino.valueToCode(block, 'cnt', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_SDCARD'] = '#include "myLib/CH32V_SDCARD.h"'
    var code = 'sdcard.read_disk('+text_buf+','+value_sector+','+value_cnt+');\n';
    return code;
};
Blockly.Arduino['sdcard_write_disk'] = function(block) {
    var value_sector = Blockly.Arduino.valueToCode(block, 'sector', Blockly.Arduino.ORDER_ATOMIC);
    var value_cnt = Blockly.Arduino.valueToCode(block, 'cnt', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_SDCARD'] = '#include "myLib/CH32V_SDCARD.h"'
    var code = 'sdcard.write_disk('+text_buf+','+value_sector+','+value_cnt+');\n';
    return code;
};
Blockly.Arduino['sdcard_dis_select'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_SDCARD'] = '#include "myLib/CH32V_SDCARD.h"'
    var code = 'sdcard.dis_select();\n';
    return code;
};
Blockly.Arduino['unnamed'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CH32V_SDCARD'] = '#include "myLib/CH32V_SDCARD.h"'
    var code = 'sdcard.select();\n';
    return code;
};
