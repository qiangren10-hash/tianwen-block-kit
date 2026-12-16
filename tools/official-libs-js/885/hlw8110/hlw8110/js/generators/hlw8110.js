Blockly.Arduino['hlw8110'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_HLW8110_H'] = '#include "' + 'myLib/HLW8110_H' + '"'
    Blockly.Arduino.setups_['电压' + value_pin + '{     return HLW8110_ReadReg_0x20); }'] = '电压' + value_pin + '{     return HLW8110_ReadReg(0x20); }'
    var code = 'myLib' + value_pin + '{     return HLW8110_ReadReg(0x20); }';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hlw8110'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    
    Blockly.Arduino.definitions_['include_' + 'myLib_HLW8110_H'] = '#include "' + 'myLib/HLW8110_H' + '"'
    
    
    Blockly.Arduino.setups_['myLib' + value_pin + '{     return HLW8110_ReadReg_0x20); }'] = 'myLib' + value_pin + '{     return HLW8110_ReadReg(0x20); }'
    var code = 'myLib' + value_pin + '{     return HLW8110_ReadReg(0x20); }' + '\n';
    return code;
};
