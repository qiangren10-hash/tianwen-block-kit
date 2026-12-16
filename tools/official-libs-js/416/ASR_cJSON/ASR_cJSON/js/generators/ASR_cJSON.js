Blockly.Arduino['asr_cjson_createobject'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/cJSON'] = '#include "' + 'myLib/cJSON.h' + '"'
    var code = 'cJSON *' + text_obj + '=cJSON_CreateObject();//创建一个对象' + '\n';
    return code;
};
Blockly.Arduino['asr_cjson_addstringtoobject'] = function(block) {
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_AddStringToObject(" + text_obj + "," + value_key + "," + value_value + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_addnumbertoobject'] = function(block) {
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_AddNumberToObject(" + text_obj + "," + value_key + "," + value_value + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_createarray'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON *" + text_obj + "=cJSON_CreateArray();//创建一个数组" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_createintarray'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON *" + text_obj + "=cJSON_CreateIntArray(" + text_buf + "," + value_length + ");//创建一个整型数组" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_createdoublearray'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON *" + text_obj + "=cJSON_CreateDoubleArray(" + text_buf + "," + value_length + ");//创建一个双浮点型数组" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_additemtoobject'] = function(block) {
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    var text_obj1 = block.getFieldValue('obj1');
    var text_obj2 = block.getFieldValue('obj2');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_AddItemToObject(" + text_obj2 + "," + value_key + "," + text_obj1 + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_additemtoarray'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    var text_arr = block.getFieldValue('arr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_AddItemToArray(" + text_arr + "," + text_obj + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_addtruetoobject'] = function(block) {
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_AddTrueToObject(" + text_obj + "," + value_key + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_addfalsetoobject'] = function(block) {
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_AddFalseToObject(" + text_obj + "," + value_key + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_print'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_Print(" + text_obj + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_cjson_parse'] = function(block) {
    var text_str = block.getFieldValue('str');
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON *" + text_obj + "=cJSON_Parse(" + text_str + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_parse_result'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "(" + text_obj + "!=NULL" + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_cjson_getobjectitem_data'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    var dropdown_behavior = block.getFieldValue('behavior');
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_GetObjectItem(" + text_obj + "," + value_key + ")->" + dropdown_behavior;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_cjson_getobjectitem_obj'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    var text_new_obj = block.getFieldValue('new_obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON *" + text_new_obj + "=cJSON_GetObjectItem(" + text_obj + "," + value_key + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_cjson_getarraysize'] = function(block) {
    var text_arr_obj = block.getFieldValue('arr_obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_GetArraySize(" + text_arr_obj + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_cjson_getarrayitem'] = function(block) {
    var text_arr_obj = block.getFieldValue('arr_obj');
    var dropdown_behavior = block.getFieldValue('behavior');
    var value_key = Blockly.Arduino.valueToCode(block, 'key', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/cJSON.h"] = '#include "' + "myLib/cJSON.h" + '"'
    var code = "cJSON_GetArrayItem(" + text_arr_obj + "," + value_key + ")->" + dropdown_behavior;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['asr_cjson_delete'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/cJSON'] = '#include "' + 'myLib/cJSON.h' + '"'
    var code = 'cJSON_Delete(' + text_obj + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_cjson_get'] = function(block) {
    var text_obj = block.getFieldValue('obj');
    var dropdown_behavior = block.getFieldValue('behavior');
    var text_new_obj = block.getFieldValue('new_obj');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib/cJSON'] = '#include "' + 'myLib/cJSON.h' + '"'
    var code = 'cJSON *' + text_new_obj + '=' + text_obj + '->' + dropdown_behavior + ';' + '\n';
    return code;
};
Blockly.Arduino['asr_cjson_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_cJSON'] = '#include "' + 'myLib/cJSON.h' + '"'
    var code = 'cJSON_Hooks cJSON_mem;\n' + 'cJSON_mem.malloc_fn = pvPortMalloc;\n' + 'cJSON_mem.free_fn = vPortFree;\n' + 'cJSON_InitHooks(&cJSON_mem);' + '\n';
    return code;
};
