Blockly.Arduino['ir_learn_driver_dev'] = function(block) {
    var dropdown_id = block.getFieldValue('id');
    var text_commnd = block.getFieldValue('commnd');
    var statements_driver_dev_name = Blockly.Arduino.statementToCode(block, 'driver_dev_name');
    var text_play_end = block.getFieldValue('play_end');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'typedef struct {\n' + '  uint32_t id;\n' + '  uint32_t end_id;\n' + '}dev;__单个设备的起始ID和结束ID'] = 'typedef struct {\n' + '  uint32_t id;\n' + '  uint32_t end_id;\n' + '}dev;//单个设备的起始ID和结束ID'
    dropdown_id = parseInt(dropdown_id) + 10000;
    if (!Blockly.Arduino.definitions_['var_declare_struct_M_dev']) {
        Blockly.Arduino.definitions_['var_declare_struct_M_dev'] = 'typedef struct\n' +
            '{\n' +
            '  dev dev_' + dropdown_id + ';\n' +
            '}M_dev;//定义多个设备';
    } else {
        Blockly.Arduino.definitions_['var_declare_struct_M_dev'] = Blockly.Arduino.definitions_['var_declare_struct_M_dev'].replace(/}M_dev;\/\/定义多个设备$/, '  dev dev_' + dropdown_id + ';\n}M_dev;//定义多个设备')
    }
    Blockly.Arduino.definitions_['var_declare_' + 'M_dev main_dev;__定义设备'] = 'M_dev main_dev;//定义设备'
    Blockly.Arduino.definitions_['var_declare_' + 'dev* ps=_dev*)_&_main_dev));__第一个设备所在的指针'] = 'dev* ps=(dev*)(&(main_dev));//第一个设备所在的指针'
    Blockly.Arduino.definitions_['var_declare_' + 'dev* temp_ps;__设备指针变量'] = 'dev* temp_ps;//设备指针变量'
    var asrArray = statements_driver_dev_name.replace(/\s+$/, '').split('//{playid:99999,voice:')
    var newAsrStr = ''
    var startNum = parseInt(dropdown_id)
    var temp = ''
    for (var i = 0; i < asrArray.length; i++) {
        if (i == 0) {
            newAsrStr += asrArray[i]
        } else if (i == 1) {
            newAsrStr += asrArray[i].replace(/^.*}\s*/, '').replace(/^\/\/{ID:99999,keyword:/, '//{ID:' + (startNum + 200) + ',keyword:')
            temp = asrArray[i].split('}', 1)[0]
            startNum++
        } else {
            newAsrStr += '//{playid:' + startNum + ',voice:' + asrArray[i].replace('//{ID:99999,keyword:', '//{ID:' + (startNum + 200) + ',keyword:')
            startNum++
        }
    }
    Blockly.Arduino.definitions_['var_declare_' + '__{ID:'+dropdown_id+'_keyword:"命令词"_ASR:"'+text_commnd+'"_ASRTO:"'+temp+'"}'] = '//{ID:'+dropdown_id+',keyword:"命令词",ASR:"'+text_commnd+'",ASRTO:"'+temp+'"}'
    Blockly.Arduino.definitions_['var_declare_' + newAsrStr] = newAsrStr
    Blockly.Arduino.definitions_['var_declare_' + '__{playid:'+startNum+'_voice:'+text_play_end+'}'] = '//{playid:'+startNum+',voice:'+text_play_end+'}'
    Blockly.Arduino.setups_['main_dev_dev_' + dropdown_id + '_id = ' + dropdown_id + ';'] = 'main_dev.dev_' + dropdown_id + '.id = ' + dropdown_id + ';'
    Blockly.Arduino.setups_['main_dev_dev_' + dropdown_id + '_end_id = ' + startNum + ';'] = 'main_dev.dev_' + dropdown_id + '.end_id = ' + startNum + ';'
    return null;
};
Blockly.Arduino['ir_data_init_setup'] = function(block) {
    var value_var = Blockly.Arduino.valueToCode(block, 'var', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'extern "C"\n{ \n   #include "ir_data_h"\n}\nextern stIrPinInfo ir_driver_info;\n'] = 'extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n'
    Blockly.Arduino.definitions_['var_declare_' + 'ir_data_t ' + value_var + ';__初始化一个红外数据的结构体'] = 'ir_data_t ' + value_var + ';//初始化一个红外数据的结构体'
    return '';
};
Blockly.Arduino['ar_return_id'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '(*(int*)' + value_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['commond_id'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ir_learn_send'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_commond = Blockly.Arduino.valueToCode(block, 'commond', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ir_data_Air_Send_Ctl(' + value_id + ',' + value_commond + ');' + '\n';
    return code;
};
Blockly.Arduino['ir_learn'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var dropdown_times = block.getFieldValue('times');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'extern "C"\n{ \n   #include "ir_data_h"\n}\nextern stIrPinInfo ir_driver_info;\n'] = 'extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n'
    Blockly.Arduino.definitions_['var_declare_' + 'int ir_lern_times=10;\n'] = 'int ir_lern_times=10;\n'
    var code = 'ir_lern_times =' + dropdown_times + ';\nir_data_learn_ctl(' + dropdown_type + ',&ir_lern_times);' + '\n';
    return code;
};
Blockly.Arduino['ir_learn_return'] = function(block) {
    var value_type = Blockly.Arduino.valueToCode(block, 'type', Blockly.Arduino.ORDER_ATOMIC);
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    var statements_name = Blockly.Arduino.statementToCode(block, 'name');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'extern "C"\n{ \n   #include "ir_data_h"\n}\nextern stIrPinInfo ir_driver_info;\n'] = 'extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n'
    Blockly.Arduino.definitions_['var_declare_' + 'extern "C"\n{\n   int device_common_sendmsg_int  ' + value_type + '_void * t_ void * x_ void *  ' + value_value + ')\n   {\n    ' + statements_name + '\n      return 0;\n   }\n}'] = 'extern "C"\n{\n   int device_common_sendmsg(int  ' + value_type + ',void * t, void * x, void *  ' + value_value + ')\n   {\n    ' + statements_name + '\n      return 0;\n   }\n}'
    return null;
};
Blockly.Arduino['ir_learn_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'extern "C"\n{ \n   #include "ir_data_h"\n}\nextern stIrPinInfo ir_driver_info;\n'] = 'extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n'
    Blockly.Arduino.definitions_['var_declare_' + '__{ID:10805_keyword:"命令词"_ASR:"打开空调"_ASRTO:"马上打开空调"}\n__{ID:10806_keyword:"命令词"_ASR:"关闭空调"_ASRTO:"关闭空调"}\n__{ID:10807_keyword:"命令词"_ASR:"空调高速风"_ASRTO:"马上执行"}\n__{ID:10808_keyword:"命令词"_ASR:"空调中速风"_ASRTO:"马上执行"}\n__{ID:10809_keyword:"命令词"_ASR:"空调低速风"_ASRTO:"马上执行"}\n__{ID:10810_keyword:"命令词"_ASR:"自动风速"_ASRTO:"马上执行"}\n__{ID:10811_keyword:"命令词"_ASR:"停止扫风"_ASRTO:"马上执行"}\n__{ID:10812_keyword:"命令词"_ASR:"开启扫风"_ASRTO:"马上执行"}\n__{ID:10813_keyword:"命令词"_ASR:"十九度"_ASRTO:"马上执行"}\n__{ID:10814_keyword:"命令词"_ASR:"二十度"_ASRTO:"马上执行"}\n__{ID:10815_keyword:"命令词"_ASR:"二十一度"_ASRTO:"马上执行"}\n__{ID:10816_keyword:"命令词"_ASR:"二十二度"_ASRTO:"马上执行"}\n__{ID:10817_keyword:"命令词"_ASR:"二十三度"_ASRTO:"马上执行"}\n__{ID:10818_keyword:"命令词"_ASR:"二十四度"_ASRTO:"马上执行"}\n__{ID:10819_keyword:"命令词"_ASR:"二十五度"_ASRTO:"马上执行"}\n__{ID:10820_keyword:"命令词"_ASR:"二十六度"_ASRTO:"马上执行"}\n__{ID:10821_keyword:"命令词"_ASR:"二十七度"_ASRTO:"马上执行"}\n__{ID:10822_keyword:"命令词"_ASR:"二十八度"_ASRTO:"马上执行"}\n__{ID:10823_keyword:"命令词"_ASR:"二十九度"_ASRTO:"马上执行"}\n__{ID:10824_keyword:"命令词"_ASR:"三十度"_ASRTO:"马上执行"}\n__{ID:10825_keyword:"命令词"_ASR:"制冷模式"_ASRTO:"马上执行"}\n__{ID:10826_keyword:"命令词"_ASR:"制热模式"_ASRTO:"马上执行"}\n__{ID:10827_keyword:"命令词"_ASR:"送风模式"_ASRTO:"马上执行"}\n__{ID:10828_keyword:"命令词"_ASR:"除湿模式"_ASRTO:"马上执行"}\n__{ID:10829_keyword:"命令词"_ASR:"自动模式"_ASRTO:"马上执行"}\n__{ID:10830_keyword:"命令词"_ASR:"十六度"_ASRTO:"马上执行"}\n__{ID:10831_keyword:"命令词"_ASR:"十七度"_ASRTO:"马上执行"}\n__{ID:10832_keyword:"命令词"_ASR:"十八度"_ASRTO:"马上执行"}\n__{ID:10868_keyword:"命令词"_ASR:"上下扫风"_ASRTO:"马上执行"}\n__{ID:10869_keyword:"命令词"_ASR:"左右扫风"_ASRTO:"马上执行"}\n__{ID:10870_keyword:"命令词"_ASR:"停止上下扫风"_ASRTO:"马上执行"}\n__{ID:10871_keyword:"命令词"_ASR:"停止左右扫风"_ASRTO:"马上执行"}\n__{ID:10872_keyword:"命令词"_ASR:"升高温度"_ASRTO:"马上执行"}\n__{ID:10873_keyword:"命令词"_ASR:"降低温度"_ASRTO:"马上执行"} \n__{ID:10874_keyword:"命令词"_ASR:"增加风速"_ASRTO:"马上执行"} \n__{ID:10875_keyword:"命令词"_ASR:"减小风速"_ASRTO:"马上执行"} \n'] = '//{ID:10805,keyword:"命令词",ASR:"打开空调",ASRTO:"马上打开空调"}\n//{ID:10806,keyword:"命令词",ASR:"关闭空调",ASRTO:"关闭空调"}\n//{ID:10807,keyword:"命令词",ASR:"空调高速风",ASRTO:"马上执行"}\n//{ID:10808,keyword:"命令词",ASR:"空调中速风",ASRTO:"马上执行"}\n//{ID:10809,keyword:"命令词",ASR:"空调低速风",ASRTO:"马上执行"}\n//{ID:10810,keyword:"命令词",ASR:"自动风速",ASRTO:"马上执行"}\n//{ID:10811,keyword:"命令词",ASR:"停止扫风",ASRTO:"马上执行"}\n//{ID:10812,keyword:"命令词",ASR:"开启扫风",ASRTO:"马上执行"}\n//{ID:10813,keyword:"命令词",ASR:"十九度",ASRTO:"马上执行"}\n//{ID:10814,keyword:"命令词",ASR:"二十度",ASRTO:"马上执行"}\n//{ID:10815,keyword:"命令词",ASR:"二十一度",ASRTO:"马上执行"}\n//{ID:10816,keyword:"命令词",ASR:"二十二度",ASRTO:"马上执行"}\n//{ID:10817,keyword:"命令词",ASR:"二十三度",ASRTO:"马上执行"}\n//{ID:10818,keyword:"命令词",ASR:"二十四度",ASRTO:"马上执行"}\n//{ID:10819,keyword:"命令词",ASR:"二十五度",ASRTO:"马上执行"}\n//{ID:10820,keyword:"命令词",ASR:"二十六度",ASRTO:"马上执行"}\n//{ID:10821,keyword:"命令词",ASR:"二十七度",ASRTO:"马上执行"}\n//{ID:10822,keyword:"命令词",ASR:"二十八度",ASRTO:"马上执行"}\n//{ID:10823,keyword:"命令词",ASR:"二十九度",ASRTO:"马上执行"}\n//{ID:10824,keyword:"命令词",ASR:"三十度",ASRTO:"马上执行"}\n//{ID:10825,keyword:"命令词",ASR:"制冷模式",ASRTO:"马上执行"}\n//{ID:10826,keyword:"命令词",ASR:"制热模式",ASRTO:"马上执行"}\n//{ID:10827,keyword:"命令词",ASR:"送风模式",ASRTO:"马上执行"}\n//{ID:10828,keyword:"命令词",ASR:"除湿模式",ASRTO:"马上执行"}\n//{ID:10829,keyword:"命令词",ASR:"自动模式",ASRTO:"马上执行"}\n//{ID:10830,keyword:"命令词",ASR:"十六度",ASRTO:"马上执行"}\n//{ID:10831,keyword:"命令词",ASR:"十七度",ASRTO:"马上执行"}\n//{ID:10832,keyword:"命令词",ASR:"十八度",ASRTO:"马上执行"}\n//{ID:10868,keyword:"命令词",ASR:"上下扫风",ASRTO:"马上执行"}\n//{ID:10869,keyword:"命令词",ASR:"左右扫风",ASRTO:"马上执行"}\n//{ID:10870,keyword:"命令词",ASR:"停止上下扫风",ASRTO:"马上执行"}\n//{ID:10871,keyword:"命令词",ASR:"停止左右扫风",ASRTO:"马上执行"}\n//{ID:10872,keyword:"命令词",ASR:"升高温度",ASRTO:"马上执行"}\n//{ID:10873,keyword:"命令词",ASR:"降低温度",ASRTO:"马上执行"} \n//{ID:10874,keyword:"命令词",ASR:"增加风速",ASRTO:"马上执行"} \n//{ID:10875,keyword:"命令词",ASR:"减小风速",ASRTO:"马上执行"} \n'
    var code = 'ir_init(&ir_driver_info);\nir_hw_init();//红外学习库初始化引脚和定时器配置方法在user_config.h文件中\n';
    return code;
};
Blockly.Arduino['ir_learn_return_data'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '((ir_data_t*)' + value_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tv_learn_send'] = function(block) {
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'ir_Send_IR(&' + value_data + ');' + '\n';
    return code;
};
Blockly.Arduino['learn_value_id'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ir_data_init_code'] = function(block) {
    var value_var = Blockly.Arduino.valueToCode(block, 'var', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'extern "C"\n{ \n   #include "ir_data_h"\n}\nextern stIrPinInfo ir_driver_info;\n'] = 'extern "C"\n{ \n   #include "ir_data.h"\n}\nextern stIrPinInfo ir_driver_info;\n'
    var code = 'ir_data_t ' + value_var + ';//初始化一个红外数据的结构体' + '\n';
    return code;
};
Blockly.Arduino['ir_learn_data_save'] = function(block) {
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'asrpro_nvdata_write(' + value_data + ',sizeof(ir_data_t),' + value_id + ');' + '\n';
    return code;
};
Blockly.Arduino['ir_learn_driver_end'] = function(block) {
    var text_id = block.getFieldValue('ID');
    var text_play = block.getFieldValue('play');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + '__{playid:'+text_id+'_voice:'+text_play+'}'] = '//{playid:'+text_id+',voice:'+text_play+'}'
    return '';
};
Blockly.Arduino['ir_learn_driver_key'] = function(block) {
    var text_play = block.getFieldValue('play');
    var value_asr = Blockly.Arduino.valueToCode(block, 'ASR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_asr = Blockly.Arduino.valueToCode(block, 'ASR', Blockly.Arduino.ORDER_NONE);
    if (value_asr) value_asr = '\n' + value_asr
    var code = '//{playid:99999,voice:' + text_play + '}' + value_asr + '\n';
    return code;
};
Blockly.Arduino['ir_learn_driver_asr'] = function(block) {
    var text_open = block.getFieldValue('open');
    var text_huifu = block.getFieldValue('huifu');
    // TODO: Assemble Arduino into code variable.
    var code = '//{ID:99999,keyword:"命令词",ASR:"' + text_open + '",ASRTO:"' + text_huifu + '"}';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ir_learn_driver_asr_none'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};
