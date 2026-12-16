Blockly.Arduino['example_value_input'] = function(block) {
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'from libs import lib'] = '#include "' + 'from libs import lib' + '"'
    Blockly.Arduino.definitions_['include_' + 'import mylib'] = '#include "' + 'import mylib' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'instance = mylib_' + value_value + ')'] = 'instance = mylib(' + value_value + ')'
    var code = 'instance.set()' + '\n';
    return code;
};
