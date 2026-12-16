Blockly.Arduino['buzzer_tick'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_off = block.getFieldValue('OFF');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_BUZZER'] = '#include "' + 'myLib/BUZZER.h' + '"'
    Blockly.Arduino.setups_['Buzzer_Init_);__蜂鸣器初始化'] = 'Buzzer_Init();//蜂鸣器初始化'
    Blockly.Arduino.definitions_['define_' + 'PWM_DUTY_MAX       1000'] = '#define ' + 'PWM_DUTY_MAX       1000'
    Blockly.Arduino.definitions_['define_' + dropdown_off] = '#define ' + dropdown_off
    Blockly.Arduino.definitions_['define_' + 'BUZZER_PWM_CH   ' + value_name] = '#define ' + 'BUZZER_PWM_CH   ' + value_name
    var code = 'Buzzer_Tick();//蜂鸣器扫描回调\n';
    return code;
};
Blockly.Arduino['buzzer_beep'] = function(block) {
    var value_pl = Blockly.Arduino.valueToCode(block, 'PL', Blockly.Arduino.ORDER_ATOMIC);
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'Buzzer_Beep('+ value_pl  +','+ value_name +');//蜂鸣器控制函数\n';
    return code;
};
