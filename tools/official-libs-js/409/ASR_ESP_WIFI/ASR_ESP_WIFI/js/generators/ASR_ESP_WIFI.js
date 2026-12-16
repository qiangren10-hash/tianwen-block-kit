Blockly.Arduino['espwifi_begin'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'ESPWIFI wifi_' + dropdown_port + '_&' + dropdown_port + ''] = 'ESPWIFI wifi_' + dropdown_port + '(&' + dropdown_port + ');'
    var code = 'wifi_' + dropdown_port + '.begin();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_connectap'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_ssid = Blockly.Arduino.valueToCode(block, 'ssid', Blockly.Arduino.ORDER_ATOMIC);
    var value_passwd = Blockly.Arduino.valueToCode(block, 'passwd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.connectAP(' + value_ssid + ',' + value_passwd + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_connectserver'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_enume = block.getFieldValue('enumE');
    var value_ip = Blockly.Arduino.valueToCode(block, 'ip', Blockly.Arduino.ORDER_ATOMIC);
    var value_comnum = Blockly.Arduino.valueToCode(block, 'ComNum', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.connectServer(' + dropdown_enume + ',' + value_ip + ',' + value_comnum + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_setpuredatamode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.setPureDataMode();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_enableap'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_ssid = Blockly.Arduino.valueToCode(block, 'ssid', Blockly.Arduino.ORDER_ATOMIC);
    var value_pwd = Blockly.Arduino.valueToCode(block, 'pwd', Blockly.Arduino.ORDER_ATOMIC);
    var value_chl = Blockly.Arduino.valueToCode(block, 'chl', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_ecn = block.getFieldValue('ecn');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.enableAP(' + value_ssid + ',' + value_pwd + ',' + value_chl + ',' + dropdown_ecn + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_enable_multipleid'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_enumenunvarnishtx = block.getFieldValue('enumEnUnvarnishTx');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.set' + dropdown_enumenunvarnishtx + 'Connect();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_opentcpserver'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.openTCPServer(' + value_port + ',' + value_timeout + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_exitpuredatamode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.exitPureDataMode();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_sendmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_pstr = Blockly.Arduino.valueToCode(block, 'pStr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.sendMessage(' + value_pstr + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_sendmessage_index'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_pstr = Blockly.Arduino.valueToCode(block, 'pStr', Blockly.Arduino.ORDER_ATOMIC);
    var value_ucid = Blockly.Arduino.valueToCode(block, 'ucid', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.sendMessage(' + value_ucid + ',' + value_pstr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_reset'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.reset()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_restore'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.restore()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_getgmr'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getGMR()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_getip'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getIP()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_getcwlap'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getCWLAP()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_http_get'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_url = Blockly.Arduino.valueToCode(block, 'url', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.http_get(' + value_url + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_http_post'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_url = Blockly.Arduino.valueToCode(block, 'url', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.http_post(' + value_url + ',' + value_dat + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_mqttclient'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_user = Blockly.Arduino.valueToCode(block, 'user', Blockly.Arduino.ORDER_ATOMIC);
    var value_pswd = Blockly.Arduino.valueToCode(block, 'pswd', Blockly.Arduino.ORDER_ATOMIC);
    var value_keepalive = Blockly.Arduino.valueToCode(block, 'keepalive', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTClient(' + value_id + ',' + value_user + ',' + value_pswd + ',' + value_keepalive + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_mqttconnect'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_server = Blockly.Arduino.valueToCode(block, 'server', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTConnect(' + value_server + ',' + value_port + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_mqttpublish'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    var value_topic = Blockly.Arduino.valueToCode(block, 'topic', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTPublish(' + value_topic + ',' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_mqttsubscribe'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTSubscribe(' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_mqttunsubscribe'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTUnSubscribe(' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_mqttclean'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTClean();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_check'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.check()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_setmode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.setMode(' + dropdown_mode + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_checkmode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.checkMode()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_checkmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.checkMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_getmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_gettopicname'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getTopicName()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_getstate'] = function(block) {
    var dropdown_stus = block.getFieldValue('stus');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_stus;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_esp8266_getworkingid'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getWorkingID(' + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
