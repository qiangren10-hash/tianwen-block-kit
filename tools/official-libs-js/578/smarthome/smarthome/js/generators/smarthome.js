Blockly.Arduino['smarthome'] = function(block) {
    var value_snid = Blockly.Arduino.valueToCode(block, 'snid', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_smartHome'] = '#include "' + 'myLib/smartHome.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SystemData sysData;'] = 'SystemData sysData;'
    var code = 'action(' + value_snid + ',&' +value_data + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xxx_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_xxx'] = '#include "mylib/xxx.h"';
    var code = 'xxx_init();//xxx初始化或输出\n';
    return code;
};
Blockly.Arduino['xxx2_init'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'ARG1', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'ARG2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_xxx2'] = '#include "mylib/xxx2.h"';
    var code = 'xxx2_init(' + value_arg1 + ',' +value_arg2 + ');//xxx2_初始化或输出\n';
    return code;
};
