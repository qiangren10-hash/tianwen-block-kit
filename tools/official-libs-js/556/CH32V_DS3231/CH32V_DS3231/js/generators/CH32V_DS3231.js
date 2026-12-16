Blockly.Arduino['ds3231_get_temperature'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.get_temperature()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_enable_interrupts_mode1'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.enable_interrupts_mode1(' + dropdown_state + ');' + '\n';
    return code;
};
Blockly.Arduino['ds3231_time'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "\"" + value_hour + ":" + value_minute + ":" + value_second + "\"";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_get'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.' + dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_set'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = '_mytime.weekday = ' + value_num + ';' + '\n';
    return code;
};
Blockly.Arduino['ds3231_read_rtc'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.read_rtc();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_write_rtc'] = function(block) {
    var value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_ATOMIC);
    var value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_ATOMIC);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_ATOMIC) || '1';
    value_date = value_date.replace(/\(/, '').replace(/\)/, '').replace(/"/, 'ds3231.year = ').replace(/\//, ';\nds3231.month = ').replace(/\//, ';\nds3231.day = ').replace(/"/, ';\n');
    value_weekday = 'ds3231.weekday = ' + value_weekday + ';\n';
    value_time = value_time.replace(/\(/, '').replace(/\)/, '').replace(/"/, 'ds3231.hour = ').replace(/:/, ';\nds3231.minute = ').replace(/:/, ';\nds3231.second = ').replace(/"/, ';\n');
    var code = value_date + value_weekday + value_time + 'ds3231.write_rtc();   //RTC设置时间' + '\n';
    return code;
};
Blockly.Arduino['ds3231_hardiic_begin'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'USE_HARDIIC'] = '#define ' + 'USE_HARDIIC'
    Blockly.Arduino.definitions_['var_declare_' + 'DS3231 ds3231_0X68' + ''] = 'DS3231 ds3231(0X68' + ');'
    var code = 'ds3231.begin();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_date'] = function(block) {
    var value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_ATOMIC);
    var value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "\"" + value_year + "/" + value_month + "/" + value_day + "\"";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_enable_interrupts_mode2'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.enable_interrupts_mode2(' + value_hour + ', ' + value_minute + ', ' + value_second + ');' + '\n';
    return code;
};
Blockly.Arduino['ds3231_disable_interrupts'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.disable_interrupts();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_clear_interrupt'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.clear_interrupt();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_convert_temperature'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    var code = 'ds3231.convert_temperature();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_softiic_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_ds3231'] = '#include "' + 'myLib/ds3231.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'DS3231 ds3231_' + value_sda + '_ ' + value_scl + ''] = 'DS3231 ds3231(' + value_sda + ', ' + value_scl + ');'
    var code = 'ds3231.begin();' + '\n';
    return code;
};
