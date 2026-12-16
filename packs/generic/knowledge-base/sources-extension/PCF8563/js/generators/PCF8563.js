Blockly.Arduino['pcf8563_get_alarm_flag'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_PCF8563'] = '#include "' + 'myLib/CH32V_PCF8563.h' + '"'
    var code = 'pcf8563.alarmActive()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pcf8563_set_time'] = function(block) {
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_NONE);
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"' 
    value_time = value_time.replace(/"/, ' ').replace(/:/, ',').replace(/:/, ',').replace(/"/, '');
    var code = 'pcf8563.setTime('+value_time+');\n';
    return code;
    return '';
};
Blockly.Arduino['pcf8563_time'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_NONE);
    value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_NONE);
    value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_NONE);
    var code = '"' + value_hour + ':' + value_minute + ':' + value_second + '"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pcf8563_read'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.get'+dropdown_state+'()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pcf8563_get_date_time'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.getDateTime();\n';
    return code;
};
Blockly.Arduino['pcf8563_set_date_time'] = function(block) {
    var value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_ATOMIC);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_NONE);
    value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_NONE);
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"' 
    value_date = value_date.replace(/"/, '').replace(/\//, ',').replace(/\//, ',').replace(/\//, ',').replace(/"/, ',');
    value_time = value_time.replace(/"/, ' ').replace(/:/, ',').replace(/:/, ',').replace(/"/, '');
    var code = 'pcf8563.setDateTime('+value_date+value_time+');\n';
    return code;
};
Blockly.Arduino['pcf8563_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    Blockly.Arduino.definitions_['include_pcf8563_calss'] = 'PCF8563 pcf8563('+value_sda+','+value_scl+');'
    var code = 'pcf8563.begin();\n';
    return code;
};
Blockly.Arduino['pcf8563_date'] = function(block) {
    var value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_ATOMIC);
    var value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    var value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_NONE);
    value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_NONE);
    value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_NONE);
    value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_NONE);
    var code = '"' + value_year + '/' + value_month + '/' + value_day + '/'+ value_weekday +'"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pcf8563_set_alarm'] = function(block) {
    var value_min = Blockly.Arduino.valueToCode(block, 'min', Blockly.Arduino.ORDER_ATOMIC);
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    var value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_NONE);
    value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_NONE);
    value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_NONE);
    value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_NONE);
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.setAlarm('+ value_min + ','+ value_hour + ',' + value_day+','+value_weekday+');\n';
    return code;
};
Blockly.Arduino['pcf8563_clear_alarm'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.clearAlarm();\n';
    return code;
};
Blockly.Arduino['pcf8563_set_timer'] = function(block) {
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_frequency = block.getFieldValue('frequency');
    var dropdown_is_pulsed = block.getFieldValue('is_pulsed');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.setTimer('+ value_value + ','+ dropdown_frequency + ',' + dropdown_is_pulsed +');\n';
    return code;
};
Blockly.Arduino['pcf8563_clear_timer'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.clearTimer();\n';
    return code;
};
Blockly.Arduino['pcf8563_set_square_wave'] = function(block) {
    var dropdown_fre = block.getFieldValue('fre');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.setSquareWave('+dropdown_fre+');\n';
    return code;
};
Blockly.Arduino['pcf8563_get_alarm'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/CH32V_PCF8563.h"'
    var code = 'pcf8563.getAlarm'+dropdown_state+'()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
