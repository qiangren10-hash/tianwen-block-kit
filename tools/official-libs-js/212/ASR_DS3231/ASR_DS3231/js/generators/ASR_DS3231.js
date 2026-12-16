Blockly.Arduino['ds3231_get_temperature'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.get_temperature()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_enable_interrupts_mode1'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.enable_interrupts_mode1(' + dropdown_state + ');' + '\n';
    return code;
};
Blockly.Arduino['ds3231_time'] = function(block) {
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
Blockly.Arduino['ds3231_get'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.' + dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ssd1306_settextsize'] = function(block) {
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'ASC2_' + dropdown_size] = '#define ' + 'ASC2_' + dropdown_size;
    Blockly.Arduino.definitions_['include_ssd1306'] = '#include "myLib/asr_ssd1306.h"';
    var code = 'ssd1306.set_text_size('+dropdown_size+');\n';
    return code;
};
Blockly.Arduino['ds3231_read_rtc'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.read_rtc();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_write_rtc'] = function(block) {
    var value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_ATOMIC);
    var value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_ATOMIC);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_NONE);
    value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_NONE) || '1';
    value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_NONE);
    value_date = value_date.replace(/"/, 'ds3231.year = ').replace(/\//, ';\nds3231.month = ').replace(/\//, ';\nds3231.day = ').replace(/"/, ';\n');
    value_weekday = 'ds3231.weekday = ' + value_weekday + ';\n';
    value_time = value_time.replace(/"/, 'ds3231.hour = ').replace(/:/, ';\nds3231.minute = ').replace(/:/, ';\nds3231.second = ').replace(/"/, ';\n');
    var code = value_date + value_weekday + value_time + 'ds3231.write_rtc();   //RTC设置时间' + '\n';
    return code;
};
Blockly.Arduino['ds3231_hardiic_begin'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'DS3231 ds3231_' + value_addr + ''] = 'DS3231 ds3231(' + value_addr + ');'
    var code = 'ds3231.begin();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_date'] = function(block) {
    var value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_ATOMIC);
    var value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_NONE);
    value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_NONE);
    value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_NONE);
    var code = '"' + value_year + '/' + value_month + '/' + value_day + '"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_enable_interrupts_mode2'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.enable_interrupts_mode2(' + value_hour + ', ' + value_minute + ', ' + value_second + ');' + '\n';
    return code;
};
Blockly.Arduino['ds3231_disable_interrupts'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.disable_interrupts();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_clear_interrupt'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.clear_interrupt();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_convert_temperature'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    var code = 'ds3231.convert_temperature();' + '\n';
    return code;
};
Blockly.Arduino['ds3231_softiic_begin'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds3231'] = '#include "' + 'myLib/asr_ds3231.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'DS3231 ds3231_' + value_sda + '_ ' + value_scl + '_ ' + value_addr + ''] = 'DS3231 ds3231(' + value_sda + ', ' + value_scl + ', ' + value_addr + ');'
    var code = 'ds3231.begin();' + '\n';
    return code;
};
