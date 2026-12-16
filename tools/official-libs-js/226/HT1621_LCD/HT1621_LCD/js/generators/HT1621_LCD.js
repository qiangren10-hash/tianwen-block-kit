Blockly.Arduino['ht1621_lcd_init'] = function(block) {
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_wr = Blockly.Arduino.valueToCode(block, 'WR', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'DATA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var CS_port = value_cs.slice(0, 2);
var CS_pin = 0x01 << value_cs.slice(3);
if (CS_pin < 0x10) {
  CS_pin = "0x0" + CS_pin.toString(16);
} else {
  CS_pin = "0x" + CS_pin.toString(16);
}
var WR_port = value_wr.slice(0, 2);
var WR_pin = 0x01 << value_wr.slice(3);
if (WR_pin < 0x10) {
  WR_pin = "0x0" + WR_pin.toString(16);
} else {
  WR_pin = "0x" + WR_pin.toString(16);
}
var DATA_port = value_data.slice(0, 2);
var DATA_pin = 0x01 << value_data.slice(3);
if (DATA_pin < 0x10) {
  DATA_pin = "0x0" + DATA_pin.toString(16);
} else {
  DATA_pin = "0x" + DATA_pin.toString(16);
}	
Blockly.Arduino.definitions_['define_HT1621_CS'] = '#define HT1621_CS ' + value_cs;
Blockly.Arduino.definitions_['define_HT1621_CS_MODE'] = '#define HT1621_CS_MODE {' + CS_port + 'M1&=~' + CS_pin + ';' + CS_port + 'M0&=~' + CS_pin + ';}//' + value_cs + '双向IO口';
Blockly.Arduino.definitions_['define_HT1621_WR'] = '#define HT1621_WR ' + value_wr;
Blockly.Arduino.definitions_['define_HT1621_WR_MODE'] = '#define HT1621_WR_MODE {' + WR_port + 'M1&=~' + WR_pin + ';' + WR_port + 'M0&=~' + WR_pin + ';}//' + value_wr + '双向IO口';
Blockly.Arduino.definitions_['define_HT1621_DATA'] = '#define HT1621_DATA ' + value_data;
Blockly.Arduino.definitions_['define_HT1621_DATA_MODE'] = '#define HT1621_DATA_MODE {' + DATA_port + 'M1&=~' + DATA_pin + ';' + DATA_port + 'M0&=~' + DATA_pin + ';}//' + value_data + '双向IO口';
Blockly.Arduino.definitions_['include_ht1621_lcd'] = '#include "mylib/ht1621_lcd.h"';
    var code = 'ht1621_lcd_init();\n';
    return code;
};
Blockly.Arduino['ht1621_lcd_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ht1621_lcd'] = '#include "mylib/ht1621_lcd.h"';
    var code = 'ht1621_lcd_clear();\n';
    return code;
};
Blockly.Arduino['ht1621_lcd_display_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ht1621_lcd'] = '#include "mylib/ht1621_lcd.h"';
    var code = 'ht1621_lcd_display_num(' + value_num + ');\n';
    return code;
};
Blockly.Arduino['ht1621_lcd_display_bit'] = function(block) {
    var value_digit = Blockly.Arduino.valueToCode(block, 'digit', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_dot = Blockly.Arduino.valueToCode(block, 'dot', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ht1621_lcd'] = '#include "mylib/ht1621_lcd.h"';
    var code = 'ht1621_lcd_display_bit('+value_digit+','+value_bit+','+value_dot+');\n';
    return code;
};
Blockly.Arduino['digitnums'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['math_number_bit'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['inout_onoff'] = function(block) {
    var dropdown_pin = block.getFieldValue('PIN');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_pin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ht1621_lcd_clear_bit'] = function(block) {
    var value_nbit = Blockly.Arduino.valueToCode(block, 'nbit', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ht1621_lcd'] = '#include "mylib/ht1621_lcd.h"';
    var code = 'ht1621_lcd_clear_bit('+value_nbit+');\n';
    return code;
};
Blockly.Arduino['ht1621_lcd_display_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_precision = Blockly.Arduino.valueToCode(block, 'precision', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ht1621_lcd'] = '#include "mylib/ht1621_lcd.h"';
    var code = 'ht1621_lcd_display_float(' + value_num +','+value_precision + ');\n';
    return code;
};
Blockly.Arduino['ht1621_lcd_display_time'] = function(block) {
    var value_t1 = Blockly.Arduino.valueToCode(block, 't1', Blockly.Arduino.ORDER_ATOMIC);
    var value_t2 = Blockly.Arduino.valueToCode(block, 't2', Blockly.Arduino.ORDER_ATOMIC);
    var value_point = Blockly.Arduino.valueToCode(block, 'point', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ht1621_lcd'] = '#include "mylib/ht1621_lcd.h"';
    var code = 'ht1621_lcd_display_time(' + value_t1+',' +value_t2+','+value_point + ');\n';
    return code;
};
