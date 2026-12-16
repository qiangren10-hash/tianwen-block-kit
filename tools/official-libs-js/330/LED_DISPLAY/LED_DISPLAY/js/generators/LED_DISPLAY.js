Blockly.Arduino['led_dis_dir'] = function(block) {
    var value_f_port = Blockly.Arduino.valueToCode(block, 'f_port', Blockly.Arduino.ORDER_ATOMIC);
    var value_p_port = Blockly.Arduino.valueToCode(block, 'p_port', Blockly.Arduino.ORDER_ATOMIC);
    var value_dis_data = Blockly.Arduino.valueToCode(block, 'dis_data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + "F_PORT " + value_f_port] = '#define ' + "F_PORT " + value_f_port
    Blockly.Arduino.definitions_['define_F_PORT_IO'] = '#define F_PORT_IO {' + value_f_port + 'M1=0x00;' + value_f_port + 'M0=0x00;} //value_f_port双向IO口'
    Blockly.Arduino.definitions_['define_' + "P_PORT " + value_p_port] = '#define ' + "P_PORT " + value_p_port
    Blockly.Arduino.definitions_['define_P_PORT_IO'] = '#define P_PORT_IO {' + value_p_port + 'M1=0x00;' + value_p_port + 'M0=0x00;} //value_p_port双向IO口'
    Blockly.Arduino.definitions_['include_' + "myLib/LED_DIS_DIR.h"] = '#include "' + "myLib/LED_DIS_DIR.h" + '"'
    Blockly.Arduino.definitions_['include_' + "lib/delay.h"] = '#include "' + "lib/delay.h" + '"'
    Blockly.Arduino.setups_["F_PORT_IO"] = "F_PORT_IO"
    Blockly.Arduino.setups_["P_PORT_IO"] = "P_PORT_IO"
    var code = "Dis_figure(" + value_dis_data + ");" + "LED_display();" + "\n";
    return code;
};
