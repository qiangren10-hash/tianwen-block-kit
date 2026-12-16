Blockly.Arduino['hardiic_wait'] = function(block) {
    var dropdown_i2c_ack = block.getFieldValue('I2C_ack');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'ch32v00x_i2c'] = '#include "' + 'ch32v00x_i2c.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint16_t i;'] = 'uint16_t i;'
    var code = 'i=0;\n' + 'while( I2C_GetFlagStatus( I2C1, I2C_FLAG_RXNE ) ==  RESET ){\n' + 'I2C_AcknowledgeConfig( I2C1,' + dropdown_i2c_ack + ');\n' + 'delayMicroseconds(5);\n' + 'i++;\n' + 'if(i>=10000) break;\n' + '}\n' + '\n';
    return code;
};
Blockly.Arduino['iwdg_reloadcounter'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'debug'] = '#include "' + 'debug.h' + '"'
    var code = 'IWDG_ReloadCounter();' + '\n';
    return code;
};
Blockly.Arduino['iwdg_feed_init'] = function(block) {
    var dropdown_prer = block.getFieldValue('prer');
    var value_rlr = Blockly.Arduino.valueToCode(block, 'rlr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'ch32v00x_iwdg'] = '#include "' + 'ch32v00x_iwdg.h' + '"'
    var code = 'IWDG_WriteAccessCmd(IWDG_WriteAccess_Enable);\n' + 'IWDG_SetPrescaler(' + dropdown_prer + ');\n' + 'IWDG_SetReload(' + value_rlr + ');\n' + 'IWDG_ReloadCounter();\n' + 'IWDG_Enable();' + '\n';
    return code;
};
Blockly.Arduino['hardiic_read'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'I2C_ReceiveData( I2C1 )';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['hardiic_readdata_start'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'while( I2C_GetFlagStatus( I2C1, I2C_FLAG_BUSY ) != RESET );\n' + 'I2C_GenerateSTART( I2C1, ENABLE );\n' + 'while( !I2C_CheckEvent( I2C1, I2C_EVENT_MASTER_MODE_SELECT ) );\n' + 'I2C_Send7bitAddress( I2C1, ' + value_addr + ', I2C_Direction_Receiver );\n' + 'while( !I2C_CheckEvent( I2C1, I2C_EVENT_MASTER_RECEIVER_MODE_SELECTED ) );' + '\n';
    return code;
};
Blockly.Arduino['v_define'] = function(block) {
    var text_data_name = block.getFieldValue('DATA_NAME');
    var text_data = block.getFieldValue('DATA');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + text_data_name + ' ' + text_data] = '#define ' + text_data_name + ' ' + text_data
    return '';
};
Blockly.Arduino['v_include'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + text_name] = '#include "' + text_name + '"'
    return '';
};
Blockly.Arduino['v_read'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = text_name;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
