Blockly.Arduino['max31865_test'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_max31865'] = '#include "lib/C16_max31865.h"';
    var code = 'max31865_init();//读取温度值\n';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['max31865_type'] = function(block) {
    var value_clk = Blockly.Arduino.valueToCode(block, 'clk', Blockly.Arduino.ORDER_ATOMIC);
    var value_sdo = Blockly.Arduino.valueToCode(block, 'sdo', Blockly.Arduino.ORDER_ATOMIC);
    var value_sdi = Blockly.Arduino.valueToCode(block, 'sdi', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'cs', Blockly.Arduino.ORDER_ATOMIC);
    var value_rdy = Blockly.Arduino.valueToCode(block, 'rdy', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_clk'] = '#define MAX31865_CLK ' + value_clk;
    Blockly.Arduino.definitions_['define_sdo'] = '#define MAX31865_SDO ' + value_sdo;
    Blockly.Arduino.definitions_['define_sdi'] = '#define MAX31865_SDI ' + value_sdi;
    Blockly.Arduino.definitions_['define_cs'] = '#define MAX31865_CS ' + value_cs;
    Blockly.Arduino.definitions_['define_rdy'] = '#define MAX31865_RDY ' + value_rdy;
    Blockly.Arduino.definitions_['include_max31865'] = '#include "lib/C16_max31865.h"';
    var code = 'max31865_init();//custom code\n';
    return code;
};
