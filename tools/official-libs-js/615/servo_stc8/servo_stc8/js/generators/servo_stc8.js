Blockly.Arduino['servo_init'] = function(block) {
    var dropdown_tim = block.getFieldValue('TIM');
    var dropdown_servo_num = block.getFieldValue('servo_num');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_SERVO_TIM'] = '#define SERVO_TIM ' + dropdown_tim
    Blockly.Arduino.definitions_['define_' + dropdown_tim + '_IQROPEN'] = '#define ' + dropdown_tim + '_IQROPEN'
    Blockly.Arduino.definitions_['define_servo_num'] = '#define servo_num ' + dropdown_servo_num
    Blockly.Arduino.definitions_['include_' + 'myLib\\STC_SERVO'] = '#include "' + 'myLib\\STC_SERVO.h' + '"'
    var code = 'Timer_Init(&_STC_servos[0],SERVO_TIM);\n';
    return code;
};
Blockly.Arduino['servo_create'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino['servo_create'] = function(block) {
            var dropdown_name = block.getFieldValue('NAME');
            var dropdown_text = block.getField('NAME').getText(); // 获取下拉框的显示文本值
            var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
            var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
            // TODO: Assemble Arduino into code variable.
            Blockly.Arduino.definitions_['define_SERVO_PWM'+ dropdown_name] = '#define  '+ dropdown_name + "   " + value_ioinput
            var value_ioinput_port = value_ioinput.slice(0, 2);
            var value_ioinput_pin = 0x01 << value_ioinput.slice(3);
            if (value_ioinput_pin < 0x10) {
                value_ioinput_pin = '0x0' + value_ioinput_pin.toString(16);
            } else {
                value_ioinput_pin = '0x' + value_ioinput_pin.toString(16);
            }
            Blockly.Arduino.definitions_['define_SERVO_PWM_OUT'+ dropdown_name] =  '#define  '+ dropdown_name +'_MODE  {' + value_ioinput_port + 'M1&=~' + value_ioinput_pin + ';' + value_ioinput_port + 'M0|=' + value_ioinput_pin + ';} //' + value_ioinput + '推挽输出'
            Blockly.Arduino.setups_[dropdown_name + '_MODE;'] = dropdown_name + '_MODE;'
            Blockly.Arduino.setups_['angle_Init_&_STC_servos[' + dropdown_name + ']_' + value_num + ''] = 'angle_Init(&_STC_servos[' + dropdown_text + '],' + value_num + ');'
            return ''; // 返回空字符串，即没有任何代码
        };
    return '';
};
Blockly.Arduino['servo_setangle'] = function(block) {
    var dropdown_ddname = block.getFieldValue('ddNAME');
    var value_numx = Blockly.Arduino.valueToCode(block, 'numx', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'set_servoangle(' + dropdown_ddname + ',' + value_numx + ');' + '\n';
    return code;
};
