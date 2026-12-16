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
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    Blockly.Arduino.definitions_['include_modbus_slave_class'] = 'MBSlave mbSlave_'+dropdown_uart+'('+value_slaveaddr+',&'+dropdown_uart+','+value_baud+','+dropdown_eparity+');';
    var code = 'mbSlave_'+dropdown_uart+'.Init();\n';
    return code;
};
Blockly.Arduino['mbslavepoll'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.Poll();\n';
    return code;
};
Blockly.Arduino['mbslavesetcoil'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.SetCoil('+value_addr+','+value_vol+');\n';
    return code;
};
Blockly.Arduino['mbslavesetinputreg'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.SetInputReg('+value_addr+','+value_vol+');\n';
    return code;
};
Blockly.Arduino['mbslavesetholdreg'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.SetHoldReg('+value_addr+','+value_vol+');\n';
    return code;
};
Blockly.Arduino['mbslavegetholdreg'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.GetHoldReg('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['s_discrete_input_ndiscretes'] = function(block) {
    var number_discnum = block.getFieldValue('discnum');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    Blockly.Arduino.definitions_['include_mylib_discnum'] = '#define S_DISCRETE_INPUT_NDISCRETES '+number_discnum;
    return '';
};
Blockly.Arduino['s_reg_input_nregs'] = function(block) {
    var number_inputnum = block.getFieldValue('inputnum');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    Blockly.Arduino.definitions_['include_mylib_reginnum'] = '#define S_REG_INPUT_NREGS '+number_inputnum;
    return '';
};
Blockly.Arduino['s_reg_holding_nregs'] = function(block) {
    var number_holdnum = block.getFieldValue('holdnum');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    Blockly.Arduino.definitions_['include_mylib_holdnum'] = '#define S_REG_HOLDING_NREGS '+number_holdnum;
    return '';
};
Blockly.Arduino['mbslavegetcoil'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.GetCoil('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbslavesetdisc'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.SetDisc('+value_addr+','+value_vol+');\n';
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
Blockly.Arduino['mbslavegetdisc'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.GetDisc('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbslavegetinputreg'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    var code = 'mbSlave_'+dropdown_uart+'.GetInputReg('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbslaveinit1'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_baud = Blockly.Arduino.valueToCode(block, 'baud', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_eparity = block.getFieldValue('eparity');
    var value_slaveaddr = Blockly.Arduino.valueToCode(block, 'slaveaddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_rs485_pin = Blockly.Arduino.valueToCode(block, 'rs485_pin', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_level = block.getFieldValue('level');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_modbus_mb'] = '#include "mylib/MB_Slave.h"';
    Blockly.Arduino.definitions_['include_modbus_slave_class'] = 'MBSlave mbSlave_'+dropdown_uart+'('+value_slaveaddr+',&'+dropdown_uart+','+value_baud+','+dropdown_eparity+','+value_rs485_pin+','+dropdown_level+');';
    var code = 'mbSlave_'+dropdown_uart+'.Init();\n';
    return code;
};
