Blockly.Arduino['read_time'] = function(block) {
    var dropdown_tim = block.getFieldValue('tim');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds1302'] = '#include "' + 'myLib/asr_ds1302.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SYSTEMTIME TIME_RTC;'] = 'SYSTEMTIME TIME_RTC;'
    var code = dropdown_tim;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds1302_read_rtc'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds1302'] = '#include "' + 'myLib/asr_ds1302.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SYSTEMTIME TIME_RTC;'] = 'SYSTEMTIME TIME_RTC;'
    var code = 'ds1302' + '.read_rtc(&TIME_RTC);' + '\n';
    return code;
};
Blockly.Arduino['ds1302_set_rtc_t'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_min = Blockly.Arduino.valueToCode(block, 'min', Blockly.Arduino.ORDER_ATOMIC);
    var value_sec = Blockly.Arduino.valueToCode(block, 'sec', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds1302'] = '#include "' + 'myLib/asr_ds1302.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SYSTEMTIME TIME_RTC;'] = 'SYSTEMTIME TIME_RTC;'
    var code = 'ds1302' + '.set_rtc(' + value_hour + ',' + value_min + ',' + value_sec + ');' + '\n';
    return code;
};
Blockly.Arduino['ds1302_set_rtc'] = function(block) {
    var value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_ATOMIC);
    var value_mon = Blockly.Arduino.valueToCode(block, 'mon', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    var value_week = Blockly.Arduino.valueToCode(block, 'week', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds1302'] = '#include "' + 'myLib/asr_ds1302.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SYSTEMTIME TIME_RTC;'] = 'SYSTEMTIME TIME_RTC;'
    var code = 'ds1302' + '.set_rtc(' + value_year + ',' + value_mon + ',' + value_day + ',' + value_week + ');' + '\n';
    return code;
};
Blockly.Arduino['ds1302_init'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_io = Blockly.Arduino.valueToCode(block, 'IO', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ds1302'] = '#include "' + 'myLib/asr_ds1302.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'SYSTEMTIME TIME_RTC;'] = 'SYSTEMTIME TIME_RTC;'
    Blockly.Arduino.definitions_['var_declare_' + 'DS1302' + ' ' + 'ds1302' + '_' + value_sck + '_' + value_rst + '_' + value_io + ''] = 'DS1302' + ' ' + 'ds1302' + '(' + value_sck + ',' + value_rst + ',' + value_io + ');'
    Blockly.Arduino.setups_['ds1302' + '_init'] = 'ds1302' + '.init();'
    return '';
};
