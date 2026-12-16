Blockly.Arduino['hqzijia'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    var variable_i = Blockly.Arduino.variableDB_.getName(block.getFieldValue('i'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_name + " " + variable_i;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['ch32_swd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.setups_["RCC_APB2PeriphClockCmd(RCC_APB2Periph_AFIO,ENABLE);   //打开复用时钟----重要"] = "RCC_APB2PeriphClockCmd(RCC_APB2Periph_AFIO,ENABLE);   //打开复用时钟----重要"
    Blockly.Arduino.setups_["GPIO_PinRemapConfig(GPIO_Remap_SWJ_Disable,ENABLE);  //禁止所有SWJ----重要"] = "GPIO_PinRemapConfig(GPIO_Remap_SWJ_Disable,ENABLE);  //禁止所有SWJ----重要"
    return '';
};
Blockly.Arduino['ch32_wfi'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "__WFI();" + "\n";
    return code;
};
Blockly.Arduino['wei32_quwei'] = function(block) {
    var value_shu = Blockly.Arduino.valueToCode(block, 'SHU', Blockly.Arduino.ORDER_ATOMIC);
    var value_wei = Blockly.Arduino.valueToCode(block, 'WEI', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "(" + value_shu + ">>" + value_wei + ") &0x0001";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wei32_digitalread'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = "digitalRead(" + text_name + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wei32_digitalwrite'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = "digitalWrite(" + text_name + "," + value_num + ");" + "\n";
    return code;
};
Blockly.Arduino['ch573_pinmode'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_gpio_mode_out_pp = block.getFieldValue('GPIO_Mode_Out_PP');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "uint8_t  " + text_name + ";"] = "uint8_t  " + text_name + ";"
    Blockly.Arduino.setups_[text_name + " = " + value_pin + ";"] = text_name + " = " + value_pin + ";"
    var code = "pinMode(" + text_name + "," + dropdown_gpio_mode_out_pp + ");" + "\n";
    return code;
};
Blockly.Arduino['wei32_pinmode'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_gpio_mode_out_pp = block.getFieldValue('GPIO_Mode_Out_PP');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "uint8_t  " + text_name + ";"] = "uint8_t  " + text_name + ";"
    Blockly.Arduino.setups_[text_name + " = " + value_pin + ";"] = text_name + " = " + value_pin + ";"
    var code = "pinMode(" + text_name + "," + dropdown_gpio_mode_out_pp + ");" + "\n";
    return code;
};
Blockly.Arduino['asr_pinmode'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_gpio_mode_out_pp = block.getFieldValue('GPIO_Mode_Out_PP');
    var dropdown_setpinfun = block.getFieldValue('setPinFun');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "uint8_t  " + text_name + ";"] = "uint8_t  " + text_name + ";"
    Blockly.Arduino.setups_[text_name + " = " + value_pin + ";"] = text_name + " = " + value_pin + ";"
    Blockly.Arduino.setups_["setPinFun(" + text_name + "," + dropdown_setpinfun + ");"] = "setPinFun(" + text_name + "," + dropdown_setpinfun + ");"
    var code = "pinMode(" + text_name + "," + dropdown_gpio_mode_out_pp + ");" + "\n";
    return code;
};
Blockly.Arduino['zijia'] = function(block) {
    var variable_name = Blockly.Arduino.variableDB_.getName(block.getFieldValue('NAME'), Blockly.Variables.NAME_TYPE);
    var dropdown_i = block.getFieldValue('i');
    // TODO: Assemble Arduino into code variable.
    var code = variable_name + " " + dropdown_i + ";" + "\n";
    return code;
};
Blockly.Arduino['qhzj'] = function(block) {
    var variable_i = Blockly.Arduino.variableDB_.getName(block.getFieldValue('i'), Blockly.Variables.NAME_TYPE);
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = variable_i + " " + dropdown_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['zj'] = function(block) {
    var variable_i = Blockly.Arduino.variableDB_.getName(block.getFieldValue('i'), Blockly.Variables.NAME_TYPE);
    var value_name = Blockly.Arduino.valueToCode(block, 'NAME', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = variable_i + ' +=' + value_name + ';' + '\n';
    return code;
};
