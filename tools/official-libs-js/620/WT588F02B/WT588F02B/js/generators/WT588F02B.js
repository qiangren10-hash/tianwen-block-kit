Blockly.Arduino['wt588f_init'] = function(block) {
    var value_clk = Blockly.Arduino.valueToCode(block, 'CLK', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'DATA', Blockly.Arduino.ORDER_ATOMIC);
    var value_busy = Blockly.Arduino.valueToCode(block, 'BUSY', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var CLK_port = value_clk.slice(0, 2);
        var CLK_pin = 0x01 << value_clk.slice(3);
        if (CLK_pin < 0x10) {
           CLK_pin = "0x0" + CLK_pin.toString(16);
        } else {
           CLK_pin = "0x" + CLK_pin.toString(16);
        }
        var DATA_port = value_data.slice(0, 2);
        var DATA_pin = 0x01 << value_data.slice(3);
        if (DATA_pin < 0x10) {
           DATA_pin = "0x0" + DATA_pin.toString(16);
        } else {
           DATA_pin = "0x" + DATA_pin.toString(16);
        }
        var BUSY_port = value_busy.slice(0, 2);
        var BUSY_pin = 0x01 << value_busy.slice(3);
        if (BUSY_pin < 0x10) {
           BUSY_pin = "0x0" + BUSY_pin.toString(16);
        } else {
           BUSY_pin = "0x" + BUSY_pin.toString(16);
        }
    
        Blockly.Arduino.definitions_['define_WT588F_CLK'] = '#define WT588F_CLK ' + value_clk;
        Blockly.Arduino.definitions_['define_WT588F_CLK_MODE'] = '#define WT588F_CLK_MODE {' + CLK_port + 'M1&=~' + CLK_pin + ';' + CLK_port + 'M0|=' + CLK_pin + ';}//' + value_clk + '推挽输出';
    
    
        Blockly.Arduino.definitions_['define_WT588F_DATA'] = '#define WT588F_DATA ' + value_data;
        Blockly.Arduino.definitions_['define_WT588F_DATA_MODE'] = '#define WT588F_DATA_MODE {' + DATA_port + 'M1&=~' + DATA_pin + ';' + DATA_port + 'M0|=' + DATA_pin + ';}//' + value_data + '推挽输出';
    
        Blockly.Arduino.definitions_['define_WT588F_BUSY'] = '#define WT588F_BUSY ' + value_busy;
        Blockly.Arduino.definitions_['define_WT588F_BUSY_MODE'] = '#define WT588F_BUSY_MODE {' + BUSY_port + 'M1|=' + BUSY_pin + ';' + BUSY_port + 'M0&=~' + BUSY_pin + ';}//' + value_busy + '高阻输入';
    
        Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    var code = 'WT588F_init();//WT588F初始化\n';
    return code;
};
Blockly.Arduino['wt588f_bofang'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_xuan = block.getFieldValue('xuan');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    var code = dropdown_xuan + '_WT588F(' + value_name + ');//发送数据\n';
    return code;
};
Blockly.Arduino['wt588f_yinliang'] = function(block) {
    var dropdown_xuan = block.getFieldValue('xuan');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    var code = 'Line_2A_WT588F(' + dropdown_xuan + ');//调节音量\n';
    return code;
};
Blockly.Arduino['wt588f_xunhuan'] = function(block) {
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    var code = 'Line_2A_WT588F(0XF2);//循环播放上一条语音\n';
    return code;
};
Blockly.Arduino['wt588f_ting'] = function(block) {
    // TODO: Assemble Arduino into code variable.
        Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    var code = 'Line_2A_WT588F(0XFE);//停止播放语音\n';
    return code;
};
Blockly.Arduino['wt588f_bohao'] = function(block) {
    var dropdown_name1 = block.getFieldValue('NAME1');
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    Blockly.Arduino.definitions_['define_' + 'WT558_zs'] = '#define ' + 'WT558_zs'
    var code = dropdown_name1+'_WT588F(' + value_name  + ');//语音读数字号码\n';
    return code;
};
Blockly.Arduino['wt588f_xiaoshu'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var number_name1 = block.getFieldValue('NAME1');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    Blockly.Arduino.definitions_['define_' + 'WT558_xs'] = '#define ' + 'WT558_xs'
    var code = 'XIAOSHU_WT588F('+value_name +','+ number_name1 +');//语音读小数\n';
    return code;
};
Blockly.Arduino['wt588f_mang'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_WT588F02B'] = '#include "mylib/WT588F02B.h"';
    Blockly.Arduino.definitions_['define_' + 'WT558_cm'] = '#define ' + 'WT558_cm'
    var code = 'WT588F_mang()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
