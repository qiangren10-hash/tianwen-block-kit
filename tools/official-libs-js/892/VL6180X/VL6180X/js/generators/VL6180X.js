Blockly.Arduino['vl6180x'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'from libs import lib'] = '#include "' + 'from libs import lib' + '"'
    Blockly.Arduino.definitions_['include_' + 'import mylib'] = '#include "' + 'import mylib' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'instance = mylib_' + value_value + ')'] = 'instance = mylib(' + value_value + ')'
    var code = 'instance.set()' + '\n';
    return code;
};
