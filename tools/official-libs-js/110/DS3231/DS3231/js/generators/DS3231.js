Blockly.Arduino['ds3231_get_temperature'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    var code = 'ds3231_get_temperature()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_enable_interrupts_mode1'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    var code = 'ds3231_enable_interrupts_mode1('+ dropdown_state +');\n';
    return code;
};
Blockly.Arduino['ds3231_time'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '"' + value_hour + ':' + value_minute + ':' + value_second + '"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_get'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    Blockly.Arduino.definitions_['var_declare__mytime'] = 'struct DS3231_Time _mytime;';
    var code = '_mytime.'+dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_read_rtc'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    Blockly.Arduino.definitions_['var_declare__mytime'] = 'struct DS3231_Time _mytime;';
    var code = 'ds3231_read_rtc(&_mytime);\n';
    return code;
};
Blockly.Arduino['ds3231_write_rtc'] = function(block) {
    var value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_ATOMIC);
    var value_week = Blockly.Arduino.valueToCode(block, 'week', Blockly.Arduino.ORDER_ATOMIC);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    Blockly.Arduino.definitions_['var_declare__mytime'] = 'struct DS3231_Time _mytime;';
    value_date = value_date.replace(/\(/, '').replace(/\)/, '').replace(/"/, '_mytime.year = ').replace(/\//, ';\n_mytime.month = ').replace(/\//, ';\n_mytime.day = ').replace(/"/, ';\n');
    value_time = value_time.replace(/\(/, '').replace(/\)/, '').replace(/"/, '_mytime.hour = ').replace(/:/, ';\n_mytime.minute = ').replace(/:/, ';\n_mytime.second = ').replace(/"/, ';\n');
    value_w    = "_mytime.weekday = " + value_week + ";\n";
    var code = value_date + value_w + value_time + 'ds3231_write_rtc(&_mytime);\n';;
    return code;
};
Blockly.Arduino['ds3231_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
        var SCL_port = value_scl.slice(0, 2);
    var SCL_pin = 0x01 << value_scl.slice(3);
    if (SCL_pin < 0x10) {
      SCL_pin = "0x0" + SCL_pin.toString(16);
    } else {
      SCL_pin = "0x" + SCL_pin.toString(16);
    }
    var SDA_port = value_sda.slice(0, 2);
    var SDA_pin = 0x01 << value_sda.slice(3);
    if (SDA_pin < 0x10) {
      SDA_pin = "0x0" + SDA_pin.toString(16);
    } else {
      SDA_pin = "0x" + SDA_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + value_scl;
    Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + SCL_port + 'M1|=' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '开漏输出';
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + value_sda;
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
    Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '开漏输出';
Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    var code = 'ds3231_init();\n';
    return code;
};
Blockly.Arduino['ds3231_date'] = function(block) {
    var value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_ATOMIC);
    var value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '"' + value_year + '/' + value_month + '/' + value_day + '"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds3231_enable_interrupts_mode2'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    var code = 'ds3231_enable_interrupts_mode2('+ value_hour + ','+ value_minute + ',' + value_second +');\n';
    return code;
};
Blockly.Arduino['ds3231_disable_interrupts'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    var code = 'ds3231_disable_interrupts();\n';
    return code;
};
Blockly.Arduino['ds3231_clear_int_status'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    var code = 'ds3231_clear_interrupt();\n';
    return code;
};
Blockly.Arduino['ds3231_convert_temperature'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds3231_h'] = '#include "mylib/ds3231.h"'
    var code = 'ds3231_convert_temperature();\n';
    return code;
};
