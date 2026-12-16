Blockly.Arduino['stc8_get_weight'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "Get_Weight()";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hx710_read'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "HX710_Read()";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc8_init_hx710'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_dt = Blockly.Arduino.valueToCode(block, 'DT', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "HX710B_SCK  " + value_sck] = '#define ' + "HX710B_SCK  " + value_sck
    var value_sck_port = value_sck.slice(0, 2);
    var value_sck_pin = 0x01 << value_sck.slice(3);
    if (value_sck_pin < 0x10) {
        value_sck_pin = "0x0" + value_sck_pin.toString(16);
    } else {
        value_sck_pin = "0x" + value_sck_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_ HX710B_SCK_OUT'] = '#define  HX710B_SCK_OUT {' + value_sck_port + 'M1&=~' + value_sck_pin + ';' + value_sck_port + 'M0|=' + value_sck_pin + ';} //value_sck推挽输出'
    Blockly.Arduino.definitions_['define_' + "HX710B_DT  " + value_dt] = '#define ' + "HX710B_DT  " + value_dt
    var value_dt_port = value_dt.slice(0, 2);
    var value_dt_pin = 0x01 << value_dt.slice(3);
    if (value_dt_pin < 0x10) {
        value_dt_pin = "0x0" + value_dt_pin.toString(16);
    } else {
        value_dt_pin = "0x" + value_dt_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_HX710B_DT_IN'] = '#define HX710B_DT_IN {' + value_dt_port + 'M1|=' + value_dt_pin + ';' + value_dt_port + 'M0&=~' + value_dt_pin + ';} //value_dt高阻输入'
    Blockly.Arduino.definitions_['include_' + "myLib/STC8H_HX710B.h"] = '#include "' + "myLib/STC8H_HX710B.h" + '"'
    Blockly.Arduino.setups_["Init_Hx710();"] = "Init_Hx710();"
    return '';
};
