Blockly.Arduino['define_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_ms = block.getFieldValue('MS');
    var text_yj = block.getFieldValue('YJ');
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['block_define_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var text_ms = block.getFieldValue('MS');
    var text_yj = block.getFieldValue('YJ');
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['include_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_kum = block.getFieldValue('KUM');
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['block_include_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var text_kum = block.getFieldValue('KUM');
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['include_sys_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_kum = block.getFieldValue('KUM');
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['block_include_sys_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var text_kum = block.getFieldValue('KUM');
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['io_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var text_yj = block.getFieldValue('YJ');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var checkbox_dy = block.getFieldValue('DY') == 'TRUE';
    var text_ms = block.getFieldValue('MS');
    var dropdown_io = block.getFieldValue('IO');
    var checkbox_zx = block.getFieldValue('ZX') == 'TRUE';
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['quanju_int'] = function(block) {
    var checkbox_rj = block.getFieldValue('RJ') == 'TRUE';
    var text_azb = block.getFieldValue('AZB');
    var checkbox_dq = block.getFieldValue('DQ') == 'TRUE';
    var text_gcb = block.getFieldValue('GCB');
    var statements_qh = Blockly.Arduino.statementToCode(block, 'QH');
    // TODO: Assemble Arduino into code variable.
    // 遍历 QH 语句槽中的子块
        var child = block.getInputTargetBlock('QH');
        while (child) {
            if (child.type === 'include_int') {
                    // 提取 include_int 的字段值，生成 #include 语句
                    var text_kum = child.getFieldValue('KUM');
                    var text_zs = child.getFieldValue('ZS');
                    var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                    if(checkbox_dy) {
                        Blockly.Arduino.definitions_['include_h_' + text_kum] = '#include "' + text_kum + '.h" //' + text_zs;
                    }
                } else if (child.type === 'include_sys_int') {
                    // 提取 include_sys_int 的字段值，生成 #include 语句
                    var text_kum = child.getFieldValue('KUM');
                    var text_zs = child.getFieldValue('ZS');
                    var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                    if(checkbox_dy) {
                        Blockly.Arduino.definitions_['include_sys_' + text_kum] = '#include <' + text_kum + '.h> //' + text_zs;
                    }
                } else if (child.type === 'block_include_int') {
                    // 提取 block_include_int 的字段值，生成 #include 语句（不带复选框）
                    var text_kum = child.getFieldValue('KUM');
                    var text_zs = child.getFieldValue('ZS');
                    Blockly.Arduino.definitions_['include_h_' + text_kum] = '#include "' + text_kum + '.h" //' + text_zs;
                } else if (child.type === 'block_include_sys_int') {
                    // 提取 block_include_sys_int 的字段值，生成 #include 语句（不带复选框）
                    var text_kum = child.getFieldValue('KUM');
                    var text_zs = child.getFieldValue('ZS');
                    Blockly.Arduino.definitions_['include_sys_' + text_kum] = '#include <' + text_kum + '.h> //' + text_zs;
                } else if (child.type === 'define_int') {
                    // 提取 define_int 的字段值，生成 #define 语句（带复选框）
                    var text_ms = child.getFieldValue('MS');
                    var text_yj = child.getFieldValue('YJ');
                    var text_zs = child.getFieldValue('ZS');
                    var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                    if(checkbox_dy) {
                        Blockly.Arduino.definitions_['define_' + text_ms] = '#define ' + text_ms + ' ' + text_yj + ' //' + text_zs;
                    }
                } else if (child.type === 'block_define_int') {
                    // 提取 block_define_int 的字段值，生成 #define 语句（不带复选框）
                    var text_ms = child.getFieldValue('MS');
                    var text_yj = child.getFieldValue('YJ');
                    var text_zs = child.getFieldValue('ZS');
                    Blockly.Arduino.definitions_['define_' + text_ms] = '#define ' + text_ms + ' ' + text_yj + ' //' + text_zs;
                } else if (child.type === 'io_int') {
                    // 提取 io_int 的字段值，生成 #define 引脚定义和模式初始化
                    var text_yj = child.getFieldValue('YJ');
                    var value_pin = Blockly.Arduino.valueToCode(child, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
                    var text_zs = child.getFieldValue('ZS');
                    var checkbox_dy = child.getFieldValue('DY') == 'TRUE';
                    var text_ms = child.getFieldValue('MS');
                    var dropdown_io = child.getFieldValue('IO');
                    var checkbox_zx = child.getFieldValue('ZX') == 'TRUE';
                    if(checkbox_dy) {
                        Blockly.Arduino.definitions_['define_' + text_yj] = '#define ' + text_yj + ' ' + value_pin + ' //' + text_zs;
                        var value_pin_mode = dropdown_io.slice(5, 19);
                        var value_pin_port = value_pin.slice(0, 2);
                        var value_pin_pin = 0x01 << value_pin.slice(3);
                        if (value_pin_pin < 0x10) {
                            value_pin_pin = '0x0' + value_pin_pin.toString(16);
                        } else {
                            value_pin_pin = '0x' + value_pin_pin.toString(16);
                        }
                        value_pin_mode = value_pin_mode.replace(/\(/, '').replace(/\)/, '').replace(/\//, ' {' + value_pin_port).replace(/\//, value_pin_pin + ';').replace(/\//, value_pin_port).replace(/\//, value_pin_pin + ';} //');
                        Blockly.Arduino.definitions_['define_' + text_ms] = '#define ' + text_ms + value_pin_mode + value_pin + dropdown_io.slice(0, 5);
                        if(checkbox_zx) {
                            Blockly.Arduino.setups_[text_ms] = text_ms + ';//执行 ' + value_pin + ' 引脚为' + dropdown_io.slice(0, 5) + '模式';
                        }
                    }
                }
                child = child.getNextBlock(); // 继续遍历下一个兄弟块
            }
    if(checkbox_rj)
            {
                Blockly.Arduino.definitions_['include_h'+text_azb] = '#include <'+text_azb+'.h>';
            }
        if(checkbox_dq)
            {
                Blockly.Arduino.definitions_['include_h'+text_gcb] = '#include "'+text_gcb+'.h"';
            }
    return null;
};
Blockly.Arduino['for_int'] = function(block) {
    var value_yu = Blockly.Arduino.valueToCode(block, 'yu', Blockly.Arduino.ORDER_ATOMIC);
    var value_jun = Blockly.Arduino.valueToCode(block, 'jun', Blockly.Arduino.ORDER_ATOMIC);
    var value_wei = Blockly.Arduino.valueToCode(block, 'wei', Blockly.Arduino.ORDER_ATOMIC);
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'for (' + value_yu + ';' + value_jun + ';' + value_wei + ') {' + "\n" + statements_name + '}' + '\n';
    return code;
};
Blockly.Arduino['static_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var dropdown_msm = block.getFieldValue('MSM');
    var dropdown_jc = block.getFieldValue('JC');
    var variable_bl = Blockly.Arduino.variableDB_.getName(block.getFieldValue('BL'), Blockly.Variables.NAME_TYPE);
    var value_yu = Blockly.Arduino.valueToCode(block, 'yu', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_sz = block.getFieldValue('SZ');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_msm + dropdown_jc + dropdown_sz + variable_bl + ' = ' + value_yu + ';' + '//' + text_zs + '\n';
    return code;
};
Blockly.Arduino['fuzhi'] = function(block) {
    var variable_yu = Blockly.Arduino.variableDB_.getName(block.getFieldValue('yu'), Blockly.Variables.NAME_TYPE);
    var dropdown_wei = block.getFieldValue('wei');
    var value_jun = Blockly.Arduino.valueToCode(block, 'jun', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_yu + dropdown_wei + value_jun;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['kong'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return '';
};
Blockly.Arduino['shuzu_int'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var dropdown_msz = block.getFieldValue('MSZ');
    var dropdown_jc = block.getFieldValue('JC');
    var dropdown_sz = block.getFieldValue('SZ');
    var text_m = block.getFieldValue('M');
    var text_s = block.getFieldValue('S');
    var text_z = block.getFieldValue('Z');
    var text_cj = block.getFieldValue('CJ');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_msz + dropdown_jc + dropdown_sz + text_m + '[' + text_s + ']' + '[' + text_z + ']' + ' = ' + '{\n' + text_cj + '\n};' + '//' + text_zs + '\n';
    return code;
};
Blockly.Arduino['shuzu_i'] = function(block) {
    var text_zs = block.getFieldValue('ZS');
    var dropdown_yu = block.getFieldValue('yu');
    var dropdown_jc = block.getFieldValue('JC');
    var dropdown_sz = block.getFieldValue('SZ');
    var text_m = block.getFieldValue('M');
    var text_s = block.getFieldValue('S');
    var text_cj = block.getFieldValue('CJ');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_yu + dropdown_jc + dropdown_sz + text_m + '[' + text_s + ']' + ' = ' + '{\n' + text_cj + '\n};' + '//' + text_zs + '\n';
    return code;
};
Blockly.Arduino['break_int'] = function(block) {
    var dropdown_yu = block.getFieldValue('yu');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_yu + ';//放在判断语句的结构里作为语句的跳出和下一次的开始。' + '\n';
    return code;
};
