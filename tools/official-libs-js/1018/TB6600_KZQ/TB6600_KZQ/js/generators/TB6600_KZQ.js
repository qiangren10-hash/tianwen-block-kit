Blockly.Arduino['tb6600_dingshi_chuli'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_dianping = block.getFieldValue('dianping');
    var number_delay = block.getFieldValue('delay');
    var value_xiang_a = Blockly.Arduino.valueToCode(block, 'xiang_a', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_b = Blockly.Arduino.valueToCode(block, 'xiang_b', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiang_c = Blockly.Arduino.valueToCode(block, 'xiang_c', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_youxiao = block.getFieldValue('youxiao');
    var value_xiang_d = Blockly.Arduino.valueToCode(block, 'xiang_d', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] =
        '#define BUJIN_YOUXIAO '+ dropdown_dianping +'//TB6600三路控制信号统一有效电平(0=低有效 1=高有效)\n'
       +'#include "myLib/bujin_qudong.h"//声明库头文件\n';
      
      Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] =
        'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存\n';
      
      Blockly.Arduino.definitions_['func_delay_us'] =
        'void delay_us(unsigned char n)//带参数微秒延时，24M 1T\n'
       +'{\n'
       +'    unsigned char i;//声明必须在语句之前，否则C51报error C202\n'
       +'    for(i = n * 4; i; i--) _nop_();//每轮125ns，8轮=1us\n'
       +'}\n';
    
      var lingwei = '';//按 dropdown_youxiao 生成限位读取语句
      if (String(dropdown_youxiao) == '2')
        lingwei = 'BJDHC_'+ text_djming +'.bujin_ling =' + value_xiang_d +';//读取限位电平\n ';
      else if (String(dropdown_youxiao) == '3')
        lingwei = 'BJDHC_'+ text_djming +'.bujin_ling =!' + value_xiang_d +';//读取限位电平取反\n ';
      //dropdown_youxiao==1：不读限位电平，lingwei 保持空串
    var code = lingwei
                    + 'if(dingshiz_chuli(&BJDHC_'+ text_djming +'))//100us中断处理，返回1=本拍走一步\n'
                    +'{\n '
                    + value_xiang_b +' = (BJDHC_'+ text_djming +'.bujin_sem) ? BUJIN_YOUXIAO : BUJIN_WUXIAO;//DIR 正转=有效电平，反转=空闲电平\n '
                    + value_xiang_c +' = BUJIN_WUXIAO;//EN 停机默认锁轴，恒输出有效电平\n '
                    + value_xiang_a +' = BUJIN_YOUXIAO;//PUL 走步瞬间=有效电平\n delay_us('+ number_delay +');\n}\n '
                    + value_xiang_a +' = BUJIN_WUXIAO;//PUL 回到空闲电平\n ';;
    return code;
};
Blockly.Arduino['tb6600_chax_buzhuan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_jishu';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tb6600_chax_zhuansu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_zhuansu';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tb6600_chax_zhuangt'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'chaxx_zhuangt(&BJDHC_'+ text_djming +')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tb6600_chax_zhuanxiang'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_sem';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tb6600_qidong_juli'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var value_bushu = Blockly.Arduino.valueToCode(block, 'bushu', Blockly.Arduino.ORDER_ATOMIC);
    var value_sudu = Blockly.Arduino.valueToCode(block, 'sudu', Blockly.Arduino.ORDER_ATOMIC);
    var number_jiasu = block.getFieldValue('jiasu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'bujin_qidong_juli(&BJDHC_'+ text_djming+','+value_bushu +','+value_sudu +','+number_jiasu+');//功能：带加减速走指定步数\n';
    return code;
};
Blockly.Arduino['tb6600_qidong_zuobiao'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var value_zuobiao = Blockly.Arduino.valueToCode(block, 'zuobiao', Blockly.Arduino.ORDER_ATOMIC);
    var value_sudu = Blockly.Arduino.valueToCode(block, 'sudu', Blockly.Arduino.ORDER_ATOMIC);
    var number_jiasu = block.getFieldValue('jiasu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'bujin_qidong_juli(&BJDHC_'+ text_djming +','+ value_zuobiao +' - BJDHC_'+ text_djming +'.bujin_zuobiao,'+ value_sudu +','+ number_jiasu +');//功能：移动到绝对坐标\n';
    return code;
};
Blockly.Arduino['tb6600_qidong_sudu'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_name = block.getFieldValue('NAME');
    var value_sudu = Blockly.Arduino.valueToCode(block, 'sudu', Blockly.Arduino.ORDER_ATOMIC);
    var number_jiasu = block.getFieldValue('jiasu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'bujin_qidong_sudu(&BJDHC_'+ text_djming+','+dropdown_name+','+value_sudu +','+number_jiasu+');//功能：速度模式连续运转\n';
    return code;
};
Blockly.Arduino['tb6600_qidong_huiling'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_name = block.getFieldValue('NAME');
    var value_sudu = Blockly.Arduino.valueToCode(block, 'sudu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'bujin_qidong_huiling(&BJDHC_'+ text_djming+','+dropdown_name+','+value_sudu +');//功能：回零寻原点\n';
    return code;
};
Blockly.Arduino['tb6600_tingzhi'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var dropdown_mode = block.getFieldValue('MODE');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'bujin_tingzhi(&BJDHC_'+ text_djming+','+dropdown_mode+');//功能：停止电机 0减速停 1立即停\n';
    return code;
};
Blockly.Arduino['tb6600_shez_zuobiao'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    var value_zuobiao = Blockly.Arduino.valueToCode(block, 'zuobiao', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_zuobiao = '+value_zuobiao +';//功能：设置绝对坐标\n';
    return code;
};
Blockly.Arduino['tb6600_chax_zuobiao'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_zuobiao';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tb6600_chax_jieduan'] = function(block) {
    var text_djming = block.getFieldValue('djming');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_BUJIN_DIANJI'] = '#include "myLib/bujin_qudong.h"//声明库头文件';
    
    Blockly.Arduino.definitions_['defin_BJDHC_'+ text_djming] = 'xdata bujin_HC BJDHC_'+ text_djming +' = {0,1,10,0,0,0,0,0,0,0};//声明'+ text_djming +'步进电机控制寄存器缓存';
    var code = 'BJDHC_'+ text_djming +'.bujin_zhuangt';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
