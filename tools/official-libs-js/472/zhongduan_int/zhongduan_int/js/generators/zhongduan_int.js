Blockly.Arduino['int_tim'] = function(block) {
    var dropdown_tt_tim = block.getFieldValue('tt_tim');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_tim;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zhongduan_int'] = function(block) {
    var text_zhongduan_int_name = block.getFieldValue('zhongduan_int_name');
    var value_zhongduan_int_num = Blockly.Arduino.valueToCode(block, 'zhongduan_int_num', Blockly.Arduino.ORDER_ATOMIC);
    var value_zhongduan_int_using = Blockly.Arduino.valueToCode(block, 'zhongduan_int_using', Blockly.Arduino.ORDER_ATOMIC);
    var statements_zhongduan_int_run = Blockly.Arduino.statementToCode(block, 'zhongduan_int_run');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void  ' + text_zhongduan_int_name + '_void)  ' + '   interrupt   ' + value_zhongduan_int_num + '  using  ' + value_zhongduan_int_using + ' {\n' + statements_zhongduan_int_run + '\n }\n'] = 'void  ' + text_zhongduan_int_name + '(void)  ' + '   interrupt   ' + value_zhongduan_int_num + '  using  ' + value_zhongduan_int_using + ' {\n' + statements_zhongduan_int_run + '\n }\n'
    return null;
};
Blockly.Arduino['int_uart'] = function(block) {
    var dropdown_tt_uart = block.getFieldValue('tt_uart');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_uart;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_adc'] = function(block) {
    var dropdown_tt_adc = block.getFieldValue('tt_adc');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_adc;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_gpio'] = function(block) {
    var dropdown_tt_gpio = block.getFieldValue('tt_gpio');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_gpio;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_lvd'] = function(block) {
    var dropdown_tt_lvd = block.getFieldValue('tt_lvd');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_lvd;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_pwma'] = function(block) {
    var dropdown_tt_pwm = block.getFieldValue('tt_pwm');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_pwm;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_spi'] = function(block) {
    var dropdown_tt_spi = block.getFieldValue('tt_spi');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_spi;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_cmp'] = function(block) {
    var dropdown_tt_cmp = block.getFieldValue('tt_cmp');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_cmp;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_iic'] = function(block) {
    var dropdown_tt_i2c = block.getFieldValue('tt_i2c');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_i2c;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_usb'] = function(block) {
    var dropdown_tt_usb = block.getFieldValue('tt_usb');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_usb;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_c_l'] = function(block) {
    var dropdown_tt_cl = block.getFieldValue('tt_cl');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_cl;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_rtc'] = function(block) {
    var dropdown_tt_rtc = block.getFieldValue('tt_rtc');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_rtc;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_gpio'] = function(block) {
    var dropdown_tt_tim = block.getFieldValue('tt_tim');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_tim;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_dma'] = function(block) {
    var dropdown_tt_dma = block.getFieldValue('tt_dma');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_dma;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['int_lcm'] = function(block) {
    var dropdown_tt_lcm = block.getFieldValue('tt_lcm');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_tt_lcm;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
