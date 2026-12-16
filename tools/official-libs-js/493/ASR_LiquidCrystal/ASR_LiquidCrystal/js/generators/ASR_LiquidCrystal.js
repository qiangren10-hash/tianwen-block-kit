Blockly.Arduino['asr_liquidcrystal_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'ADDR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.begin('+value_addr+');\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_clear'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.clear();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_setcursor'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'X', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'Y', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.setCursor(' + value_x + ',' + value_y + ');\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_printstr'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.printstr(' + value_str + ');\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_blink_on'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.blink_on();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_blink_off'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.blink_off();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_cursor_on'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.cursor_on();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_cursor_off'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.cursor_off();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_nodisplay'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.noDisplay();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_display'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.display();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_nobacklight'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.noBacklight();\n';
    return code;
};
Blockly.Arduino['asr_liquidcrystal_backlight'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ASR_LiquidCrystal'] = '#include "myLib/ASR_LiquidCrystal.h"'
    Blockly.Arduino.definitions_['declare_ASR_LiquidCrystal_' + value_sda + '_' + value_scl] = 'ASR_LiquidCrystal  ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '(' + value_sda + ',' + value_scl + ');'
    var code = 'ASR_LiquidCrystal_' + value_sda + '_' + value_scl + '.backlight();\n';
    return code;
};
