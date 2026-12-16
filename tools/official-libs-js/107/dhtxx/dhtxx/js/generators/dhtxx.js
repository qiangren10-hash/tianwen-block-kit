Blockly.Arduino['dhtxx_init'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
        var port = value_ioinput.slice(0, 2);
    var pin = 0x01 << value_ioinput.slice(3);
    if (pin < 0x10) {
        pin = "0x0" + pin.toString(16);
    } else {
        pin = "0x" + pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_DHTXX_DQ'] = '#define DHTXX_DQ ' + value_ioinput;
    Blockly.Arduino.definitions_['define_DHTXX_DQ_MODE'] = '#define DHTXX_DQ_MODE {' + port + 'M1&=~' + pin + ';' + port + 'M0&=~' + pin + ';}//' + value_ioinput + '双向IO口';
    Blockly.Arduino.definitions_['define_DHTXX_STYPE'] = '#define DHTXX_STYPE ' + dropdown_type + '       //通过宏定义修改DHTxx的器件类型';
    Blockly.Arduino.definitions_['include_dhtxx'] = '#include "mylib/dhtxx.h"';
    var code = 'dhtxx_init();//DHTXX初始化\n';
    return code;
};
Blockly.Arduino['dhtxx_read'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_dhtxx'] = '#include "mylib/dhtxx.h"';
    var code = 'dhtxx_read_' + dropdown_state + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
