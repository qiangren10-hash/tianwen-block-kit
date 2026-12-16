Blockly.Arduino['s_uart_t'] = function(block) {
    var value_t_int8 = Blockly.Arduino.valueToCode(block, 't_int8', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/S_UART.h"] = '#include "' + "myLib/S_UART.h" + '"'
    Blockly.Arduino.setups_["UartInit();"] = "UartInit();"
    var code = "uart_T_int8(" + value_t_int8 + ");" + "\n";
    return code;
};
Blockly.Arduino['s_uart_r'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/S_UART.h"] = '#include "' + "myLib/S_UART.h" + '"'
    Blockly.Arduino.setups_["UartInit();"] = "UartInit();"
    var code = "uart_R_int8();";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
