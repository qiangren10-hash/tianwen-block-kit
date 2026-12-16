Blockly.Arduino['pcf8563_time'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '"' + value_hour + ':' + value_minute + ':' + value_second + '"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pcf8563_read'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_get_'+dropdown_state+'()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['pcf8563_get_date_time'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_get_date_time();\n';
    return code;
};
Blockly.Arduino['pcf8563_set_date_time'] = function(block) {
    var value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_ATOMIC);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"' 
value_date = value_date.replace(/\(/, '').replace(/\)/, '').replace(/"/, '').replace(/\//, ',').replace(/\//, ',').replace(/\//, ',').replace(/"/, ',');
value_time = value_time.replace(/\(/, '').replace(/\)/, '').replace(/"/, ' ').replace(/:/, ',').replace(/:/, ',').replace(/"/, '');
var code = 'pcf8563_set_date_time('+value_date+value_time+');\n';
return code;
    return '';
};
Blockly.Arduino['pcf8563_init1'] = function(block) {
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
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_init();\n';
    return code;
};
Blockly.Arduino['pcf8563_date'] = function(block) {
    var value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_ATOMIC);
    var value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    var value_weekday = Blockly.Arduino.valueToCode(block, 'weekday', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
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
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_set_alarm('+ value_min + ','+ value_hour + ',' + value_day+','+value_weekday+');\n';
    return code;
};
Blockly.Arduino['pcf8563_clear_alarm'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_clear_alarm();\n';
    return code;
};
Blockly.Arduino['pcf8563_set_timer'] = function(block) {
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_fre = block.getFieldValue('fre');
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_set_timer('+ value_value + ','+ dropdown_fre + ',' + dropdown_mode +');\n';
    return code;
};
Blockly.Arduino['pcf8563_clear_timer'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_clear_timer();\n';
    return code;
};
Blockly.Arduino['pcf8563_set_square_wave'] = function(block) {
    var dropdown_fre = block.getFieldValue('fre');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_pcf8563_h'] = '#include "myLib/pcf8563.h"'
    var code = 'pcf8563_set_square_wave('+dropdown_fre+');\n';
    return code;
};
