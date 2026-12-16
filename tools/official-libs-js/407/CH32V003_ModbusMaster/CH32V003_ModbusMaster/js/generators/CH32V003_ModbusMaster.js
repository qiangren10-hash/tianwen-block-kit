Blockly.Arduino['mbmasterreqreadcoils'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_uslen = Blockly.Arduino.valueToCode(block, 'uslen', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqReadCoils(' + value_id + ',' + value_addr + ',' + value_uslen + ',' + text_buf + ',' + value_timeout + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterinit'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_baud = Blockly.Arduino.valueToCode(block, 'baud', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_eparity = block.getFieldValue('eparity');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'HardwareSerial'] = '#include ' + '"HardwareSerial.h"'
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'MBMaster mbMaster_&' + dropdown_uart + '_' + value_baud + '_' + dropdown_eparity + ''] = 'MBMaster mbMaster(&' + dropdown_uart + ',' + value_baud + ',' + dropdown_eparity + ');'
    var code = 'mbMaster.Init();' + '\n';
    return code;
};
Blockly.Arduino['mbmasterreqwritecoil'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_coildata = block.getFieldValue('coildata');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqWriteCoil(' + value_id + ',' + value_addr + ',' + dropdown_coildata + ',' + value_timeout + ')';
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
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqWriteCoil_S(' + value_id + ',' + value_addr + ',' + value_uslen + ',' + text_buf + ',' + value_timeout + ')';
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
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqReadDiscreteInputs(' + value_id + ',' + value_addr + ',' + value_uslen + ',' + text_buf + ',' + value_timeout + ')';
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
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqReadInputRegister(' + value_id + ',' + value_addr + ',' + value_uslen + ',' + text_buf + ',' + value_timeout + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mbmasterreqwriteholdingregister'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqWriteHoldingRegister(' + value_id + ',' + value_addr + ',' + value_dat + ',' + value_timeout + ')';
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
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqWriteHoldingRegister_S(' + value_id + ',' + value_addr + ',' + value_uslen + ',' + text_buf + ',' + value_timeout + ')';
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
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqReadHoldingRegister(' + value_id + ',' + value_addr + ',' + value_uslen + ',' + text_buf + ',' + value_timeout + ')';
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
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    var code = 'mbMaster.ReqReadWriteHoldingRegister_S(' + value_id + ',' + value_raddr + ',' + value_ruslen + ',' + value_waddr + ',' + value_wuslen + ',' + text_buf + ',' + value_timeout + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['mb_func_enabled'] = function(block) {
    var dropdown_func = block.getFieldValue('func');
    var dropdown_enable = block.getFieldValue('enable');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_mylib_func_enable'+dropdown_func] = '#define '+dropdown_func+' '+dropdown_enable;
    return '';
};
Blockly.Arduino['mbmasterinit1'] = function(block) {
    var dropdown_uart = block.getFieldValue('UART');
    var value_baud = Blockly.Arduino.valueToCode(block, 'baud', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_eparity = block.getFieldValue('eparity');
    var value_rs485_pin = Blockly.Arduino.valueToCode(block, 'rs485_pin', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_level = block.getFieldValue('level');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + ' MBMASTER_' + dropdown_uart + ' 1'] = '#define ' + ' MBMASTER_' + dropdown_uart + ' 1'
    Blockly.Arduino.definitions_['include_' + 'HardwareSerial'] = '#include ' + '"HardwareSerial.h"'
    Blockly.Arduino.definitions_['include_' + 'mylib_MB_Master'] = '#include ' + '"mylib/MB_Master.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'MBMaster mbMaster_&' + dropdown_uart + '_' + value_baud + '_' + dropdown_eparity + '_' + value_rs485_pin + '_' + dropdown_level + ''] = 'MBMaster mbMaster(&' + dropdown_uart + ',' + value_baud + ',' + dropdown_eparity + ',' + value_rs485_pin + ',' + dropdown_level + ');'
    var code = 'mbMaster.Init();' + '\n';
    return code;
};
