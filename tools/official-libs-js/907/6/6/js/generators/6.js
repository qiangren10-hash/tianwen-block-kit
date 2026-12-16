Blockly.Arduino['xxx_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'import mylib'] = '#include "' + 'import mylib' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'instance = mylib_myclass_)'] = 'instance = mylib.myclass()'
    var code = 'instance.init()' + '\n';
    return code;
};
