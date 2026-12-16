Blockly.Arduino['mb_func_enabled'] = function(block) {
    var dropdown_func = block.getFieldValue('func');
    var dropdown_enable = block.getFieldValue('enable');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_func_enable'+dropdown_func] = '#define '+dropdown_func+' '+dropdown_enable;
    return '';
};
Blockly.Arduino['mbslaveuartx'] = function(block) {
    var dropdown_uartx = block.getFieldValue('uartx');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_slave_uartx'] = '#define modbus_uartx '+ dropdown_uartx;
    return '';
};
Blockly.Arduino['mbrcoilsnum'] = function(block) {
    var value_coilsnum = Blockly.Arduino.valueToCode(block, 'coilsnum', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_coilsnum'] = '#define S_COIL_NCOILS '+value_coilsnum;
    return '';
};
Blockly.Arduino['modbus_read_coils_callback'] = function(block) {
    var variable_addr = Blockly.Arduino.variableDB_.getName(block.getFieldValue('addr'), Blockly.Variables.NAME_TYPE);
    var statements_readcoil = Blockly.Arduino.statementToCode(block, 'readcoil');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_read_coils_callback'] = 'void modbus_read_coils_callback(USHORT addr){\n'+statements_readcoil+'\n}\n';
    return '';
};
Blockly.Arduino['embinit'] = function(block) {
    var value_slaveaddr = Blockly.Arduino.valueToCode(block, 'slaveaddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_ulbaudrate = Blockly.Arduino.valueToCode(block, 'ulbaudrate', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_eparity = block.getFieldValue('eparity');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_slave_enable'] = '#define MB_SLAVE_RTU_ENABLED 1';
    var code = 'eMBInit(MB_RTU,'+value_slaveaddr+',0,'+value_ulbaudrate+','+dropdown_eparity+');\n';
    return code;
};
Blockly.Arduino['embenable'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'eMBEnable();\n';
    return code;
};
Blockly.Arduino['embpoll'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'eMBPoll();\n';
    return code;
};
Blockly.Arduino['modbus_write_coils_callback'] = function(block) {
    var variable_addr = Blockly.Arduino.variableDB_.getName(block.getFieldValue('addr'), Blockly.Variables.NAME_TYPE);
    var statements_writecoils = Blockly.Arduino.statementToCode(block, 'writecoils');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_write_coils_callback'] = 'void modbus_write_coils_callback(USHORT addr){\n'+statements_writecoils+'\n}\n';
    return '';
};
Blockly.Arduino['modbus_read_disc_callback'] = function(block) {
    var variable_addr = Blockly.Arduino.variableDB_.getName(block.getFieldValue('addr'), Blockly.Variables.NAME_TYPE);
    var statements_readdisc = Blockly.Arduino.statementToCode(block, 'readdisc');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_read_disc_callback'] = 'void modbus_read_disc_callback(USHORT addr){\n'+statements_readdisc+'\n}\n';
    return '';
};
Blockly.Arduino['modbus_read_input_callback'] = function(block) {
    var variable_addr = Blockly.Arduino.variableDB_.getName(block.getFieldValue('addr'), Blockly.Variables.NAME_TYPE);
    var statements_readinput = Blockly.Arduino.statementToCode(block, 'readinput');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_read_input_callback'] = 'void modbus_read_input_callback(USHORT addr){\n'+statements_readinput+'\n}\n';
    return '';
};
Blockly.Arduino['modbus_write_hold_callback'] = function(block) {
    var variable_addr = Blockly.Arduino.variableDB_.getName(block.getFieldValue('addr'), Blockly.Variables.NAME_TYPE);
    var statements_writehold = Blockly.Arduino.statementToCode(block, 'writehold');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_write_hold_callback'] = 'void modbus_write_hold_callback(USHORT addr){\n'+statements_writehold+'\n}\n';
    return '';
};
Blockly.Arduino['modbus_read_hold_callback'] = function(block) {
    var variable_addr = Blockly.Arduino.variableDB_.getName(block.getFieldValue('addr'), Blockly.Variables.NAME_TYPE);
    var statements_readhold = Blockly.Arduino.statementToCode(block, 'readhold');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_modbus_raed_hold_callback'] = 'void modbus_read_hold_callback(USHORT addr){\n'+statements_readhold+'\n}\n';
    return '';
};
Blockly.Arduino['modbus_set_coil'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_coilvalue = Blockly.Arduino.valueToCode(block, 'coilvalue', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'modbus_set_coil('+value_addr+','+value_coilvalue+');\n';
    return code;
};
Blockly.Arduino['modbus_set_input_reg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_regvalue = Blockly.Arduino.valueToCode(block, 'regvalue', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'usSRegInBuf['+value_addr+']='+value_regvalue+';\n';
    return code;
};
Blockly.Arduino['modbus_set_hold_reg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_regvalue = Blockly.Arduino.valueToCode(block, 'regvalue', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'usSRegHoldBuf['+value_addr+']='+value_regvalue+';\n';
    return code;
};
Blockly.Arduino['modbus_get_hold_reg'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'usSRegHoldBuf['+value_addr+'];';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbdiscnum'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_discnum'] = '#define S_DISCRETE_INPUT_NDISCRETES '+value_num;
    return '';
};
Blockly.Arduino['mbreginnum'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_reginnum'] = '#define S_REG_INPUT_NREGS '+value_num;
    return '';
};
Blockly.Arduino['mbregholdnum'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
Blockly.Arduino.definitions_['include_mylib_holdnum'] = '#define S_REG_HOLDING_NREGS '+value_num;
    return '';
};
Blockly.Arduino['modbus_get_coil'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'modbus_get_coil('+value_addr+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['modbus_set_disc'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_discvalue = Blockly.Arduino.valueToCode(block, 'discvalue', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb'] = '#include "mylib/modbus/mb.h"';
    var code = 'modbus_set_disc('+value_addr+','+value_discvalue+');\n';
    return code;
};
