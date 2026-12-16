Blockly.Arduino['pca_counter_init'] = function(block) {
    var dropdown_clock = block.getFieldValue('Clock');
    var dropdown_iouse = block.getFieldValue('IoUse');
    var dropdown_interrupt_mode = block.getFieldValue('Interrupt_Mode');
    var dropdown_polity = block.getFieldValue('Polity');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_STC8G_PCA'] = '#include "mylib/STC8G_PCA.h"';
Blockly.Arduino.setups_['PCA_InitStructure'] = 'PCA_InitTypeDef	PCA_InitStructure;\n' +
      '\n' +
      '  PCA_InitStructure.PCA_Clock    = ' + dropdown_clock + '; //PCA_Clock_1T, PCA_Clock_2T, PCA_Clock_4T, PCA_Clock_6T, PCA_Clock_8T, PCA_Clock_12T, PCA_Clock_Timer0_OF, PCA_Clock_ECI\n' +
      '  PCA_InitStructure.PCA_IoUse    = ' + dropdown_iouse + '; //PCA_IO_GROUP0, PCA_IO_GROUP1, PCA_IO_GROUP2\n' +
      '  PCA_InitStructure.PCA_Interrupt_Mode = ' + dropdown_interrupt_mode + ';	//ENABLE, DISABLE\n' +
      '  PCA_InitStructure.PCA_Polity   = ' + dropdown_polity + ';	//优先级设置	PolityHigh,PolityLow\n' +
      '  PCA_InitStructure.PCA_RUN      = DISABLE;	//ENABLE, DISABLE\n' +
      '  PCA_Init(PCA_Counter,&PCA_InitStructure);\n'
    /*Blockly.Arduino.setups_['PCA_InitStructure_PCA0'] = 'PCA_InitStructure.PCA_Mode     = PCA_Mode_PWM; //PCA_Mode_PWM, PCA_Mode_Capture, PCA_Mode_SoftTimer, PCA_Mode_HighPulseOutput\n' +
      '  PCA_InitStructure.PCA_PWM_Wide = PCA_PWM_8bit;	//PCA_PWM_8bit, PCA_PWM_7bit, PCA_PWM_6bit, PCA_PWM_10bit\n' +
      '  PCA_InitStructure.PCA_Interrupt_Mode = DISABLE;	//PCA_Rise_Active, PCA_Fall_Active, DISABLE\n' +
      '  PCA_InitStructure.PCA_Value    = 128 << 8;	//对于PWM,高8位为PWM占空比\n' +
      '  PCA_Init(PCA0,&PCA_InitStructure);\n'
    Blockly.Arduino.setups_['PCA_InitStructure_PCA1'] = 'PCA_InitStructure.PCA_Mode     = PCA_Mode_PWM; //PCA_Mode_PWM, PCA_Mode_Capture, PCA_Mode_SoftTimer, PCA_Mode_HighPulseOutput\n' +
      '  PCA_InitStructure.PCA_PWM_Wide = PCA_PWM_8bit;	//PCA_PWM_8bit, PCA_PWM_7bit, PCA_PWM_6bit, PCA_PWM_10bit\n' +
      '  PCA_InitStructure.PCA_Interrupt_Mode = DISABLE;	//PCA_Rise_Active, PCA_Fall_Active, DISABLE\n' +
      '  PCA_InitStructure.PCA_Value    = 128 << 8;	//对于PWM,高8位为PWM占空比\n' +
      '  PCA_Init(PCA1,&PCA_InitStructure);\n'
    Blockly.Arduino.setups_['PCA_InitStructure_PCA2'] = 'PCA_InitStructure.PCA_Mode     = PCA_Mode_PWM; //PCA_Mode_PWM, PCA_Mode_Capture, PCA_Mode_SoftTimer, PCA_Mode_HighPulseOutput\n' +
      '  PCA_InitStructure.PCA_PWM_Wide = PCA_PWM_8bit;	//PCA_PWM_8bit, PCA_PWM_7bit, PCA_PWM_6bit, PCA_PWM_10bit\n' +
      '  PCA_InitStructure.PCA_Interrupt_Mode = DISABLE;	//PCA_Rise_Active, PCA_Fall_Active, DISABLE\n' +
      '  PCA_InitStructure.PCA_Value    = 128 << 8;	//对于PWM,高8位为PWM占空比\n' +
      '  PCA_Init(PCA2,&PCA_InitStructure);\n'*/
    var code = 'CR = 1; //1: 允许PCA计数器计数，必须由软件清0。\n';
    return code;
};
Blockly.Arduino['pca_init'] = function(block) {
    var dropdown_pca = block.getFieldValue('PCA');
    var dropdown_mode = block.getFieldValue('Mode');
    var dropdown_pwm_wide = block.getFieldValue('PWM_Wide');
    var dropdown_interrupt_mode = block.getFieldValue('Interrupt_Mode');
    var value_value = Blockly.Arduino.valueToCode(block, 'Value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_STC8G_PCA'] = '#include "mylib/STC8G_PCA.h"';
Blockly.Arduino.setups_['PCA_InitStructure_'+ dropdown_pca] = 'PCA_InitStructure.PCA_Mode     = ' + dropdown_mode + '; //PCA_Mode_PWM, PCA_Mode_Capture, PCA_Mode_SoftTimer, PCA_Mode_HighPulseOutput\n' +
      '  PCA_InitStructure.PCA_PWM_Wide = ' + dropdown_pwm_wide + ';	//PCA_PWM_8bit, PCA_PWM_7bit, PCA_PWM_6bit, PCA_PWM_10bit\n' +
      '  PCA_InitStructure.PCA_Interrupt_Mode = ' + dropdown_interrupt_mode + ';	//PCA_Rise_Active, PCA_Fall_Active, ENABLE, DISABLE\n' +
      '  PCA_InitStructure.PCA_Value    = ' + value_value + ' << 8;	//对于PWM,高8位为PWM占空比\n' +
      '  PCA_Init(' + dropdown_pca + ',&PCA_InitStructure);\n'
    return '';
};
Blockly.Arduino['pca_updatepwm'] = function(block) {
    var dropdown_pca = block.getFieldValue('PCA');
    var value_duty = Blockly.Arduino.valueToCode(block, 'duty', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_STC8G_PCA'] = '#include "mylib/STC8G_PCA.h"';
    var code = 'UpdatePwm(' + dropdown_pca + ', ' + value_duty + ');\n';
    return code;
};
