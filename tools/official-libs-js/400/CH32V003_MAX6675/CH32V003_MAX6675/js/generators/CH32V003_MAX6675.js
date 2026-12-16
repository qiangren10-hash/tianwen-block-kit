Blockly.Arduino['max6675_hardspi_init'] = function(block) {
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_MAX6675'] = '#include "' + 'myLib/CH32V_MAX6675.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'MAX6675 max6675_' + value_cs + ''] = 'MAX6675 max6675(' + value_cs + ');'
    var code = 'max6675.begin();' + '\n';
    return code;
};
Blockly.Arduino['max6675_softspi_init'] = function(block) {
    var value_so = Blockly.Arduino.valueToCode(block, 'SO', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_MAX6675'] = '#include "' + 'myLib/CH32V_MAX6675.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'MAX6675 max6675_' + value_so + '_ ' + value_sck + '_ ' + value_cs + ''] = 'MAX6675 max6675(' + value_so + ', ' + value_sck + ', ' + value_cs + ');'
    var code = 'max6675.begin();' + '\n';
    return code;
};
Blockly.Arduino['max6675_read_reg'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/CH32V_MAX6675.h"] = '#include "' + "myLib/CH32V_MAX6675.h" + '"'
    var code = "max6675.read_reg()";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['max6675_read_temp'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/CH32V_MAX6675.h"] = '#include "' + "myLib/CH32V_MAX6675.h" + '"'
    var code = "max6675.read_temp()";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
