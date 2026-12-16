Blockly.Arduino['espwifi_ex_freertos_vtaskcreate'] = function(block) {
    var text_pxtaskcode = block.getFieldValue('pxTaskCode');
    var text_pcname = block.getFieldValue('pcName');
    var text_pchandle = block.getFieldValue('pcHandle');
    var value_usstackdepth = Blockly.Arduino.valueToCode(block, 'usStackDepth', Blockly.Arduino.ORDER_ATOMIC);
    var value_uxpriotiry = Blockly.Arduino.valueToCode(block, 'uxPriotiry', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'static TaskHandle_t ' + text_pchandle + ' = NULL; __任务句柄'] = 'static TaskHandle_t ' + text_pchandle + ' = NULL; //任务句柄'
    var code = 'xTaskCreate(' + text_pxtaskcode + ',"' + text_pcname + '",' + value_usstackdepth + ',NULL,' + value_uxpriotiry + ',&' + text_pchandle + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_begin'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'ESPWIFI wifi_' + dropdown_port + '_&' + dropdown_port + ''] = 'ESPWIFI wifi_' + dropdown_port + '(&' + dropdown_port + ');'
    var code = 'wifi_' + dropdown_port + '.begin();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_connectap'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_ssid = Blockly.Arduino.valueToCode(block, 'ssid', Blockly.Arduino.ORDER_ATOMIC);
    var value_passwd = Blockly.Arduino.valueToCode(block, 'passwd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.connectAP(' + value_ssid + ',' + value_passwd + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_connectserver'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_enume = block.getFieldValue('enumE');
    var value_ip = Blockly.Arduino.valueToCode(block, 'ip', Blockly.Arduino.ORDER_ATOMIC);
    var value_comnum = Blockly.Arduino.valueToCode(block, 'ComNum', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.connectServer(' + dropdown_enume + ',' + value_ip + ',' + value_comnum + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_setpuredatamode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.setPureDataMode();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_enableap'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_ssid = Blockly.Arduino.valueToCode(block, 'ssid', Blockly.Arduino.ORDER_ATOMIC);
    var value_pwd = Blockly.Arduino.valueToCode(block, 'pwd', Blockly.Arduino.ORDER_ATOMIC);
    var value_chl = Blockly.Arduino.valueToCode(block, 'chl', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_ecn = block.getFieldValue('ecn');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.enableAP(' + value_ssid + ',' + value_pwd + ',' + value_chl + ',' + dropdown_ecn + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_enable_multipleid'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_enumenunvarnishtx = block.getFieldValue('enumEnUnvarnishTx');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.set' + dropdown_enumenunvarnishtx + 'Connect();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_opentcpserver'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_timeout = Blockly.Arduino.valueToCode(block, 'timeout', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.openTCPServer(' + value_port + ',' + value_timeout + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_exitpuredatamode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.exitPureDataMode();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_sendmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_pstr = Blockly.Arduino.valueToCode(block, 'pStr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.sendMessage(' + value_pstr + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_sendmessage_index'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_pstr = Blockly.Arduino.valueToCode(block, 'pStr', Blockly.Arduino.ORDER_ATOMIC);
    var value_ucid = Blockly.Arduino.valueToCode(block, 'ucid', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.sendMessage(' + value_ucid + ',' + value_pstr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_opensmartconfig'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.openSmartConfig()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_restore'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.restore()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_getgmr'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getGMR()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_getip'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getIP()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_getcwlap'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getCWLAP()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_http_get'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_url = Blockly.Arduino.valueToCode(block, 'url', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.http_get(' + value_url + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_http_post'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_url = Blockly.Arduino.valueToCode(block, 'url', Blockly.Arduino.ORDER_ATOMIC);
    var value_dat = Blockly.Arduino.valueToCode(block, 'dat', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.http_post(' + value_url + ',' + value_dat + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_mqttclient'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_user = Blockly.Arduino.valueToCode(block, 'user', Blockly.Arduino.ORDER_ATOMIC);
    var value_pswd = Blockly.Arduino.valueToCode(block, 'pswd', Blockly.Arduino.ORDER_ATOMIC);
    var value_keepalive = Blockly.Arduino.valueToCode(block, 'keepalive', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTClient(' + value_id + ',' + value_user + ',' + value_pswd + ',' + value_keepalive + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_mqttconnect'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_server = Blockly.Arduino.valueToCode(block, 'server', Blockly.Arduino.ORDER_ATOMIC);
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTConnect(' + value_server + ',' + value_port + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_mqttpublish'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    var value_topic = Blockly.Arduino.valueToCode(block, 'topic', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTPublish(' + value_topic + ',' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_mqttsubscribe'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTSubscribe(' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_mqttunsubscribe'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTUnSubscribe(' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_mqttclean'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.MQTTClean();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_check'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.check()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_setmode'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.setMode(' + dropdown_mode + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_checkmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.checkMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_getmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_gettopicname'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getTopicName()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_getstate'] = function(block) {
    var dropdown_stus = block.getFieldValue('stus');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_stus;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_esp8266_ex_getworkingid'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.getWorkingID(' + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_getstate'] = function(block) {
    var dropdown_stus = block.getFieldValue('stus');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_stus;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_checkconfigmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.checkConfigMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_openwebconfig'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.openWebConfig()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['espwifi_ex_closesmartconfig'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.closeSmartConfig();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_closewebconfig'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI_EX'] = '#include "' + 'myLib/ESP_WIFI_EX.h' + '"'
    var code = 'wifi_' + dropdown_port + '.closeWebConfig();' + '\n';
    return code;
};
Blockly.Arduino['espwifi_ex_null'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'NULL';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
