Blockly.Arduino['otto_init'] = function(block) {
    var value_a = Blockly.Arduino.valueToCode(block, 'A', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    var value_c = Blockly.Arduino.valueToCode(block, 'C', Blockly.Arduino.ORDER_ATOMIC);
    var value_d = Blockly.Arduino.valueToCode(block, 'D', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_OTTO_YALIM5K'] = '#include ' + '"mylib/OTTO_YALIM5K.h"'
    var code = "ottoInit("+value_a+","+value_b+","+value_c+","+value_d+");\n";
    return code;
};
Blockly.Arduino['otto_run'] = function(block) {
    var dropdown_dir = block.getFieldValue('dir');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_OTTO_YALIM5K'] = '#include ' + '"mylib/OTTO_YALIM5K.h"'
    var code = "ottoRun("+dropdown_dir+");\n";
    return code;
};
Blockly.Arduino['otto_set_chassis'] = function(block) {
    var value_height = Blockly.Arduino.valueToCode(block, 'height', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_OTTO_YALIM5K'] = '#include ' + '"mylib/OTTO_YALIM5K.h"'
    var code = "ottoSetChassis("+value_height+");\n";
    return code;
};
Blockly.Arduino['otto_calibration'] = function(block) {
    var value_a = Blockly.Arduino.valueToCode(block, 'A', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    var value_c = Blockly.Arduino.valueToCode(block, 'C', Blockly.Arduino.ORDER_ATOMIC);
    var value_d = Blockly.Arduino.valueToCode(block, 'D', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_OTTO_YALIM5K'] = '#include ' + '"mylib/OTTO_YALIM5K.h"'
    var code = "ottoCalibration("+value_a+","+value_b+","+value_c+","+value_d+");\n";
    return code;
};
Blockly.Arduino['otto_excute'] = function(block) {
    var value_a = Blockly.Arduino.valueToCode(block, 'A', Blockly.Arduino.ORDER_ATOMIC);
    var value_b = Blockly.Arduino.valueToCode(block, 'B', Blockly.Arduino.ORDER_ATOMIC);
    var value_c = Blockly.Arduino.valueToCode(block, 'C', Blockly.Arduino.ORDER_ATOMIC);
    var value_d = Blockly.Arduino.valueToCode(block, 'D', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_OTTO_YALIM5K'] = '#include ' + '"mylib/OTTO_YALIM5K.h"'
    var code = "excute("+value_a+","+value_b+","+value_c+","+value_d+");\n";
    return code;
};
