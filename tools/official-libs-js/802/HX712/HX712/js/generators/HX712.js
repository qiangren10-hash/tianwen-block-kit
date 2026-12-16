Blockly.Arduino['hx712_init'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dt = Blockly.Arduino.valueToCode(block, 'DT', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var SCK_port = value_sck.slice(0, 2);
        var SCK_pin = 0x01 << value_sck.slice(3);
        if (SCK_pin < 0x10) {
          SCK_pin = "0x0" + SCK_pin.toString(16);
        } else {
          SCK_pin = "0x" + SCK_pin.toString(16);
        }
        var DT_port = value_dt.slice(0, 2);
        var DT_pin = 0x01 << value_dt.slice(3);
        if (DT_pin < 0x10) {
          DT_pin = "0x0" + DT_pin.toString(16);
        } else {
          DT_pin = "0x" + DT_pin.toString(16);
        }
        Blockly.Arduino.definitions_['define_HX712_SCK_PIN'] = '#define HX712_SCK_PIN ' + value_sck;
        Blockly.Arduino.definitions_['define_HX712_SCK_MODE'] = '#define HX712_SCK_MODE {' + SCK_port + 'M1&=~' + SCK_pin + ';' + SCK_port + 'M0&=~' + SCK_pin + ';}//' + value_sck + '双向IO口';
        Blockly.Arduino.definitions_['define_HX712_DT_PIN'] = '#define HX712_DT_PIN ' + value_dt;
        Blockly.Arduino.definitions_['define_HX712_DT_MODE'] = '#define HX712_DT_MODE {' + DT_port + 'M1&=~' + DT_pin + ';' + DT_port + 'M0&=~' + DT_pin + ';}//' + value_dt + '双向IO口';
        Blockly.Arduino.definitions_['include_HX712'] = '#include "mylib/hx712.h"';
    var code = 'hx712_init();//HX712初始化\n';
    return code;
};
Blockly.Arduino['hx712_read_count'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_HX712'] = '#include "mylib/hx712.h"';
    var code = 'hx712_read_count()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hx712_get_gross_weight'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_HX712'] = '#include "mylib/hx712.h"';
    var code = 'hx712_get_gross_weight();\n';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hx712_get_net_weight'] = function(block) {
    var value_ratio = Blockly.Arduino.valueToCode(block, 'ratio', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_HX712'] = '#include "mylib/hx712.h"';
    var code = 'hx712_get_net_weight(' + value_ratio + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
