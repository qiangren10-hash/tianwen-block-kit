Blockly.Arduino['asr_freertos_vtaskcreate'] = function(block) {
    var text_pxtaskcode = block.getFieldValue('pxTaskCode');
    var text_pcname = block.getFieldValue('pcName');
    var value_usstackdepth = Blockly.Arduino.valueToCode(block, 'usStackDepth', Blockly.Arduino.ORDER_ATOMIC);
    var value_uxpriotiry = Blockly.Arduino.valueToCode(block, 'uxPriotiry', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xTaskCreate(' + text_pxtaskcode + ', "' + text_pcname + '",' + value_usstackdepth + ',NULL,' + value_uxpriotiry + ',NULL);' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_vtaskdelete'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'vTaskDelete(NULL);' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xsemaphorecreatebinary'] = function(block) {
    var text_binarysemaphore = block.getFieldValue('BinarySemaphore');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'semphr'] = '#include "' + 'semphr.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SemaphoreHandle_t ' + text_binarysemaphore + ' = NULL;'] = 'SemaphoreHandle_t ' + text_binarysemaphore + ' = NULL;'
    var code = text_binarysemaphore + '= xSemaphoreCreateBinary();' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xsemaphoregive'] = function(block) {
    var text_binarysemaphore = block.getFieldValue('BinarySemaphore');
    // TODO: Assemble Arduino into code variable.
    var code = 'xSemaphoreGive(' + text_binarysemaphore + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xsemaphoretake'] = function(block) {
    var text_binarysemaphore = block.getFieldValue('BinarySemaphore');
    var value_xblocktime = Blockly.Arduino.valueToCode(block, 'xBlockTime', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xSemaphoreTake(' + text_binarysemaphore + ',(uint32_t)' + value_xblocktime + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xsemaphorecreatecounting'] = function(block) {
    var text_countsemaphore = block.getFieldValue('CountSemaphore');
    var value_uxmaxcount = Blockly.Arduino.valueToCode(block, 'uxMaxCount', Blockly.Arduino.ORDER_ATOMIC);
    var value_uxinitialcount = Blockly.Arduino.valueToCode(block, 'uxInitialCount', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'semphr'] = '#include "' + 'semphr.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SemaphoreHandle_t  ' + text_countsemaphore + ' = NULL;'] = 'SemaphoreHandle_t  ' + text_countsemaphore + ' = NULL;'
    var code = text_countsemaphore + ' = xSemaphoreCreateCounting(' + value_uxmaxcount + ',' + value_uxinitialcount + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_uxsemaphoregetcount'] = function(block) {
    var text_countsemaphore = block.getFieldValue('CountSemaphore');
    // TODO: Assemble Arduino into code variable.
    var code = 'uxSemaphoreGetCount(' + text_countsemaphore + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xsemaphorecreatemutex'] = function(block) {
    var text_mutexsemaphore = block.getFieldValue('MutexSemaphore');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'semphr'] = '#include "' + 'semphr.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SemaphoreHandle_t  ' + text_mutexsemaphore + ' = NULL;'] = 'SemaphoreHandle_t  ' + text_mutexsemaphore + ' = NULL;'
    var code = text_mutexsemaphore + ' = xSemaphoreCreateMutex();' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xsemaphorecreaterecursivemutex'] = function(block) {
    var text_recursivemutex = block.getFieldValue('RecursiveMutex');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'semphr'] = '#include "' + 'semphr.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SemaphoreHandle_t  ' + text_recursivemutex + ' = NULL;'] = 'SemaphoreHandle_t  ' + text_recursivemutex + ' = NULL;'
    var code = text_recursivemutex + ' = xSemaphoreCreateRecursiveMutex();' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xsemaphoretakerecursive'] = function(block) {
    var text_recursivemutex = block.getFieldValue('RecursiveMutex');
    var value_xblocktime = Blockly.Arduino.valueToCode(block, 'xBlockTime', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xSemaphoreTakeRecursive(' + text_recursivemutex + ',' + value_xblocktime + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xsemaphoregiverecursiv'] = function(block) {
    var text_recursivemutex = block.getFieldValue('RecursiveMutex');
    // TODO: Assemble Arduino into code variable.
    var code = 'xSemaphoreGiveRecursive(' + text_recursivemutex + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_pvportmalloc'] = function(block) {
    var value_xwantedsize = Blockly.Arduino.valueToCode(block, 'xWantedSize', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'pvPortMalloc(' + value_xwantedsize + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_vportfree'] = function(block) {
    var text_pv = block.getFieldValue('pv');
    // TODO: Assemble Arduino into code variable.
    var code = 'vPortFree(' + text_pv + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xqueuecreate'] = function(block) {
    var text_msg = block.getFieldValue('msg');
    var value_itemsize = Blockly.Arduino.valueToCode(block, 'ItemSize', Blockly.Arduino.ORDER_ATOMIC);
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'QueueHandle_t ' + text_msg + '=NULL;'] = 'QueueHandle_t ' + text_msg + '=NULL;'
    var code = text_msg + '=xQueueCreate(' + value_len + ',' + value_itemsize + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xqueuesend'] = function(block) {
    var text_msg = block.getFieldValue('msg');
    var variable_var = Blockly.Arduino.variableDB_.getName(block.getFieldValue('var'), Blockly.Variables.NAME_TYPE);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xQueueSend' + '(' + text_msg + ', &' + variable_var + ', ' + value_time + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xqueuesendfromisr'] = function(block) {
    var text_msg = block.getFieldValue('msg');
    var variable_var = Blockly.Arduino.variableDB_.getName(block.getFieldValue('var'), Blockly.Variables.NAME_TYPE);
    var value_woken = Blockly.Arduino.valueToCode(block, 'woken', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xQueueSendFromISR' + '(' + text_msg + ', &' + variable_var + ', ' + value_woken + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xtimercb'] = function(block) {
    var dropdown_timex = block.getFieldValue('timex');
    var statements_timer_cb = Blockly.Arduino.statementToCode(block, 'timer_cb');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "void stimer_"+dropdown_timex+"_TimerHandle_t xTimer){\n"+statements_timer_cb+"}\n"] = "void stimer_"+dropdown_timex+"(TimerHandle_t xTimer){\n"+statements_timer_cb+"}\n"
    return null;
};
Blockly.Arduino['asr_freertos_xtimerstart'] = function(block) {
    var dropdown_timex = block.getFieldValue('timex');
    // TODO: Assemble Arduino into code variable.
    var code = 'xTimerStart(softtimer_' + dropdown_timex + ',0);' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xtimerstop'] = function(block) {
    var dropdown_timex = block.getFieldValue('timex');
    // TODO: Assemble Arduino into code variable.
    var code = 'xTimerStop(softtimer_' + dropdown_timex + ',0)' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_critical'] = function(block) {
    var statements_fun = Blockly.Arduino.statementToCode(block, 'fun');
    // TODO: Assemble Arduino into code variable.
    var code = 'taskENTER_CRITICAL();\n' + statements_fun + '\ntaskEXIT_CRITICAL();' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xeventgroupcreate'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'event_groups'] = '#include "' + 'event_groups.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'EventGroupHandle_t ' + text_xeventgroup + ' =  NULL;'] = 'EventGroupHandle_t ' + text_xeventgroup + ' =  NULL;'
    var code = text_xeventgroup + ' =  xEventGroupCreate();' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xeventgroupclearbits'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    var dropdown_bit = block.getFieldValue('bit');
    // TODO: Assemble Arduino into code variable.
    var code = 'xEventGroupClearBits(' + text_xeventgroup + ',' + dropdown_bit + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xeventgroupsetbits'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    var dropdown_bit = block.getFieldValue('bit');
    // TODO: Assemble Arduino into code variable.
    var code = 'xEventGroupSetBits' + '(' + text_xeventgroup + ',' + dropdown_bit + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xeventgroupsetbitsfromisr'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    var dropdown_bit = block.getFieldValue('bit');
    var variable_var = Blockly.Arduino.variableDB_.getName(block.getFieldValue('var'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = 'xEventGroupSetBitsFromISR' + '(' + text_xeventgroup + ',' + dropdown_bit + ',&' + variable_var + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xeventgroupgetbits'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    // TODO: Assemble Arduino into code variable.
    var code = 'xEventGroupGetBits(' + text_xeventgroup + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xsemaphoregivefromisr'] = function(block) {
    var text_binarysemaphore = block.getFieldValue('BinarySemaphore');
    var variable_var = Blockly.Arduino.variableDB_.getName(block.getFieldValue('var'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = 'xSemaphoreGiveFromISR(' + text_binarysemaphore + ',&' + variable_var + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xsemaphoretakefromisr'] = function(block) {
    var text_binarysemaphore = block.getFieldValue('BinarySemaphore');
    var variable_var = Blockly.Arduino.variableDB_.getName(block.getFieldValue('var'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = 'xSemaphoreTakeFromISR(' + text_binarysemaphore + ',&' + variable_var + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xeventgroupclearbitsfromisr'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    var dropdown_bit = block.getFieldValue('bit');
    // TODO: Assemble Arduino into code variable.
    var code = 'xEventGroupClearBitsFromISR(' + text_xeventgroup + ',' + dropdown_bit + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xeventgroupgetbitsfromisr'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    // TODO: Assemble Arduino into code variable.
    var code = 'xEventGroupGetBitsFromISR(' + text_xeventgroup + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xeventgroupwaitbits'] = function(block) {
    var text_xeventgroup = block.getFieldValue('xEventGroup');
    var value_bit = Blockly.Arduino.valueToCode(block, 'bit', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_clr = block.getFieldValue('clr');
    var dropdown_waitforall = block.getFieldValue('waitforall');
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xEventGroupWaitBits(' + text_xeventgroup + ',' + value_bit + ',' + dropdown_clr + ',' + dropdown_waitforall + ',' + value_time + ');';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_xqueuereceive'] = function(block) {
    var text_msg = block.getFieldValue('msg');
    var variable_var = Blockly.Arduino.variableDB_.getName(block.getFieldValue('var'), Blockly.Variables.NAME_TYPE);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'xQueueReceive' + '(' + text_msg + ', &' + variable_var + ', ' + value_time + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_vtaskcreate2'] = function(block) {
    var text_pxtaskcode = block.getFieldValue('pxTaskCode');
    var text_pcname = block.getFieldValue('pcName');
    var text_pchandle = block.getFieldValue('pcHandle');
    var value_usstackdepth = Blockly.Arduino.valueToCode(block, 'usStackDepth', Blockly.Arduino.ORDER_ATOMIC);
    var value_uxpriotiry = Blockly.Arduino.valueToCode(block, 'uxPriotiry', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'static TaskHandle_t ' + text_pchandle + ' = NULL;  __创建任务句柄'] = 'static TaskHandle_t ' + text_pchandle + ' = NULL;  //创建任务句柄'
    var code = 'xTaskCreate(' + text_pxtaskcode + ', "' + text_pcname + '",' + value_usstackdepth + ',NULL,' + value_uxpriotiry + ',(TaskHandle_t *)' + text_pchandle + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_vtaskdelete2'] = function(block) {
    var text_pchandle = block.getFieldValue('pcHandle');
    // TODO: Assemble Arduino into code variable.
    var code = 'vTaskDelete(' + text_pchandle + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_xtimercreate'] = function(block) {
    var dropdown_timex = block.getFieldValue('timex');
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    value_time  = parseInt(value_time /2);
    if(value_time<=1)value_time=1;
    Blockly.Arduino.definitions_['var_declare_' + "TimerHandle_t softtimer_"+dropdown_timex+"=NULL;"] = "TimerHandle_t softtimer_"+dropdown_timex+"=NULL;"
    var code = 'softtimer_' + dropdown_timex + '=xTimerCreate("stimer_' + dropdown_timex + '",' + value_time + ',' + dropdown_type + ',0,stimer_' + dropdown_timex + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_taskfun'] = function(block) {
    var text_app = block.getFieldValue('app');
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void ' + text_app + ''] = 'void ' + text_app + '();'
    Blockly.Arduino.definitions_['function_taskfun_'+text_app] = 'void ' + text_app + '(){\n' + statements_name  + '}\n';
    return null;
};
Blockly.Arduino['asr_freertos_vportmaxdelay'] = function(block) {
    var dropdown_delay = block.getFieldValue('delay');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_delay;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_freertos_vtasksuspend'] = function(block) {
    var text_task = block.getFieldValue('task');
    // TODO: Assemble Arduino into code variable.
    var code = 'vTaskSuspend(' + text_task + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_freertos_vtaskresume'] = function(block) {
    var text_task = block.getFieldValue('task');
    // TODO: Assemble Arduino into code variable.
    var code = 'vTaskResume(' + text_task + ');' + '\n';
    return code;
};
Blockly.Arduino['espwifi_checkmessage'] = function(block) {
    var dropdown_port = block.getFieldValue('port');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ESP_WIFI'] = '#include "' + 'myLib/ESP_WIFI.h' + '"'
    var code = 'wifi_' + dropdown_port + '.checkMessage()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
