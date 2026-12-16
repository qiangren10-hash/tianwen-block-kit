Blockly.Arduino['shuzu'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['oledj_init'] = function(block) {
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
        Blockly.Arduino.definitions_['define_OLEDJ_IIC_SCL'] = '#define OLEDJ_IIC_SCL ' + value_scl;
        Blockly.Arduino.definitions_['define_OLEDJ_IIC_SCL_MODE'] = '#define OLEDJ_IIC_SCL_MODE {' + SCL_port + 'M1&=~' + SCL_pin + ';' + SCL_port + 'M0&=~' + SCL_pin + ';}//' + value_scl + '双向IO口';
    
        Blockly.Arduino.definitions_['define_OLEDJ_IIC_SDA'] = '#define OLEDJ_IIC_SDA ' + value_sda;
    
    Blockly.Arduino.definitions_['define_OLEDJ_IIC_SDA_MODE'] = '#define OLEDJ_IIC_SDA_MODE {' + SDA_port + 'M1&=~' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '双向IO口';
    
        Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    var code = 'OLEDJ_Init();//OLED初始化\n';
    return code;
};
Blockly.Arduino['oledj_display_on'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    var code = 'OLEDJ_Display_On();//OLED开启显示\n';
    return code;
};
Blockly.Arduino['oledj_display_off'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    var code = 'OLEDJ_Display_Off();//OLED关闭显示\n';
    return code;
};
Blockly.Arduino['oledj_liangdu'] = function(block) {
    var value_liang = Blockly.Arduino.valueToCode(block, 'liang', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    var code = 'OLEDJ_liangdu('+ value_liang +'); //设置亮度\n';
    return code;
};
Blockly.Arduino['oledj_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    var code = 'OLEDJ_Clear(); //清屏\n';
    return code;
};
Blockly.Arduino['oledj_clearx'] = function(block) {
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y0 = Blockly.Arduino.valueToCode(block, 'y0', Blockly.Arduino.ORDER_ATOMIC);
    var value_x0 = Blockly.Arduino.valueToCode(block, 'x0', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    Blockly.Arduino.definitions_['define_OLED_B_Clearx'] = '#define OLED_B_Clearx';
    var code = 'OLEDJ_Clearx(' + value_x + ',' + value_y + ',' + value_x0 + ',' + value_y0 + ');\n';
    return code;
};
Blockly.Arduino['oledj_show_char'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    Blockly.Arduino.definitions_['define_OLED_B_ZHITI'+dropdown_name] = '#define OLED_B_ZHITI'+dropdown_name;
    var code = 'OLEDJ_ShowChar(' + value_x + ',' + value_y + ',' + value_char + ',' + dropdown_name + ');\n';
    return code;
};
Blockly.Arduino['oledj_show_string'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    Blockly.Arduino.definitions_['define_OLED_B_ZHITI'+dropdown_name] = '#define OLED_B_ZHITI'+dropdown_name;
    var code = 'OLEDJ_ShowString(' + value_x + ',' + value_y + ',' + value_char + ',' + dropdown_name+ ');\n';
    return code;
};
Blockly.Arduino['oledj_show_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    Blockly.Arduino.definitions_['define_OLED_B_ZHITI'+dropdown_name] = '#define OLED_B_ZHITI'+dropdown_name;
    Blockly.Arduino.definitions_['define_OLED_B_num1'] = '#define OLED_B_num1';
    var code = 'OLEDJ_ShowNum(' + value_x + ',' + value_y + ',' + value_num + ',' + dropdown_name+ ');\n';
    return code;
};
Blockly.Arduino['oledj_show_float'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_jingdu = block.getFieldValue('jingdu');
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    Blockly.Arduino.definitions_['define_OLED_B_ZHITI'+dropdown_name] = '#define OLED_B_ZHITI'+dropdown_name;
    Blockly.Arduino.definitions_['define_OLED_B_num1'] = '#define OLED_B_num1';
    Blockly.Arduino.definitions_['define_OLED_B_num2'] = '#define OLED_B_num2';
    var code = 'OLEDJ_show_float(' + value_x + ',' + value_y + ',' + value_num + ',' + dropdown_jingdu+ ',' + dropdown_name+ ');\n';;
    return code;
};
Blockly.Arduino['oledj_show_font'] = function(block) {
    var value_string = Blockly.Arduino.valueToCode(block, 'string', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    Blockly.Arduino.definitions_['define_OLED_B_zhi'+dropdown_size] = '#define OLED_B_zhi'+dropdown_size;
    var code = 'OLEDJ_sh'+ dropdown_size + '(' + value_string + ',' + value_x + ',' + value_y + ');\n';
    return code;
};
Blockly.Arduino['oledj_drawbmp'] = function(block) {
    var value_char = Blockly.Arduino.valueToCode(block, 'char', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_l = Blockly.Arduino.valueToCode(block, 'l', Blockly.Arduino.ORDER_ATOMIC);
    var value_h = Blockly.Arduino.valueToCode(block, 'h', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_OLED'] = '#include "mylib/OLED_jy.h"';
    Blockly.Arduino.definitions_['define_OLED_B_tu'] = '#define OLED_B_tu';
    var code = 'OLEDJ_DrawBMP(' + value_x + ',' + value_y + ',' + value_l + ',' + value_h + ',' + value_char+ ');\n';
    return code;
};
