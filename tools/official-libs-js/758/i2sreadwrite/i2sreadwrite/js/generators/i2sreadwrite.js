Blockly.Arduino['fileclose'] = function(block) {
    var variable_name = Blockly.Arduino.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = variable_name + '.close();' + '\n';
    return code;
};
Blockly.Arduino['fier'] = function(block) {
    var variable_name = Blockly.Arduino.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = variable_name + '.read()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['file'] = function(block) {
    var variable_name = Blockly.Arduino.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_name + '.print(' + value_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['fileread'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'SPIFFS'] = '#include ' + '<SPIFFS.h>'
    Blockly.Arduino.setups_['while_!SPIFFS_begin_true)){}'] = 'while(!SPIFFS.begin(true)){}'
    var code = 'SPIFFS.open(' + value_name + dropdown_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['filename'] = function(block) {
    var variable_name = Blockly.Arduino.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'File ' + variable_name + '=' + value_name + ';' + '\n';
    return code;
};
Blockly.Arduino['i2sz'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TW_I2S.' + 'i2s_end();' + '\n';
    return code;
};
Blockly.Arduino['i2sp'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var number_m = block.getFieldValue('m');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW_I2S' + '.i2s_write(' + text_name + ',' + number_m + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['i2sh'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var number_n = block.getFieldValue('n');
    // TODO: Assemble Arduino into code variable.
    var code = 'TW_I2S.' + 'i2s_read(' + text_name + ',' + number_n + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['i2sl'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TW_I2S.i2s_stop_playing();' + '\n';
    return code;
};
Blockly.Arduino['i2sb'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TW_I2S.i2s_start_playing()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['i2sg'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TW_I2S.i2s_stop_recording()' + '\n';
    return code;
};
Blockly.Arduino['i2sd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'TW_I2S.i2s_start_recording()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['i2s'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_i2s_TW_I2S'] = '#include ' + '"myLib/i2s/TW_I2S.h"'
    var code = 'TW_I2S.i2s_init();' + '\n';
    return code;
};
Blockly.Arduino['v'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + '\n';
    return code;
};
Blockly.Arduino['show_warring'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.showWarning(' + value_name + ');' + '\n';
    return code;
};
Blockly.Arduino['draw_now'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.drawStatusBar(' + value_name + ');' + '\n';
    return code;
};
Blockly.Arduino['write_serial'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.sendSerial(' + value_name + ');' + '\n';
    return code;
};
Blockly.Arduino['writeqhcode'] = function(block) {
    var text_txt = block.getFieldValue('txt');
    var number_x = block.getFieldValue('x');
    var number_y = block.getFieldValue('y');
    var number_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.displayQRCode(' + number_x + ',' + number_y + ',' + number_size + ',' + text_txt + ');' + '\n';
    return code;
};
Blockly.Arduino['updatepross'] = function(block) {
    var number_id = block.getFieldValue('id');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.updateProgressBar(' + number_id + ',' + value_name + ');' + '\n';
    return code;
};
Blockly.Arduino['newpross'] = function(block) {
    var number_id = block.getFieldValue('id');
    var number_x = block.getFieldValue('x');
    var number_y = block.getFieldValue('y');
    var number_w = block.getFieldValue('w');
    var number_h = block.getFieldValue('h');
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.createProgressBar(' + number_id + ',' + number_x + ',' + number_y + ',' + number_w + ',' + number_h + ');' + '\n';
    return code;
};
Blockly.Arduino['read_slide'] = function(block) {
    var number_id = block.getFieldValue('id');
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.getSliderValue(' + number_id + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['newslide'] = function(block) {
    var number_id = block.getFieldValue('id');
    var number_x = block.getFieldValue('x');
    var number_y = block.getFieldValue('y');
    var number_w = block.getFieldValue('w');
    var number_h = block.getFieldValue('h');
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.createSlider(' + number_id + ',' + number_x + ',' + number_y + ',' + number_w + ',' + number_h + ');' + '\n';
    return code;
};
Blockly.Arduino['readbutton'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.isButtonPressed(' + number_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['newbutton'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var number_x = block.getFieldValue('x');
    var number_y = block.getFieldValue('y');
    var number_h = block.getFieldValue('h');
    var number_l = block.getFieldValue('l');
    // TODO: Assemble Arduino into code variable.
    var code = 'screen.createButton(' + number_name + ',' + number_x + ',' + number_y + ',' + number_l + ',' + number_h + ');' + '\n';
    return code;
};
Blockly.Arduino['begin'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'QiHuTouchScreen'] = '#include ' + '<QiHuTouchScreen.h>'
    Blockly.Arduino.definitions_['var_declare_' + 'TW_QTouchScreen screen;'] = 'TW_QTouchScreen screen;'
    Blockly.Arduino.setups_['screen_begin'] = 'screen.begin();'
    return '';
};
Blockly.Arduino['ccccc'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'from libs import lib'] = '#include "' + 'from libs import lib' + '"'
    return '';
};
Blockly.Arduino['twen'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var text_s = block.getFieldValue('s');
    var text_i = block.getFieldValue('i');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_cJSON'] = '#include ' + '"myLib/cJSON.h"'
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include ' + '"myLib/ESP_WIFI.h"'
    Blockly.Arduino.definitions_['def_' + 'char* extract_chinese_response_const char *json_ char *output_ int output_size) { \n    __ 清空输出缓冲区 \n    output[0] = \'\\0\'; \n     \n    __ 1_ 直接定位 src 字段 \n    const char *src_ptr = strstr_json_ "\\"src\\":\\""); \n    if _!src_ptr) { \n        __ 尝试定位嵌套结构中的 src \n        src_ptr = strstr_json_ "\\"aireplyList\\":{\\"src\\":\\""); \n        if _src_ptr) src_ptr += 18;  __ 跳过 "\\"aireplyList\\":{\\"src\\":\\"" \n    } else { \n        src_ptr += 7;  __ 跳过 "\\"src\\":\\"" \n    } \n     \n    if _!src_ptr) return output; \n     \n    __ 2_ 查找结束引号 \n    const char *src_end = src_ptr; \n    while _*src_end && *src_end != \'\\"\') { \n        __ 处理转义引号 \n        if _*src_end == \'\\\\\' && *_src_end+1) == \'\\"\') { \n            src_end += 2;  __ 跳过转义序列 \n        } else { \n            src_end++; \n        } \n    } \n     \n    if _!*src_end) return output;  __ 未找到结束引号 \n     \n    __ 3_ 计算中文内容长度 \n    int chinese_len = src_end - src_ptr; \n    if _chinese_len <= 0) return output; \n     \n    __ 4_ 确保不超过输出缓冲区大小 \n    if _chinese_len >= output_size)  \n        chinese_len = output_size - 1; \n     \n    __ 5_ 复制中文字符串 \n    const char *src = src_ptr; \n    char *dest = output; \n    int copied = 0; \n     \n    while _src < src_end && copied < chinese_len) { \n        __ 跳过转义字符 \n        if _*src == \'\\\\\' && _*_src+1) == \'\\"\' || *_src+1) == \'\\\\\')) { \n            src++; \n        } \n        *dest++ = *src++; \n        copied++; \n    } \n     \n    *dest = \'\\0\';  __ 确保终止符 \n     \n    return output; \n}'] = 'char* extract_chinese_response(const char *json, char *output, int output_size) { \n    // 清空输出缓冲区 \n    output[0] = \'\\0\'; \n     \n    // 1. 直接定位 src 字段 \n    const char *src_ptr = strstr(json, "\\"src\\":\\""); \n    if (!src_ptr) { \n        // 尝试定位嵌套结构中的 src \n        src_ptr = strstr(json, "\\"aireplyList\\":{\\"src\\":\\""); \n        if (src_ptr) src_ptr += 18;  // 跳过 "\\"aireplyList\\":{\\"src\\":\\"" \n    } else { \n        src_ptr += 7;  // 跳过 "\\"src\\":\\"" \n    } \n     \n    if (!src_ptr) return output; \n     \n    // 2. 查找结束引号 \n    const char *src_end = src_ptr; \n    while (*src_end && *src_end != \'\\"\') { \n        // 处理转义引号 \n        if (*src_end == \'\\\\\' && *(src_end+1) == \'\\"\') { \n            src_end += 2;  // 跳过转义序列 \n        } else { \n            src_end++; \n        } \n    } \n     \n    if (!*src_end) return output;  // 未找到结束引号 \n     \n    // 3. 计算中文内容长度 \n    int chinese_len = src_end - src_ptr; \n    if (chinese_len <= 0) return output; \n     \n    // 4. 确保不超过输出缓冲区大小 \n    if (chinese_len >= output_size)  \n        chinese_len = output_size - 1; \n     \n    // 5. 复制中文字符串 \n    const char *src = src_ptr; \n    char *dest = output; \n    int copied = 0; \n     \n    while (src < src_end && copied < chinese_len) { \n        // 跳过转义字符 \n        if (*src == \'\\\\\' && (*(src+1) == \'\\"\' || *(src+1) == \'\\\\\')) { \n            src++; \n        } \n        *dest++ = *src++; \n        copied++; \n    } \n     \n    *dest = \'\\0\';  // 确保终止符 \n     \n    return output; \n}'
    Blockly.Arduino.definitions_['def_' + 'String get_String text){\n  String json=cJSON_GetObjectItem_json_String_wifi_' + dropdown_name + '_post_"http:__www_haohaodada_com_project_voiceAI_ApiZK_php"_' + '"{\\"action\\": \\"getAIAnswerForZK\\"_ \\"question\\":"' + '+text+' + '"}")))->valuestring;\n  char aianswer[512];\n  extract_chinese_response_json_aianswer_sizeof_aianswer));\n  return aianswer;\n}'] = 'String get(String text){\n  String json=cJSON_GetObjectItem(json,String(wifi_' + dropdown_name + '.post("http://www.haohaodada.com/project/voiceAI/ApiZK.php",' + '"{\\"action\\": \\"getAIAnswerForZK\\", \\"question\\":"' + '+text+' + '"}")))->valuestring;\n  char aianswer[512];\n  extract_chinese_response(json,aianswer,sizeof(aianswer));\n  return aianswer;\n}'
    Blockly.Arduino.definitions_['var_declare_' + 'ESPWIFI wifi_' + dropdown_name + ';'] = 'ESPWIFI wifi_' + dropdown_name + ';'
    Blockly.Arduino.setups_['wifi_' + dropdown_name + '_connectAP_' + text_s + '_' + text_i + ''] = 'wifi_' + dropdown_name + '.connectAP(' + text_s + ',' + text_i + ');'
    var code = 'get(' + value_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['q'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'int waitms=' + number_name + ';\nint waitsetup=0;\nint wakeup=millis();\nif(wakeup-waitsetup==waitms){\n  waitsetup=wakeup;\n}' + '\n';
    return code;
};
Blockly.Arduino['cc'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'int j=0;' + '\nfor(int count=0,count<String(' + value_name + ').length(),count++){\n  char write_text=((char)(String(' + value_name + ').substring(j,count);\n  Serial.println(gbk.find_gbk(write_text));\n  j=count;' + '\n';
    return code;
};
Blockly.Arduino['jj'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_gbk_encoder'] = '#include ' + '"myLib/gbk_encoder.h"'
    Blockly.Arduino.definitions_['include_' + 'HardwareSerial'] = '#include ' + '"HardwareSerial.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'GBK_Encoder gbk;'] = 'GBK_Encoder gbk;'
    Blockly.Arduino.setups_['setPinFun_13_SECOND_FUNCTION'] = 'setPinFun(13,SECOND_FUNCTION);'
    Blockly.Arduino.setups_['setPinFun_14_SECOND_FUNCTION'] = 'setPinFun(14,SECOND_FUNCTION);'
    Blockly.Arduino.setups_['Serial_begin_9600)'] = 'Serial.begin(9600)'
    return '';
};
Blockly.Arduino['c'] = function(block) {
    var number_name = block.getFieldValue('NAME');
    var statements_bb = Blockly.Arduino.statementToCode(block, 'bb');
    var value_nn = Blockly.Arduino.valueToCode(block, 'nn', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'for (int index=0,index<' + number_name + '+1,index++){\n  ' + statements_bb + '\n    if(' + value_nn + '){\n        break;}\n}' + '\n';
    return code;
};
Blockly.Arduino['bb'] = function(block) {
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    var value_n = Blockly.Arduino.valueToCode(block, 'n', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'while(true){\n  ' + statements_name + '\n    if(' + value_n + '){\n        break;}\n  }' + '\n';
    return code;
};
Blockly.Python['mmmm'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['from_libs_import_lib'] = 'from libs import lib'
    Blockly.Python.definitions_['import_mylib'] = 'import mylib'
    Blockly.Python.definitions_['var_declare_' + 'instance = mylib_' + value_value + ')'] = 'instance = mylib(' + value_value + ')'
    var code = 'instance.set()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Python.ORDER_NONE];
};
Blockly.Arduino['mmmmm'] = function(block) {
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'import time'] = '#include "' + 'import time' + '"'
    var code = 'while not ' + value_value + ':\n    time.sleep_ms(10)' + '\n';
    return code;
};
Blockly.Python['m'] = function(block) {
    var value_name = Blockly.Python.valueToCode(block, 'NAME', Blockly.Python.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = value_name + '*0.488';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Python.ORDER_NONE];
};
Blockly.Python['ssss'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Python['m_m'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Python['mmb'] = function(block) {
    var variable_name = Blockly.Python.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['from_libs_import_lib'] = 'from libs import lib'
    Blockly.Python.definitions_['import_mylib'] = 'import mylib'
    Blockly.Python.definitions_['var_declare_' + 'instance = mylib_' + value_value + ')'] = 'instance = mylib(' + value_value + ')'
    var code = 'instance.set()' + '\n';
    return code;
};
Blockly.Python['mm'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'Syn.Delay_To_Say_Fineshed()' + '\n';
    return code;
};
Blockly.Arduino['nn'] = function(block) {
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'Syn.Say_Text(' + value_value + ')' + '\n';
    return code;
};
Blockly.Python['ghj'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var dropdown_uhg = block.getFieldValue('UHG');
    var dropdown_lkj = block.getFieldValue('LKJ');
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['import_syn6288'] = 'import syn6288'
    Blockly.Python.definitions_['var_declare_' + 'Syn=syn6288_SYN6288_' + dropdown_name + '_' + dropdown_uhg + '_' + dropdown_lkj + ')'] = 'Syn=syn6288.SYN6288(' + dropdown_name + ',' + dropdown_uhg + ',' + dropdown_lkj + ')'
    var code = 'Syn.init()' + '\n';
    return code;
};
Blockly.Python['gfd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Python['n'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['def_' + 'def grt_): return \'\'_join_[str_x) for x in [w1["results"][0]["daily"][0]["high"]_ \'-\'_ w1["results"][0]["daily"][0]["low"]_ \'C\'_ rtc_datetime_)[0]_ \'_\'_ rtc_datetime_)[1]_ \'_\'_ rtc_datetime_)[2]_ \'_\'_ my_list[_rtc_datetime_)[3])]_ \'_\'_ rtc_datetime_)[4]_ \':\'_ rtc_datetime_)[5]_ \':\'_ rtc_datetime_)[6]]])'] = 'def grt(): return \'\'.join([str(x) for x in [w1["results"][0]["daily"][0]["high"], \'-\', w1["results"][0]["daily"][0]["low"], \'C\', rtc.datetime()[0], \'/\', rtc.datetime()[1], \'/\', rtc.datetime()[2], \'/\', my_list[(rtc.datetime()[3])], \'/\', rtc.datetime()[4], \':\', rtc.datetime()[5], \':\', rtc.datetime()[6]]])'
    var code = 'grt()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Python.ORDER_NONE];
};
Blockly.Python['example_value_input'] = function(block) {
    var value_value = Blockly.Python.valueToCode(block, 'value', Blockly.Python.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['from_libs_import_lib'] = 'from libs import lib'
    Blockly.Python.definitions_['import_mylib'] = 'import mylib'
    Blockly.Python.definitions_['var_declare_' + 'instance = mylib_' + value_value + ')'] = 'instance = mylib(' + value_value + ')'
    var code = 'instance.set()' + '\n';
    return code;
};
Blockly.Arduino['m'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'LED PA0'] = '#define ' + 'LED PA0'
    Blockly.Arduino.definitions_['include_' + 'myLib_xxx'] = '#include "' + 'myLib/xxx.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t global_value;'] = 'uint8_t global_value;'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_pin + '_' + value_pin + ''] = 'class_name myclass_' + value_pin + '(' + value_pin + ');'
    Blockly.Arduino.setups_['myclass_' + value_pin + '_init'] = 'myclass_' + value_pin + '.init();'
    var code = 'myclass_' + value_pin + '.write();' + '\n';
    return code;
};
Blockly.Arduino['get_the'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'SBUF';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Python['example_value_input'] = function(block) {
    var value_value = Blockly.Python.valueToCode(block, 'value', Blockly.Python.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'instance.set()' + '\n';
    return code;
};
Blockly.Python['weather'] = function(block) {
    var text_ntp_server = block.getFieldValue('NTP server');
    var value_name = Blockly.Python.valueToCode(block, 'name', Blockly.Python.ORDER_ATOMIC);
    var value_pass = Blockly.Python.valueToCode(block, 'pass', Blockly.Python.ORDER_ATOMIC);
    var value_mnb = Blockly.Python.valueToCode(block, 'mnb', Blockly.Python.ORDER_ATOMIC);
    var value_country = Blockly.Python.valueToCode(block, 'country', Blockly.Python.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['import_urequests'] = 'import urequests'
    Blockly.Python.definitions_['import_json'] = 'import json'
    Blockly.Python.definitions_['import_ntptime'] = 'import ntptime'
    Blockly.Python.definitions_['import_network'] = 'import network'
    Blockly.Python.definitions_['from_board_import_*'] = 'from board import *'
    Blockly.Python.definitions_['def_' + 'def wd_):return\'\'_join_[str_x) for x in [w1["results"][0]["daily"][0]["high"]_ \'-\'_ w1["results"][0]["daily"][0]["low"]_ \'C\']])'] = 'def wd():return\'\'.join([str(x) for x in [w1["results"][0]["daily"][0]["high"], \'-\', w1["results"][0]["daily"][0]["low"], \'C\']])'
    Blockly.Python.definitions_['def_' + 'def get_seni_weather__url_ _location):     _url = _url + "&location=" + _location_replace_" "_ "%20")     response = urequests_get__url)     json = response_json_)     response_close_)     return json'] = 'def get_seni_weather(_url, _location):     _url = _url + "&location=" + _location.replace(" ", "%20")     response = urequests.get(_url)     json = response.json()     response.close()     return json'
    Blockly.Python.setups_['my_wifi = wifi_)'] = 'my_wifi = wifi()'
    Blockly.Python.setups_['my_wifi_connectWiFi_' + value_name + '_' + value_pass + ')'] = 'my_wifi.connectWiFi(' + value_name + ',' + value_pass + ')'
    Blockly.Python.setups_['ntptime_settime_' + value_mnb + '_' + text_ntp_server + ')'] = 'ntptime.settime(' + value_mnb + ',' + text_ntp_server + ')'
    Blockly.Python.setups_['w1 = _get_seni_weather_' + 'https:__api_seniverse_com_v3_weather_daily_json?key=S9l2sb_ZK-UsWaynG' + '_' + value_country + ')'] = 'w1 = (get_seni_weather(' + 'https://api.seniverse.com/v3/weather/daily.json?key=S9l2sb_ZK-UsWaynG' + ',' + value_country + ')'
    Blockly.Python.setups_['my_list=[\'星期一\'_\'星期二\'_星期三\'_\'星期四\'_星期五\'_星期六\'_星期天\']'] = 'my_list=[\'星期一\',\'星期二\',星期三\',\'星期四\',星期五\',星期六\',星期天\']'
    return '';
};
Blockly.Python['n'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['def_' + 'grt_):    pass    return \'\'_join_[str_x) for x in [w1["results"][0]["daily"][0]["high"]_ \'-\'_ w1["results"][0]["daily"][0]["low"]_ \'C\'_ rtc_datetime_)[0]_ \'_\'_ rtc_datetime_)[1]_ \'_\'_ rtc_datetime_)[2]_ \'_\'_ my_list[_rtc_datetime_)[3])]_ \'_\'_ rtc_datetime_)[4]_ \':\'_ rtc_datetime_)[5]_ \':\'_ rtc_datetime_)[6]]])'] = 'grt():    pass    return \'\'.join([str(x) for x in [w1["results"][0]["daily"][0]["high"], \'-\', w1["results"][0]["daily"][0]["low"], \'C\', rtc.datetime()[0], \'/\', rtc.datetime()[1], \'/\', rtc.datetime()[2], \'/\', my_list[(rtc.datetime()[3])], \'/\', rtc.datetime()[4], \':\', rtc.datetime()[5], \':\', rtc.datetime()[6]]])'
    var code = 'instance.set()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Python.ORDER_NONE];
};
Blockly.Python['ghj'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var dropdown_uhg = block.getFieldValue('UHG');
    var dropdown_lkj = block.getFieldValue('LKJ');
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['import_syn6288'] = 'import syn6288'
    Blockly.Python.definitions_['var_declare_' + 'Syn=syn6288_SYN6288_' + dropdown_name + '_' + dropdown_uhg + '_' + dropdown_lkj + ')'] = 'Syn=syn6288.SYN6288(' + dropdown_name + ',' + dropdown_uhg + ',' + dropdown_lkj + ')'
    var code = 'Syn.init()' + '\n';
    return code;
};
Blockly.Python['ghj'] = function(block) {
    var variable_mm = Blockly.Python.variableDB_.getName(block.getFieldValue('mm'), Blockly.Variables.NAME_TYPE);
    var dropdown_name = block.getFieldValue('NAME');
    var dropdown_uhg = block.getFieldValue('UHG');
    var dropdown_lkj = block.getFieldValue('LKJ');
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['import_syn6288'] = 'import syn6288'
    Blockly.Python.definitions_['var_declare_' + variable_mm + '=syn6288_SYN6288_' + dropdown_name + '_' + dropdown_uhg + '_' + dropdown_lkj + ')'] = variable_mm + '=syn6288.SYN6288(' + dropdown_name + ',' + dropdown_uhg + ',' + dropdown_lkj + ')'
    var code = variable_mm + '.init()' + '\n';
    return code;
};
Blockly.Python['xxx_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Python.definitions_['import_mylib'] = 'import mylib'
    Blockly.Python.definitions_['var_declare_' + 'instance = mylib_myclass_)'] = 'instance = mylib.myclass()'
    var code = 'instance.init()' + '\n';
    return code;
};
