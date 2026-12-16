Blockly.Arduino['mb_func_enabled'] = function(block) {
    var dropdown_func = block.getFieldValue('func');
    var dropdown_enable = block.getFieldValue('enable');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_func_enable'+dropdown_func] = '#define '+dropdown_func+' '+dropdown_enable;
    return '';
};
Blockly.Arduino['s_coil_ncoils'] = function(block) {
    var number_coilnum = block.getFieldValue('coilnum');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_coilsnum'] = '#define S_COIL_NCOILS '+number_coilnum;
    return '';
};
Blockly.Arduino['mbslaveinit'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_baud = Blockly.Arduino.valueToCode(block, 'baud', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_eparity = block.getFieldValue('eparity');
    var value_slaveaddr = Blockly.Arduino.valueToCode(block, 'slaveaddr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
Blockly.Arduino.definitions_['include_modbus_id'] = '#define ModBus_Id '+value_slaveaddr;
Blockly.Arduino.definitions_['include_modbus_slave_uart'] = '#define ModBus_Slave_UART '+dropdown_uart.slice(0,6);
    var code = 'MBSlaveInit('+dropdown_uart+', '+value_baud+', TIM_'+dropdown_uart.slice(5,6)+', '+dropdown_eparity+');\n';
    return code;
};
Blockly.Arduino['mbslavepoll'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlavePoll();\n';
    return code;
};
Blockly.Arduino['mbslavesetcoil'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveSetCoil('+value_addr+','+value_vol+');\n';
    return code;
};
Blockly.Arduino['mbslavesetinputreg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveSetInputReg('+value_addr+','+value_vol+');\n';
    return code;
};
Blockly.Arduino['mbslavesetholdreg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveSetHoldReg('+value_addr+','+value_vol+');\n';
    return code;
};
Blockly.Arduino['mbslavegetholdreg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveGetHoldReg('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['s_discrete_input_ndiscretes'] = function(block) {
    var number_discnum = block.getFieldValue('discnum');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
Blockly.Arduino.definitions_['include_mylib_discnum'] = '#define S_DISCRETE_INPUT_NDISCRETES '+number_discnum;
    return '';
};
Blockly.Arduino['s_reg_input_nregs'] = function(block) {
    var number_inputnum = block.getFieldValue('inputnum');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
Blockly.Arduino.definitions_['include_mylib_reginnum'] = '#define S_REG_INPUT_NREGS '+number_inputnum;
    return '';
};
Blockly.Arduino['s_reg_holding_nregs'] = function(block) {
    var number_holdnum = block.getFieldValue('holdnum');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
Blockly.Arduino.definitions_['include_mylib_holdnum'] = '#define S_REG_HOLDING_NREGS '+number_holdnum;
    return '';
};
Blockly.Arduino['mbslavegetcoil'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveGetCoil('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbslavesetdisc'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveSetDisc('+value_addr+','+value_vol+');\n';
    return code;
};
Blockly.Arduino['s_coil_start'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_coils_start'] = '#define S_COIL_START '+value_addr;
    return '';
};
Blockly.Arduino['s_discrete_input_start'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_disc_start'] = '#define S_DISCRETE_INPUT_START '+value_addr;
    return '';
};
Blockly.Arduino['s_reg_input_start'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_inputreg_start'] = '#define S_REG_INPUT_START '+value_addr;
    return '';
};
Blockly.Arduino['s_reg_holding_start'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_holdreg_start'] = '#define S_REG_HOLDING_START '+value_addr;
    return '';
};
Blockly.Arduino['rs_control'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'pin', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_level = block.getFieldValue('level');
    // TODO: Assemble Arduino into code variable.
    var RS485_CONTROL_port = value_pin.slice(0, 2);
var RS485_CONTROL_pin = 0x01 << value_pin.slice(3);
if (RS485_CONTROL_pin < 0x10) {
	RS485_CONTROL_pin = "0x0" + RS485_CONTROL_pin.toString(16);
} else {
	RS485_CONTROL_pin = "0x" + RS485_CONTROL_pin.toString(16);
}
Blockly.Arduino.definitions_['define_RS485_CONTROL_PIN'] = '#define MB_S_RS485_CONTROL_PIN ' + value_pin;
Blockly.Arduino.definitions_['define_RS485_CONTROL_MODE'] = '#define MB_S_RS485_CONTROL_PIN_MODE {' + RS485_CONTROL_port + 'M1&=~' + RS485_CONTROL_pin + ';' + RS485_CONTROL_port + 'M0&=~' + RS485_CONTROL_pin + ';} //双向IO口';
Blockly.Arduino.definitions_['define_RS485_SEND_MODE'] = '#define MB_S_RS485_CONTROL_SEND_MODE ' + dropdown_level;
Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    return '';
};
Blockly.Arduino['mbslavegetdisc'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveGetDisc('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbslavegetinputreg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = 'MBSlaveGetInputReg('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbslavetimercallback'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/MB_Slavel.h"';
    var code = "MBSlaveTimerCallback();\n";
    return code;
};
