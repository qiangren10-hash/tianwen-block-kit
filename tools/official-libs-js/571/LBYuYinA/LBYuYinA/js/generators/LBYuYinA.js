Blockly.Arduino['lb_yu_yin_gpio_super'] = function(block) {
    var dropdown_opt0 = block.getFieldValue('OPT0');
    var dropdown_opt1 = block.getFieldValue('OPT1');
    // TODO: Assemble Arduino into code variable.
    var code = '';
            var Fun='';
            if((dropdown_opt0>=0 && dropdown_opt0<=14)){
                Fun=dropdown_opt0+',FIRST_FUNCTION';
            }else if(dropdown_opt0==20){
                Fun=Fun=dropdown_opt0+',SECOND_FUNCTION)';
            };
            code='setPinFun('+Fun+');\n';
            Fun='';
            if((dropdown_opt1>=0 && dropdown_opt1<=3)){
                Fun=',output)';
            }else if(dropdown_opt1>=4){
                Fun=',input)';
            };  
            code+='pinMode('+dropdown_opt0+Fun+';\n';
            if((dropdown_opt0>=0 && dropdown_opt0<=1)||dropdown_opt0==20){
                code+='dpmu_set_adio_reuse('+dropdown_opt0+',DIGITAL_MODE);\n';
            };
            Fun='';
            if(dropdown_opt1>3){//输入系列
                if(dropdown_opt1==4){
                    Fun='],DPMU_IO_PULL_DISABLE)';
                }else if(dropdown_opt1==5){
                    Fun='],DPMU_IO_PULL_UP)';
                }else if(dropdown_opt1==6){
                    Fun='],DPMU_IO_PULL_DOWN)';
                };
                code+='dpmu_set_io_pull(pinToFun['+dropdown_opt0+Fun+';\n';
            }else{//输出系列
                if(dropdown_opt1==0||dropdown_opt1==2){
                    code+='dpmu_set_io_open_drain(pinToFun['+dropdown_opt0+'],ENABLE);\n';
                }else if(dropdown_opt1==1||dropdown_opt1==3){
                    code+='dpmu_set_io_open_drain(pinToFun['+dropdown_opt0+'],DISABLE);\n';
                };
                if(dropdown_opt1==0||dropdown_opt1==2){//输出高
                    Fun=',1)';
                }else if(dropdown_opt1==1||dropdown_opt1==3){//输出低
                    Fun=',0)';
                };     
                code+='digitalWrite('+dropdown_opt0+Fun+';\n';
            };;
    return code;
};
Blockly.Arduino['lb_yu_yin_task_queue_send'] = function(block) {
    var value_pin0 = Blockly.Arduino.valueToCode(block, 'PIN0', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin1 = Blockly.Arduino.valueToCode(block, 'PIN1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint32_t  LB_TmpmsDat' + value_pin0 + ';'] = 'uint32_t  LB_TmpmsDat' + value_pin0 + ';'
    var code = 'LB_TmpmsDat' + value_pin0 + '=' + value_pin1 + ';\n' + 'xQueueSend(LB_ms' + value_pin0 + ',&LB_TmpmsDat' + value_pin0 + ',0);' + '\n';
    return code;
};
Blockly.Arduino['lb_yu_yin_task_boxa'] = function(block) {
    var value_pin0 = Blockly.Arduino.valueToCode(block, 'PIN0', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_op0 = block.getFieldValue('OP0');
    var statements_n0 = Blockly.Arduino.statementToCode(block, 'N0');
    var value_pin1 = Blockly.Arduino.valueToCode(block, 'PIN1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'QueueHandle_t LB_ms' + value_pin0 + '=' + 'NULL;'] = 'QueueHandle_t LB_ms' + value_pin0 + '=' + 'NULL;'
    Blockly.Arduino.definitions_['var_declare_' + 'void LB_TaskFun_' + value_pin0 + '_);\n'] = 'void LB_TaskFun_' + value_pin0 + '();\n'
    var TmpCode3=',"LB_TaskFun_' + value_pin0+'"';
        Blockly.Arduino.hardware_inits_['var_declare_' + 'void LB_TaskFunInit_' + value_pin0] ='LB_ms' + value_pin0 + 
            '=xQueueCreate(5,4);\n'+
            '  xTaskCreate('+'LB_TaskFun_' + value_pin0 +
            TmpCode3 +',512,NULL,4,NULL);'
    var code = '';
            var TmpCode='  ';
            var TmpCode2=''
            var TmpFunName='LB_ms' + value_pin0;
            if(dropdown_op0==0){
                TmpCode='  if(xQueueReceive('+TmpFunName+',&LB_Tmp_msData,0xffffffffUL)){\n';
                TmpCode2+='  }\n';
            }else if(dropdown_op0==1){
                TmpCode2+='\n'
            }
            
            Blockly.Arduino.definitions_['function_taskfun_' + 'void LB_TaskFun_' + value_pin0] = 'void LB_TaskFun_' + 
                value_pin0 + '(){\n' + 
                '  uint32_t LB_Tmp_msData;\n'+
                '  while(1){\n'+
                TmpCode + statements_n0 + TmpCode2+
                '  delay('+value_pin1+');\n'+ 
                '  }\n'+
                '  vTaskDelete(NULL);\n}';;
    return code;
};
Blockly.Arduino['lbm11_yuyinbobaoidjiudi'] = function(block) {
    var value_midhao = Blockly.Arduino.valueToCode(block, 'mIDHao', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_mdengdai = block.getFieldValue('mDengDai');
    var dropdown_mdaduan = block.getFieldValue('mDaDuan');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'mylib_LB_YuYinKu1A'] = '#include "' + 'mylib/LB_YuYinKu1A.h' + '"'
    var code = 'F11_BoBaoIDJiuDi0(' + value_midhao + dropdown_mdengdai + dropdown_mdaduan + '\n';
    return code;
};
Blockly.Arduino['lbm1a_yuyingongyongid_array'] = function(block) {
    var text_gname = block.getFieldValue('gname');
    var text_gbox = block.getFieldValue('gbox');
    var statements_codetxt = Blockly.Arduino.statementToCode(block, 'codetxt');
    // TODO: Assemble Arduino into code variable.
    text_gname='G1A_'+text_gname+'_List';
                Blockly.Arduino.definitions_['var_declare_' + text_gname] = 'uint32_t ' + 
                text_gname+'[]={' + text_gbox + '};//识别ID分组\n';
    var code = 'for(uint32_t i=0;i<sizeof(' + 
    text_gname + ')/4;i++){\n'+
    '  if(snid=='+text_gname+'[i]){\n'+
    statements_codetxt+
    '  break;}\n}' + '\n';
    return code;
};
Blockly.Arduino['lb_yu_yin_ciss_get'] = function(block) {
    var dropdown_n0 = block.getFieldValue('N0');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'LB_YU_YIN_CISS_EN 1'] = '#define ' + 'LB_YU_YIN_CISS_EN 1'
    Blockly.Arduino.definitions_['include_' + 'mylib_LB_YuYinKu1A'] = '#include "' + 'mylib/LB_YuYinKu1A.h' + '"'
    var code = dropdown_n0;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['lb_yu_yin_task_queue_receive'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'LB_Tmp_msData';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['lb_yu_yin_task_queue_receive_new'] = function(block) {
    var value_pin0 = Blockly.Arduino.valueToCode(block, 'PIN0', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin1 = Blockly.Arduino.valueToCode(block, 'PIN1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xQueueReceive(' + 'LB_ms' + value_pin0 + ',&' + value_pin1 + ',0)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
