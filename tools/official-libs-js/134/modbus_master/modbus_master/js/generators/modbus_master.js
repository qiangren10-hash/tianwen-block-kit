Blockly.Arduino['mbmasterreqreadcoils'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_uslen = Blockly.Arduino.valueToCode(block, 'uslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqReadCoils('+value_id+','+value_addr+','+value_uslen+','+text_buf+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterinit'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_baud = Blockly.Arduino.valueToCode(block, 'baud', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_eparity = block.getFieldValue('eparity');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
Blockly.Arduino.definitions_['include_ModBus_Master_UART'] = '#define ModBus_Master_UART '+dropdown_uart.slice(0,6);
    var code = 'MBMasterInit('+dropdown_uart+', '+value_baud+', '+'TIM_'+dropdown_uart.slice(5,6)+', '+dropdown_eparity+');\n';
    return code;
};
Blockly.Arduino['mbmasterreqwritecoil'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_coildata = block.getFieldValue('coildata');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqWriteCoil('+value_id+','+value_addr+','+dropdown_coildata+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqwritecoil_s'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_uslen = Blockly.Arduino.valueToCode(block, 'uslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqWriteCoil_S('+value_id+','+value_addr+','+value_uslen+','+text_buf+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqreaddiscreteinputs'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_uslen = Blockly.Arduino.valueToCode(block, 'uslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqReadDiscreteInputs('+value_id+','+value_addr+','+value_uslen+','+text_buf+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqreadinputregister'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_uslen = Blockly.Arduino.valueToCode(block, 'uslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqReadInputRegister('+value_id+','+value_addr+','+value_uslen+','+text_buf+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqwriteholdingregister'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqWriteHoldingRegister('+value_id+','+value_addr+','+value_dat+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqwriteholdingregister_s'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_uslen = Blockly.Arduino.valueToCode(block, 'uslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqWriteHoldingRegister_S('+value_id+','+value_addr+','+value_uslen+','+text_buf+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqreadholdingregister'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_uslen = Blockly.Arduino.valueToCode(block, 'uslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqReadHoldingRegister('+value_id+','+value_addr+','+value_uslen+','+text_buf+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqreadwriteholdingregister_s'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_raddr = Blockly.Arduino.valueToCode(block, 'raddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_ruslen = Blockly.Arduino.valueToCode(block, 'ruslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_waddr = Blockly.Arduino.valueToCode(block, 'waddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_wuslen = Blockly.Arduino.valueToCode(block, 'wuslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterReqReadWriteHoldingRegister_S('+value_id+','+value_raddr+','+value_ruslen+','+value_waddr+','+value_wuslen+','+text_buf+','+value_timeout+')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmastertimercallback'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_modbus_mb_m'] = '#include "mylib/MB_Master.h"';
    var code = 'MBMasterTimerCallback();\n';
    return code;
};
Blockly.Arduino['mb_func_enabled'] = function(block) {
    var dropdown_func = block.getFieldValue('func');
    var dropdown_enable = block.getFieldValue('enable');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_func_enable'+dropdown_func] = '#define '+dropdown_func+' '+dropdown_enable;
    return '';
};
