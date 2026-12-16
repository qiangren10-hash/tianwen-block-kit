Blockly.Arduino['ds1302_time'] = function(block) {
    var value_hour = Blockly.Arduino.valueToCode(block, 'hour', Blockly.Arduino.ORDER_ATOMIC);
    var value_minute = Blockly.Arduino.valueToCode(block, 'minute', Blockly.Arduino.ORDER_ATOMIC);
    var value_second = Blockly.Arduino.valueToCode(block, 'second', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '"' + value_hour + ':' + value_minute + ':' + value_second + '"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds1302_get'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds1302_h'] = '#include "mylib/DS1302.h"'
    Blockly.Arduino.definitions_['var_declare1302_mytime'] = 'struct DS1302_Time DS1302_mytime;';
    var code = 'DS1302_mytime.'+dropdown_state;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds1302_read_rtc'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds1302_h'] = '#include "mylib/DS1302.h"'
      Blockly.Arduino.definitions_['var_declare1302_mytime'] = 'struct DS1302_Time DS1302_mytime;';
    var code = 'ds1302_read_time(&DS1302_mytime);\n';
    return code;
};
Blockly.Arduino['ds1302_dwrite_rtc'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_zhi = Blockly.Arduino.valueToCode(block, 'zhi', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds1302_h'] = '#include "mylib/DS1302.h"';
    Blockly.Arduino.definitions_['var_declare1302_mytime'] = 'struct DS1302_Time DS1302_mytime;';
    var v = String(value_zhi === undefined || value_zhi === null ? '' : value_zhi).replace(/^\s+|\s+$/g, '');
    if (/^\d+$/.test(v)) v = String(parseInt(v, 10));   // G1：08/09 -> 8/9
    if (!v) return '/* DS1302: 未填写要修改的值，本次不写时钟 */\n';
    return 'ds1302_read_time(&DS1302_mytime);\n'
        + 'DS1302_mytime.' + dropdown_name + ' = ' + v + ';\n'
        + 'ds1302_write_time(&DS1302_mytime);\n';
};
Blockly.Arduino['ds1302_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_io = Blockly.Arduino.valueToCode(block, 'IO', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var number_shi = block.getFieldValue('shi');
    // TODO: Assemble Arduino into code variable.
    var SCL_port = value_scl.slice(0, 2);
        var SCL_pin = 0x01 << value_scl.slice(3);
        if (SCL_pin < 0x10) {
          SCL_pin = "0x0" + SCL_pin.toString(16);
        } else {
          SCL_pin = "0x" + SCL_pin.toString(16);
        }
        var IO_port = value_io.slice(0, 2);
        var IO_pin = 0x01 << value_io.slice(3);
        if (IO_pin < 0x10) {
          IO_pin = "0x0" + IO_pin.toString(16);
        } else {
          IO_pin = "0x" + IO_pin.toString(16);
        }
        var RST_port = value_rst.slice(0, 2);
        var RST_pin = 0x01 << value_rst.slice(3);
        if (RST_pin < 0x10) {
          RST_pin = "0x0" + RST_pin.toString(16);
        } else {
          RST_pin = "0x" + RST_pin.toString(16);
        }
        Blockly.Arduino.definitions_['define_ds1302_RST'] = '#define ds1302_RST ' + value_rst;
        Blockly.Arduino.definitions_['define_ds1302_RST_OUT'] = '#define ds1302_RST_OUT {' + RST_port + 'M1&=~' + RST_pin + ';' + RST_port + 'M0&=~' + RST_pin + ';}//' + value_rst + '双向IO口';
        Blockly.Arduino.definitions_['define_ds1302_SCL'] = '#define ds1302_SCL ' + value_scl;
        Blockly.Arduino.definitions_['define_ds1302_SCL_OUT'] = '#define ds1302_SCL_OUT {' + SCL_port + 'M1&=~' + SCL_pin + ';' + SCL_port + 'M0&=~' + SCL_pin + ';}//' + value_scl + '双向IO口';
        Blockly.Arduino.definitions_['define_ds1302_IO'] = '#define ds1302_IO ' + value_io;
        Blockly.Arduino.definitions_['define_ds1302_IO_OUT'] = '#define ds1302_IO_OUT {' + IO_port + 'M1&=~' + IO_pin + ';' + IO_port + 'M0&=~' + IO_pin + ';}//' + value_io + '双向IO口';
      Blockly.Arduino.definitions_['var_declare1302_mytime'] = 'struct DS1302_Time DS1302_mytime;';
    Blockly.Arduino.definitions_['define_ds1302_yanshi'] = '#define ds1302_yanshi ' + number_shi;
    Blockly.Arduino.definitions_['include_ds1302_h'] = '#include "mylib/DS1302.h"'
    var code = 'ds1302_init();\n';
    return code;
};
Blockly.Arduino['ds1302_date'] = function(block) {
    var value_year = Blockly.Arduino.valueToCode(block, 'year', Blockly.Arduino.ORDER_ATOMIC);
    var value_month = Blockly.Arduino.valueToCode(block, 'month', Blockly.Arduino.ORDER_ATOMIC);
    var value_day = Blockly.Arduino.valueToCode(block, 'day', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '"' + value_year + '/' + value_month + '/' + value_day + '"';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ds1302_charger'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_ds1302_h'] = '#include "mylib/DS1302.h"'
    var code = 'ds1302_charger(' +dropdown_name+ ');\n';
    return code;
};
Blockly.Arduino['ds1302_write_rtc'] = function(block) {
    var value_date = Blockly.Arduino.valueToCode(block, 'date', Blockly.Arduino.ORDER_ATOMIC);
    var value_time = Blockly.Arduino.valueToCode(block, 'time', Blockly.Arduino.ORDER_ATOMIC);
    Blockly.Arduino.definitions_['include_ds1302_h'] = '#include "mylib/DS1302.h"';
    Blockly.Arduino.definitions_['var_declare1302_mytime'] = 'struct DS1302_Time DS1302_mytime;';
    // G1：08/09 在 C 里是非法八进制，纯数字字面量统一去前导零
    var dec = function (s, dflt) {
        s = String(s === undefined || s === null ? '' : s).replace(/^\s+|\s+$/g, '');
        return /^\d+$/.test(s) ? String(parseInt(s, 10)) : String(dflt);
    };
    var dm = /^"([^"]*)"$/.exec(value_date);   // 日期组合块与文本框都输出带引号常量
    var tm = /^"([^"]*)"$/.exec(value_time);
    var code = '';
    if (dm && tm) {
        // 两侧都是常量：年月日时分秒全在生成期拆好，单片机只做一次结构体写入
        var p = dm[1].split(/[\/\-]/);          // 兼容 2026/11/13 与 2020-01-15
        var q = tm[1].split(/[\.:]/);            // 兼容 12:34:56 与 12.34.56
        code += 'DS1302_mytime.year = ' + dec(p[0], 2000) + ';\n'
              + 'DS1302_mytime.month = ' + dec(p[1], 1) + ';\n'
              + 'DS1302_mytime.day = ' + dec(p[2], 1) + ';\n'
              + 'DS1302_mytime.hour = ' + dec(q[0], 0) + ';\n'
              + 'DS1302_mytime.minute = ' + dec(q[1], 0) + ';\n'
              + 'DS1302_mytime.second = ' + dec(q[2], 0) + ';\n'
              + 'ds1302_write_time(&DS1302_mytime);\n';
    } else if (dm) {
        // 日期是常量：年月日在生成期算好，只把时间文本交给单片机
        var pd = dm[1].split(/[\/\-]/);
        code += 'ds1302_set_date_num_time_str(' + dec(pd[0], 2000) + ', '
              + dec(pd[1], 1) + ', ' + dec(pd[2], 1) + ', ' + (value_time || '0') + ');\n';
    } else if (tm) {
        // 时间是常量：时分秒在生成期算好，只把日期文本交给单片机
        var qt = tm[1].split(/[\.:]/);
        code += 'ds1302_set_date_str_time_num(' + (value_date || '0') + ', '
              + dec(qt[0], 0) + ', ' + dec(qt[1], 0) + ', ' + dec(qt[2], 0) + ');\n';
    } else if (value_date || value_time) {
        // 两侧都是变量/表达式：只能运行期解析，空的一侧传 0 表示沿用读回值
        code += 'ds1302_set_datetime(' + (value_date || '0') + ', ' + (value_time || '0') + ');\n';
    } else {
        code += '/* DS1302: 未连接日期与时间，本次不写时钟 */\n';
    }
    return code;
};
