Blockly.Arduino['espble_begin'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'ESPBLE ble_' + dropdown_port + '_&' + dropdown_port + ''] = 'ESPBLE ble_' + dropdown_port + '(&' + dropdown_port + ');'
    var code = 'ble_' + dropdown_port + '.begin();' + '\n';
    return code;
};
Blockly.Arduino['espble_check'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.check()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_reset'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.reset()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_restore'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.restore()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_getgmr'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.getGMR()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_setmode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.setMode(' + dropdown_mode + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_set_name'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_name = Blockly.Arduino.valueToCode(block, 'name', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.set_name(' + value_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_set_adv_data'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.set_adv_data(' + value_dat + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_adv_start'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.adv_start()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_adv_stop'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.adv_stop()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_gatts_start'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.GATTS_start()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_gatts_set_attr'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_srv = Blockly.Arduino.valueToCode(block, 'srv', Blockly.Arduino.ORDER_ATOMIC);
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.GATTS_set_ATTR(' + value_srv + ',' + value_char + ',' + value_str + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_gatts_set_attrdesc'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_srv = Blockly.Arduino.valueToCode(block, 'srv', Blockly.Arduino.ORDER_ATOMIC);
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_desc = Blockly.Arduino.valueToCode(block, 'desc', Blockly.Arduino.ORDER_ATOMIC);
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.GATTS_set_ATTRdesc(' + value_srv + ',' + value_char + ',' + value_desc + ',' + value_str + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_gatts_notify'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.GATTS_notify(' + value_str + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_gatts_indicate'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.GATTS_indicate(' + value_str + ')' + '\n';
    return code;
};
Blockly.Arduino['espble_hidinit'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.HIDInit()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_hidsendmus'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_wheel = Blockly.Arduino.valueToCode(block, 'wheel', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_buttons = block.getFieldValue('buttons');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.HIDSendMus(' + dropdown_buttons + ',' + value_x + ',' + value_y + ',' + value_wheel + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_hidsendkb'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_skey1 = Blockly.Arduino.valueToCode(block, 'skey1', Blockly.Arduino.ORDER_ATOMIC);
    var value_skey2 = Blockly.Arduino.valueToCode(block, 'skey2', Blockly.Arduino.ORDER_ATOMIC);
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_skey1 = Blockly.Arduino.valueToCode(block, 'skey1', Blockly.Arduino.ORDER_NONE);
    value_skey2 = Blockly.Arduino.valueToCode(block, 'skey2', Blockly.Arduino.ORDER_NONE);
    var value_skey = value_skey1 | value_skey2;
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.HIDSendKB(' + value_skey + ',' + value_key + ',0,0,0,0,0);\n';;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_getmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.getMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_checkmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.checkMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_getstate'] = function(block) {
    var dropdown_stus = block.getFieldValue('stus');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_stus;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_getserverid'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.getServerID()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_getcharid'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.getCharID()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_getclientaddr'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.getClientAddr()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_setsppmode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_tx_service_index = Blockly.Arduino.valueToCode(block, 'tx_service_index', Blockly.Arduino.ORDER_ATOMIC);
    var value_tx_char_index = Blockly.Arduino.valueToCode(block, 'tx_char_index', Blockly.Arduino.ORDER_ATOMIC);
    var value_rx_service_index = Blockly.Arduino.valueToCode(block, 'rx_service_index', Blockly.Arduino.ORDER_ATOMIC);
    var value_rx_char_index = Blockly.Arduino.valueToCode(block, 'rx_char_index', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.setSPPMode(' + value_tx_service_index + ',' + value_tx_char_index + ',' + value_rx_service_index + ',' + value_rx_char_index + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_exitsppmode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_BLE'] = '#include "' + 'myLib/ESP_BLE.h' + '"'
    var code = 'ble_' + dropdown_port + '.exitSPPMode()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_kb1_enum'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_port;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espble_kb2_enum'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_port;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
