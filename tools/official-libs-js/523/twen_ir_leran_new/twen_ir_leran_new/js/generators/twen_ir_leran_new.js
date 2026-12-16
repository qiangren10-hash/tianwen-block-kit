Blockly.Arduino['ir_learn_driver_dev_new'] = function(block) {
    var dropdown_id = block.getFieldValue('id');
    var text_commnd = block.getFieldValue('commnd');
    var statements_driver_dev_name = Blockly.Arduino.statementToCode(block, 'driver_dev_name');
    var text_play_end = block.getFieldValue('play_end');
    // TODO: Assemble Arduino into code variable.
    dropdown_id = parseInt(dropdown_id) + 10000;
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
    Blockly.Arduino.definitions_['var_declare_' + 'stDevice dev_' + dropdown_id + ';'] = 'stDevice dev_' + dropdown_id + ';'
    Blockly.Arduino.definitions_['var_declare_' + '__{ID:'+dropdown_id+'_keyword:"命令词"_ASR:"'+text_commnd+'"_ASRTO:"'+temp+'"}'] = '//{ID:'+dropdown_id+',keyword:"命令词",ASR:"'+text_commnd+'",ASRTO:"'+temp+'"}'
    Blockly.Arduino.definitions_['var_declare_' + newAsrStr] = newAsrStr
    Blockly.Arduino.definitions_['var_declare_' + '__{playid:'+startNum+'_voice:'+text_play_end+'}'] = '//{playid:'+startNum+',voice:'+text_play_end+'}'
    var hardware_inits = 'dev_' + dropdown_id + '.start_id = ' + dropdown_id + ';\n' +
    'dev_' + dropdown_id + '.end_id = ' + startNum + ';\n' +
    'dev_' + dropdown_id + '.exti_keyworld = 10802;\n' +
        'blueIrAddIrDevice(&dev_' + dropdown_id + ');'
    Blockly.Arduino.hardware_inits_['ir_learn_driver_dev_new_' + dropdown_id] = hardware_inits.replace(/\n/g, '\n  ');
    return null;
};
Blockly.Arduino['ir_learn_init_new'] = function(block) {
    var value_out = Blockly.Arduino.valueToCode(block, 'out', Blockly.Arduino.ORDER_ATOMIC);
    var value_rev = Blockly.Arduino.valueToCode(block, 'rev', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_timer = block.getFieldValue('timer');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_myLib_blueIr'] = '#include "' + 'myLib/blueIr.h' + '"'
    Blockly.Arduino.definitions_['include_ir_data_h'] = 'extern "C"\n{\n #include "ir_data.h"\n}\n'
    Blockly.Arduino.definitions_['var_declare_' + '__{ID:10802_keyword:"命令词"_ASR:"退出匹配"_ASRTO:"好的，已退出匹配"}\n'] = '//{ID:10802,keyword:"命令词",ASR:"退出匹配",ASRTO:"好的，已退出匹配"}\n'
    var code = 'blueIrStart(' + value_out + ', ' + value_rev + ', TIMER' + dropdown_timer + ');' + '\n';
    return code;
};
Blockly.Arduino['ir_learn_driver_key_new'] = function(block) {
    var text_play = block.getFieldValue('play');
    var value_asr = Blockly.Arduino.valueToCode(block, 'ASR', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_asr = Blockly.Arduino.valueToCode(block, 'ASR', Blockly.Arduino.ORDER_NONE);
    if (value_asr) value_asr = '\n' + value_asr
    var code = '//{playid:99999,voice:' + text_play + '}' + value_asr + '\n';
    return code;
};
Blockly.Arduino['ir_learn_driver_asr_new'] = function(block) {
    var text_open = block.getFieldValue('open');
    var text_huifu = block.getFieldValue('huifu');
    // TODO: Assemble Arduino into code variable.
    var code = '//{ID:99999,keyword:"命令词",ASR:"' + text_open + '",ASRTO:"' + text_huifu + '"}';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ir_learn_driver_asr_none_new'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['ir_learn_air_callback'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var statements_do = Blockly.Arduino.statementToCode(block, 'do');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void blueIrMatchAir' + dropdown_state + 'CB_)\n{\n' + statements_do + '\n}'] = 'void blueIrMatchAir' + dropdown_state + 'CB()\n{\n' + statements_do + '\n}'
    Blockly.Arduino.setups_['blueIrRegisterAir' + dropdown_state + 'Fun_' + 'blueIrMatchAir' + dropdown_state + 'CB);  __红外自学习注册回调函数'] = 'blueIrRegisterAir' + dropdown_state + 'Fun(' + 'blueIrMatchAir' + dropdown_state + 'CB);  //红外自学习注册回调函数'
    return null;
};
Blockly.Arduino['ir_learn_ir_callback'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    var statements_do = Blockly.Arduino.statementToCode(block, 'do');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void blueIrMatchIr' + dropdown_state + 'CB_stDevice *device)\n{\n' + statements_do + '\n}'] = 'void blueIrMatchIr' + dropdown_state + 'CB(stDevice *device)\n{\n' + statements_do + '\n}'
    Blockly.Arduino.setups_['blueIrRegisterIr' + dropdown_state + 'Fun_' + 'blueIrMatchIr' + dropdown_state + 'CB);  __红外自学习注册回调函数'] = 'blueIrRegisterIr' + dropdown_state + 'Fun(' + 'blueIrMatchIr' + dropdown_state + 'CB);  //红外自学习注册回调函数'
    return null;
};
Blockly.Arduino['ir_learn_deal_asr_msg'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'blueIrDealASRMsg(snid);' + '\n';
    return code;
};
Blockly.Arduino['ir_learn_air'] = function(block) {
    var text_commnd = block.getFieldValue('commnd');
    var text_reply = block.getFieldValue('reply');
    var text_exit_reply = block.getFieldValue('exit_reply');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'stDevice dev_AIR;'] = 'stDevice dev_AIR;'
    Blockly.Arduino.definitions_['var_declare_' + '__{ID:10800_keyword:"命令词"_ASR:"'+text_commnd+'"_ASRTO:"'+text_reply+'"}\n'+'__{playid:10801_voice:'+text_exit_reply +'}'] = '//{ID:10800,keyword:"命令词",ASR:"'+text_commnd+'",ASRTO:"'+text_reply+'"}\n'+'//{playid:10801,voice:'+text_exit_reply +'}'
    Blockly.Arduino.definitions_['var_declare_' + '__{ID:10805_keyword:"命令词"_ASR:"打开空调"_ASRTO:"马上打开空调"}\n__{ID:10806_keyword:"命令词"_ASR:"关闭空调"_ASRTO:"关闭空调"}\n__{ID:10807_keyword:"命令词"_ASR:"空调高速风"_ASRTO:"马上执行"}\n__{ID:10808_keyword:"命令词"_ASR:"空调中速风"_ASRTO:"马上执行"}\n__{ID:10809_keyword:"命令词"_ASR:"空调低速风"_ASRTO:"马上执行"}\n__{ID:10810_keyword:"命令词"_ASR:"自动风速"_ASRTO:"马上执行"}\n__{ID:10811_keyword:"命令词"_ASR:"停止扫风"_ASRTO:"马上执行"}\n__{ID:10812_keyword:"命令词"_ASR:"开启扫风"_ASRTO:"马上执行"}\n__{ID:10813_keyword:"命令词"_ASR:"十九度"_ASRTO:"马上执行"}\n__{ID:10814_keyword:"命令词"_ASR:"二十度"_ASRTO:"马上执行"}\n__{ID:10815_keyword:"命令词"_ASR:"二十一度"_ASRTO:"马上执行"}\n__{ID:10816_keyword:"命令词"_ASR:"二十二度"_ASRTO:"马上执行"}\n__{ID:10817_keyword:"命令词"_ASR:"二十三度"_ASRTO:"马上执行"}\n__{ID:10818_keyword:"命令词"_ASR:"二十四度"_ASRTO:"马上执行"}\n__{ID:10819_keyword:"命令词"_ASR:"二十五度"_ASRTO:"马上执行"}\n__{ID:10820_keyword:"命令词"_ASR:"二十六度"_ASRTO:"马上执行"}\n__{ID:10821_keyword:"命令词"_ASR:"二十七度"_ASRTO:"马上执行"}\n__{ID:10822_keyword:"命令词"_ASR:"二十八度"_ASRTO:"马上执行"}\n__{ID:10823_keyword:"命令词"_ASR:"二十九度"_ASRTO:"马上执行"}\n__{ID:10824_keyword:"命令词"_ASR:"三十度"_ASRTO:"马上执行"}\n__{ID:10825_keyword:"命令词"_ASR:"制冷模式"_ASRTO:"马上执行"}\n__{ID:10826_keyword:"命令词"_ASR:"制热模式"_ASRTO:"马上执行"}\n__{ID:10827_keyword:"命令词"_ASR:"送风模式"_ASRTO:"马上执行"}\n__{ID:10828_keyword:"命令词"_ASR:"除湿模式"_ASRTO:"马上执行"}\n__{ID:10829_keyword:"命令词"_ASR:"自动模式"_ASRTO:"马上执行"}\n__{ID:10830_keyword:"命令词"_ASR:"十六度"_ASRTO:"马上执行"}\n__{ID:10831_keyword:"命令词"_ASR:"十七度"_ASRTO:"马上执行"}\n__{ID:10832_keyword:"命令词"_ASR:"十八度"_ASRTO:"马上执行"}\n__{ID:10868_keyword:"命令词"_ASR:"上下扫风"_ASRTO:"马上执行"}\n__{ID:10869_keyword:"命令词"_ASR:"左右扫风"_ASRTO:"马上执行"}\n__{ID:10870_keyword:"命令词"_ASR:"停止上下扫风"_ASRTO:"马上执行"}\n__{ID:10871_keyword:"命令词"_ASR:"停止左右扫风"_ASRTO:"马上执行"}\n__{ID:10872_keyword:"命令词"_ASR:"升高温度"_ASRTO:"马上执行"}\n__{ID:10873_keyword:"命令词"_ASR:"降低温度"_ASRTO:"马上执行"} \n__{ID:10874_keyword:"命令词"_ASR:"增加风速"_ASRTO:"马上执行"} \n__{ID:10875_keyword:"命令词"_ASR:"减小风速"_ASRTO:"马上执行"} \n'] = '//{ID:10805,keyword:"命令词",ASR:"打开空调",ASRTO:"马上打开空调"}\n//{ID:10806,keyword:"命令词",ASR:"关闭空调",ASRTO:"关闭空调"}\n//{ID:10807,keyword:"命令词",ASR:"空调高速风",ASRTO:"马上执行"}\n//{ID:10808,keyword:"命令词",ASR:"空调中速风",ASRTO:"马上执行"}\n//{ID:10809,keyword:"命令词",ASR:"空调低速风",ASRTO:"马上执行"}\n//{ID:10810,keyword:"命令词",ASR:"自动风速",ASRTO:"马上执行"}\n//{ID:10811,keyword:"命令词",ASR:"停止扫风",ASRTO:"马上执行"}\n//{ID:10812,keyword:"命令词",ASR:"开启扫风",ASRTO:"马上执行"}\n//{ID:10813,keyword:"命令词",ASR:"十九度",ASRTO:"马上执行"}\n//{ID:10814,keyword:"命令词",ASR:"二十度",ASRTO:"马上执行"}\n//{ID:10815,keyword:"命令词",ASR:"二十一度",ASRTO:"马上执行"}\n//{ID:10816,keyword:"命令词",ASR:"二十二度",ASRTO:"马上执行"}\n//{ID:10817,keyword:"命令词",ASR:"二十三度",ASRTO:"马上执行"}\n//{ID:10818,keyword:"命令词",ASR:"二十四度",ASRTO:"马上执行"}\n//{ID:10819,keyword:"命令词",ASR:"二十五度",ASRTO:"马上执行"}\n//{ID:10820,keyword:"命令词",ASR:"二十六度",ASRTO:"马上执行"}\n//{ID:10821,keyword:"命令词",ASR:"二十七度",ASRTO:"马上执行"}\n//{ID:10822,keyword:"命令词",ASR:"二十八度",ASRTO:"马上执行"}\n//{ID:10823,keyword:"命令词",ASR:"二十九度",ASRTO:"马上执行"}\n//{ID:10824,keyword:"命令词",ASR:"三十度",ASRTO:"马上执行"}\n//{ID:10825,keyword:"命令词",ASR:"制冷模式",ASRTO:"马上执行"}\n//{ID:10826,keyword:"命令词",ASR:"制热模式",ASRTO:"马上执行"}\n//{ID:10827,keyword:"命令词",ASR:"送风模式",ASRTO:"马上执行"}\n//{ID:10828,keyword:"命令词",ASR:"除湿模式",ASRTO:"马上执行"}\n//{ID:10829,keyword:"命令词",ASR:"自动模式",ASRTO:"马上执行"}\n//{ID:10830,keyword:"命令词",ASR:"十六度",ASRTO:"马上执行"}\n//{ID:10831,keyword:"命令词",ASR:"十七度",ASRTO:"马上执行"}\n//{ID:10832,keyword:"命令词",ASR:"十八度",ASRTO:"马上执行"}\n//{ID:10868,keyword:"命令词",ASR:"上下扫风",ASRTO:"马上执行"}\n//{ID:10869,keyword:"命令词",ASR:"左右扫风",ASRTO:"马上执行"}\n//{ID:10870,keyword:"命令词",ASR:"停止上下扫风",ASRTO:"马上执行"}\n//{ID:10871,keyword:"命令词",ASR:"停止左右扫风",ASRTO:"马上执行"}\n//{ID:10872,keyword:"命令词",ASR:"升高温度",ASRTO:"马上执行"}\n//{ID:10873,keyword:"命令词",ASR:"降低温度",ASRTO:"马上执行"} \n//{ID:10874,keyword:"命令词",ASR:"增加风速",ASRTO:"马上执行"} \n//{ID:10875,keyword:"命令词",ASR:"减小风速",ASRTO:"马上执行"} \n'
    var hardware_inits = 'dev_AIR.start_id = 10800;\n' +
        'dev_AIR.end_id = 10801;\n' +
        'dev_AIR.start_keyworld = 10805;\n' +
        'dev_AIR.end_keyworld = 10875;\n' +
        'dev_AIR.exti_keyworld = 10802;\n' +
        'blueIrAddAirDevice(&dev_AIR);'
    Blockly.Arduino.hardware_inits_['ir_learn_air'] = hardware_inits.replace(/\n/g, '\n  ');
    return null;
};
Blockly.Arduino['ir_learn_send_command'] = function(block) {
    var dropdown_device = block.getFieldValue('device');
    var value_command = Blockly.Arduino.valueToCode(block, 'command', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    dropdown_device = dropdown_device.replace(/dev_(\d)000/, 'dev_1$1000')
    Blockly.Arduino.definitions_['include_myLib_blueIr'] = '#include "' + 'myLib/blueIr.h' + '"'
    Blockly.Arduino.definitions_['include_ir_data_h'] = 'extern "C"\n{\n #include "ir_data.h"\n}\n'
    var code = 'blueIrSendAllCommand(&' + dropdown_device + ', ' + value_command + ');' + '\n';
    return code;
};
Blockly.Arduino['ir_learn_air_1'] = function(block) {
    var text_commnd = block.getFieldValue('commnd');
    var text_reply = block.getFieldValue('reply');
    var text_open_air = block.getFieldValue('open_air');
    var text_open_air_reply = block.getFieldValue('open_air_reply');
    var text_close_air = block.getFieldValue('close_air');
    var text_close_air_reply = block.getFieldValue('close_air_reply');
    var text_high_speed_air = block.getFieldValue('high_speed_air');
    var text_high_speed_air_reply = block.getFieldValue('high_speed_air_reply');
    var text_medium_speed_air = block.getFieldValue('medium_speed_air');
    var text_medium_speed_air_reply = block.getFieldValue('medium_speed_air_reply');
    var text_low_speed_air = block.getFieldValue('low_speed_air');
    var text_low_speed_air_reply = block.getFieldValue('low_speed_air_reply');
    var text_auto_speed_air = block.getFieldValue('auto_speed_air');
    var text_auto_speed_air_reply = block.getFieldValue('auto_speed_air_reply');
    var text_stop_speed_air = block.getFieldValue('stop_speed_air');
    var text_stop_speed_air_reply = block.getFieldValue('stop_speed_air_reply');
    var text_open_speed_air = block.getFieldValue('open_speed_air');
    var text_open_speed_air_reply = block.getFieldValue('open_speed_air_reply');
    var text_nineteen_degrees_air = block.getFieldValue('nineteen_degrees_air');
    var text_nineteen_degrees_air_reply = block.getFieldValue('nineteen_degrees_air_reply');
    var text_twenty_degrees_air = block.getFieldValue('twenty_degrees_air');
    var text_twenty_degrees_air_reply = block.getFieldValue('twenty_degrees_air_reply');
    var text_twenty_one_degrees_air = block.getFieldValue('twenty_one_degrees_air');
    var text_twenty_one_degrees_air_reply = block.getFieldValue('twenty_one_degrees_air_reply');
    var text_twenty_two_degrees_air = block.getFieldValue('twenty_two_degrees_air');
    var text_twenty_two_degrees_air_reply = block.getFieldValue('twenty_two_degrees_air_reply');
    var text_twenty_three_degrees_air = block.getFieldValue('twenty_three_degrees_air');
    var text_twenty_three_degrees_air_reply = block.getFieldValue('twenty_three_degrees_air_reply');
    var text_twenty_four_degrees_air = block.getFieldValue('twenty_four_degrees_air');
    var text_twenty_four_degrees_air_reply = block.getFieldValue('twenty_four_degrees_air_reply');
    var text_twenty_five_degrees_air = block.getFieldValue('twenty_five_degrees_air');
    var text_twenty_five_degrees_air_reply = block.getFieldValue('twenty_five_degrees_air_reply');
    var text_twenty_six_degrees_air = block.getFieldValue('twenty_six_degrees_air');
    var text_twenty_six_degrees_air_reply = block.getFieldValue('twenty_six_degrees_air_reply');
    var text_twenty_seven_degrees_air = block.getFieldValue('twenty_seven_degrees_air');
    var text_twenty_seven_degrees_air_reply = block.getFieldValue('twenty_seven_degrees_air_reply');
    var text_twenty_eight_degrees_air = block.getFieldValue('twenty_eight_degrees_air');
    var text_twenty_eight_degrees_air_reply = block.getFieldValue('twenty_eight_degrees_air_reply');
    var text_twenty_nine_degrees_air = block.getFieldValue('twenty_nine_degrees_air');
    var text_twenty_nine_degrees_air_reply = block.getFieldValue('twenty_nine_degrees_air_reply');
    var text_thirty_degrees_air = block.getFieldValue('thirty_degrees_air');
    var text_thirty_degrees_air_reply = block.getFieldValue('thirty_degrees_air_reply');
    var text_open_cooling = block.getFieldValue('open_cooling');
    var text_open_cooling_reply = block.getFieldValue('open_cooling_reply');
    var text_open_heating = block.getFieldValue('open_heating');
    var text_open_heating_reply = block.getFieldValue('open_heating_reply');
    var text_open_fun = block.getFieldValue('open_fun');
    var text_open_fun_reply = block.getFieldValue('open_fun_reply');
    var text_open_dehumidification = block.getFieldValue('open_dehumidification');
    var text_open_dehumidification_reply = block.getFieldValue('open_dehumidification_reply');
    var text_auto_mode = block.getFieldValue('auto_mode');
    var text_auto_mode_reply = block.getFieldValue('auto_mode_reply');
    var text_sixteen_degrees_air = block.getFieldValue('sixteen_degrees_air');
    var text_sixteen_degrees_air_reply = block.getFieldValue('sixteen_degrees_air_reply');
    var text_seventeen_degrees_air = block.getFieldValue('seventeen_degrees_air');
    var text_seventeen_degrees_air_reply = block.getFieldValue('seventeen_degrees_air_reply');
    var text_eighteen_degrees_air = block.getFieldValue('eighteen_degrees_air');
    var text_eighteen_degrees_air_reply = block.getFieldValue('eighteen_degrees_air_reply');
    var text_up_and_down_air = block.getFieldValue('up_and_down_air');
    var text_up_and_down_air_reply = block.getFieldValue('up_and_down_air_reply');
    var text_left_and_right_air = block.getFieldValue('left_and_right_air');
    var text_left_and_right_air_reply = block.getFieldValue('left_and_right_air_reply');
    var text_stop_up_and_down_air = block.getFieldValue('stop_up_and_down_air');
    var text_stop_up_and_down_air_reply = block.getFieldValue('stop_up_and_down_air_reply');
    var text_stop_left_and_right_air = block.getFieldValue('stop_left_and_right_air');
    var text_stop_left_and_right_air_reply = block.getFieldValue('stop_left_and_right_air_reply');
    var text_highter_temp_air = block.getFieldValue('highter_temp_air');
    var text_highter_temp_air_reply = block.getFieldValue('highter_temp_air_reply');
    var text_lower_temp_air = block.getFieldValue('lower_temp_air');
    var text_lower_temp_air_reply = block.getFieldValue('lower_temp_air_reply');
    var text_higher_fun_air = block.getFieldValue('higher_fun_air');
    var text_higher_fun_air_reply = block.getFieldValue('higher_fun_air_reply');
    var text_lower_fun_air = block.getFieldValue('lower_fun_air');
    var text_lower_fun_air_reply = block.getFieldValue('lower_fun_air_reply');
    var text_exit_reply = block.getFieldValue('exit_reply');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'stDevice dev_AIR;'] = 'stDevice dev_AIR;'
    Blockly.Arduino.definitions_['var_declare_' + '__{ID:10800_keyword:"命令词"_ASR:"'+text_commnd+'"_ASRTO:"'+text_reply+'"}\n'+'__{playid:10801_voice:'+text_exit_reply +'}'] = '//{ID:10800,keyword:"命令词",ASR:"'+text_commnd+'",ASRTO:"'+text_reply+'"}\n'+'//{playid:10801,voice:'+text_exit_reply +'}'
    Blockly.Arduino.definitions_['var_declare_' + '\n__{ID:10805_keyword:"命令词"_ASR:"'+text_open_air+'"_ASRTO:"'+text_open_air_reply+'"}\n__{ID:10806_keyword:"命令词"_ASR:"'+text_close_air+'"_ASRTO:"'+text_close_air_reply+'"}\n__{ID:10807_keyword:"命令词"_ASR:"'+text_high_speed_air+'"_ASRTO:"'+text_high_speed_air_reply+'"}\n__{ID:10808_keyword:"命令词"_ASR:"'+text_medium_speed_air+'"_ASRTO:"'+text_medium_speed_air_reply+'"}\n__{ID:10809_keyword:"命令词"_ASR:"'+text_low_speed_air+'"_ASRTO:"'+text_low_speed_air_reply+'"}\n__{ID:10810_keyword:"命令词"_ASR:"'+text_auto_speed_air+'"_ASRTO:"'+text_auto_speed_air_reply+'"}\n__{ID:10811_keyword:"命令词"_ASR:"'+text_stop_speed_air+'"_ASRTO:"'+text_stop_speed_air_reply+'"}\n__{ID:10812_keyword:"命令词"_ASR:"'+text_open_speed_air+'"_ASRTO:"'+text_open_speed_air_reply+'"}\n__{ID:10813_keyword:"命令词"_ASR:"'+text_nineteen_degrees_air+'"_ASRTO:"'+text_nineteen_degrees_air_reply+'"}\n__{ID:10814_keyword:"命令词"_ASR:"'+text_twenty_degrees_air+'"_ASRTO:"'+text_twenty_degrees_air_reply+'"}\n__{ID:10815_keyword:"命令词"_ASR:"'+text_twenty_one_degrees_air+'"_ASRTO:"'+text_twenty_one_degrees_air_reply+'"}\n__{ID:10816_keyword:"命令词"_ASR:"'+text_twenty_two_degrees_air+'"_ASRTO:"'+text_twenty_two_degrees_air_reply+'"}\n__{ID:10817_keyword:"命令词"_ASR:"'+text_twenty_three_degrees_air+'"_ASRTO:"'+text_twenty_three_degrees_air_reply+'"}\n__{ID:10818_keyword:"命令词"_ASR:"'+text_twenty_four_degrees_air+'"_ASRTO:"'+text_twenty_four_degrees_air_reply+'"}\n__{ID:10819_keyword:"命令词"_ASR:"'+text_twenty_five_degrees_air+'"_ASRTO:"'+text_twenty_five_degrees_air_reply+'"}\n__{ID:10820_keyword:"命令词"_ASR:"'+text_twenty_six_degrees_air+'"_ASRTO:"'+text_twenty_six_degrees_air_reply+'"}\n__{ID:10821_keyword:"命令词"_ASR:"'+text_twenty_seven_degrees_air+'"_ASRTO:"'+text_twenty_seven_degrees_air_reply+'"}\n__{ID:10822_keyword:"命令词"_ASR:"'+text_twenty_eight_degrees_air+'"_ASRTO:"'+text_twenty_eight_degrees_air_reply+'"}\n__{ID:10823_keyword:"命令词"_ASR:"'+text_twenty_nine_degrees_air+'"_ASRTO:"'+text_twenty_nine_degrees_air_reply+'"}\n__{ID:10824_keyword:"命令词"_ASR:"'+text_thirty_degrees_air+'"_ASRTO:"'+text_thirty_degrees_air_reply+'"}\n__{ID:10825_keyword:"命令词"_ASR:"'+text_open_cooling+'"_ASRTO:"'+text_open_cooling_reply+'"}\n__{ID:10826_keyword:"命令词"_ASR:"'+text_open_heating+'"_ASRTO:"'+text_open_heating_reply+'"}\n__{ID:10827_keyword:"命令词"_ASR:"'+text_open_fun+'"_ASRTO:"'+text_open_fun_reply+'"}\n__{ID:10828_keyword:"命令词"_ASR:"'+text_open_dehumidification+'"_ASRTO:"'+text_open_dehumidification_reply+'"}\n__{ID:10829_keyword:"命令词"_ASR:"'+text_auto_mode+'"_ASRTO:"'+text_auto_mode_reply+'"}\n__{ID:10830_keyword:"命令词"_ASR:"'+text_sixteen_degrees_air+'"_ASRTO:"'+text_sixteen_degrees_air_reply+'"}\n__{ID:10831_keyword:"命令词"_ASR:"'+text_seventeen_degrees_air+'"_ASRTO:"'+text_seventeen_degrees_air_reply+'"}\n__{ID:10832_keyword:"命令词"_ASR:"'+text_eighteen_degrees_air+'"_ASRTO:"'+text_eighteen_degrees_air_reply+'"}\n__{ID:10868_keyword:"命令词"_ASR:"'+text_up_and_down_air+'"_ASRTO:"'+text_up_and_down_air_reply+'"}\n__{ID:10869_keyword:"命令词"_ASR:"'+text_left_and_right_air+'"_ASRTO:"'+text_left_and_right_air_reply+'"}\n__{ID:10870_keyword:"命令词"_ASR:"'+text_stop_up_and_down_air+'"_ASRTO:"'+text_stop_up_and_down_air_reply+'"}\n__{ID:10871_keyword:"命令词"_ASR:"'+text_stop_left_and_right_air+'"_ASRTO:"'+text_stop_left_and_right_air_reply+'"}\n__{ID:10872_keyword:"命令词"_ASR:"'+text_highter_temp_air+'"_ASRTO:"'+text_highter_temp_air_reply+'"}\n__{ID:10873_keyword:"命令词"_ASR:"'+text_lower_temp_air+'"_ASRTO:"'+text_lower_temp_air_reply+'"} \n__{ID:10874_keyword:"命令词"_ASR:"'+text_higher_fun_air+'"_ASRTO:"'+text_higher_fun_air_reply+'"} \n__{ID:10875_keyword:"命令词"_ASR:"'+text_lower_fun_air+'"_ASRTO:"'+text_lower_fun_air_reply+'"} \n'] = '\n//{ID:10805,keyword:"命令词",ASR:"'+text_open_air+'",ASRTO:"'+text_open_air_reply+'"}\n//{ID:10806,keyword:"命令词",ASR:"'+text_close_air+'",ASRTO:"'+text_close_air_reply+'"}\n//{ID:10807,keyword:"命令词",ASR:"'+text_high_speed_air+'",ASRTO:"'+text_high_speed_air_reply+'"}\n//{ID:10808,keyword:"命令词",ASR:"'+text_medium_speed_air+'",ASRTO:"'+text_medium_speed_air_reply+'"}\n//{ID:10809,keyword:"命令词",ASR:"'+text_low_speed_air+'",ASRTO:"'+text_low_speed_air_reply+'"}\n//{ID:10810,keyword:"命令词",ASR:"'+text_auto_speed_air+'",ASRTO:"'+text_auto_speed_air_reply+'"}\n//{ID:10811,keyword:"命令词",ASR:"'+text_stop_speed_air+'",ASRTO:"'+text_stop_speed_air_reply+'"}\n//{ID:10812,keyword:"命令词",ASR:"'+text_open_speed_air+'",ASRTO:"'+text_open_speed_air_reply+'"}\n//{ID:10813,keyword:"命令词",ASR:"'+text_nineteen_degrees_air+'",ASRTO:"'+text_nineteen_degrees_air_reply+'"}\n//{ID:10814,keyword:"命令词",ASR:"'+text_twenty_degrees_air+'",ASRTO:"'+text_twenty_degrees_air_reply+'"}\n//{ID:10815,keyword:"命令词",ASR:"'+text_twenty_one_degrees_air+'",ASRTO:"'+text_twenty_one_degrees_air_reply+'"}\n//{ID:10816,keyword:"命令词",ASR:"'+text_twenty_two_degrees_air+'",ASRTO:"'+text_twenty_two_degrees_air_reply+'"}\n//{ID:10817,keyword:"命令词",ASR:"'+text_twenty_three_degrees_air+'",ASRTO:"'+text_twenty_three_degrees_air_reply+'"}\n//{ID:10818,keyword:"命令词",ASR:"'+text_twenty_four_degrees_air+'",ASRTO:"'+text_twenty_four_degrees_air_reply+'"}\n//{ID:10819,keyword:"命令词",ASR:"'+text_twenty_five_degrees_air+'",ASRTO:"'+text_twenty_five_degrees_air_reply+'"}\n//{ID:10820,keyword:"命令词",ASR:"'+text_twenty_six_degrees_air+'",ASRTO:"'+text_twenty_six_degrees_air_reply+'"}\n//{ID:10821,keyword:"命令词",ASR:"'+text_twenty_seven_degrees_air+'",ASRTO:"'+text_twenty_seven_degrees_air_reply+'"}\n//{ID:10822,keyword:"命令词",ASR:"'+text_twenty_eight_degrees_air+'",ASRTO:"'+text_twenty_eight_degrees_air_reply+'"}\n//{ID:10823,keyword:"命令词",ASR:"'+text_twenty_nine_degrees_air+'",ASRTO:"'+text_twenty_nine_degrees_air_reply+'"}\n//{ID:10824,keyword:"命令词",ASR:"'+text_thirty_degrees_air+'",ASRTO:"'+text_thirty_degrees_air_reply+'"}\n//{ID:10825,keyword:"命令词",ASR:"'+text_open_cooling+'",ASRTO:"'+text_open_cooling_reply+'"}\n//{ID:10826,keyword:"命令词",ASR:"'+text_open_heating+'",ASRTO:"'+text_open_heating_reply+'"}\n//{ID:10827,keyword:"命令词",ASR:"'+text_open_fun+'",ASRTO:"'+text_open_fun_reply+'"}\n//{ID:10828,keyword:"命令词",ASR:"'+text_open_dehumidification+'",ASRTO:"'+text_open_dehumidification_reply+'"}\n//{ID:10829,keyword:"命令词",ASR:"'+text_auto_mode+'",ASRTO:"'+text_auto_mode_reply+'"}\n//{ID:10830,keyword:"命令词",ASR:"'+text_sixteen_degrees_air+'",ASRTO:"'+text_sixteen_degrees_air_reply+'"}\n//{ID:10831,keyword:"命令词",ASR:"'+text_seventeen_degrees_air+'",ASRTO:"'+text_seventeen_degrees_air_reply+'"}\n//{ID:10832,keyword:"命令词",ASR:"'+text_eighteen_degrees_air+'",ASRTO:"'+text_eighteen_degrees_air_reply+'"}\n//{ID:10868,keyword:"命令词",ASR:"'+text_up_and_down_air+'",ASRTO:"'+text_up_and_down_air_reply+'"}\n//{ID:10869,keyword:"命令词",ASR:"'+text_left_and_right_air+'",ASRTO:"'+text_left_and_right_air_reply+'"}\n//{ID:10870,keyword:"命令词",ASR:"'+text_stop_up_and_down_air+'",ASRTO:"'+text_stop_up_and_down_air_reply+'"}\n//{ID:10871,keyword:"命令词",ASR:"'+text_stop_left_and_right_air+'",ASRTO:"'+text_stop_left_and_right_air_reply+'"}\n//{ID:10872,keyword:"命令词",ASR:"'+text_highter_temp_air+'",ASRTO:"'+text_highter_temp_air_reply+'"}\n//{ID:10873,keyword:"命令词",ASR:"'+text_lower_temp_air+'",ASRTO:"'+text_lower_temp_air_reply+'"} \n//{ID:10874,keyword:"命令词",ASR:"'+text_higher_fun_air+'",ASRTO:"'+text_higher_fun_air_reply+'"} \n//{ID:10875,keyword:"命令词",ASR:"'+text_lower_fun_air+'",ASRTO:"'+text_lower_fun_air_reply+'"} \n'
    var hardware_inits = 'dev_AIR.start_id = 10800;\n' +
        'dev_AIR.end_id = 10801;\n' +
        'dev_AIR.start_keyworld = 10805;\n' +
        'dev_AIR.end_keyworld = 10875;\n' +
        'dev_AIR.exti_keyworld = 10802;\n' +
        'blueIrAddAirDevice(&dev_AIR);'
    Blockly.Arduino.hardware_inits_['ir_learn_air'] = hardware_inits.replace(/\n/g, '\n  ');
    return null;
};
