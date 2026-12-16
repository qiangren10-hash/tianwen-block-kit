Blockly.Arduino['asr__hc595_send_x_y'] = function(block) {
    var value_bit1 = Blockly.Arduino.valueToCode(block, 'BIT1', Blockly.Arduino.ORDER_ATOMIC);
    var value_bit2 = Blockly.Arduino.valueToCode(block, 'BIT2', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'DATA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '_HC595_Send_x_y('+value_bit1 +','+value_bit2 +','+ value_data +');\n';
    return code;
};
Blockly.Arduino['asr_hc595_sendbit_'] = function(block) {
    var text_1 = block.getFieldValue('1');
    var dropdown_bit = block.getFieldValue('bit');
    var dropdown_dainping = block.getFieldValue('dainping');
    // TODO: Assemble Arduino into code variable.
    var code = '_HC595_Send_Bit(' + text_1 + '-1,' + dropdown_bit + ',' + dropdown_dainping + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_hc595_sendbyte_'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'PORT', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'DATA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '_HC595_Send_Updata(' + value_port + '-1,' + value_data + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_hc595_sendarr_'] = function(block) {
    var text_name = block.getFieldValue('NAME');
    var text_0 = block.getFieldValue('0');
    // TODO: Assemble Arduino into code variable.
    var code = '_HC595_Send_arr(' + text_name + ',' + text_0 + ');' + '\n';
    return code;
};
Blockly.Arduino['asr_hc595_qingchu_'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = '_HC595_disable();' + '\n';
    return code;
};
Blockly.Arduino['asr_hc595init_'] = function(block) {
    var value_jl = Blockly.Arduino.valueToCode(block, 'JL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    var value_rck = Blockly.Arduino.valueToCode(block, 'RCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'HC595_DS ' + value_sda] = '#define ' + 'HC595_DS ' + value_sda
    Blockly.Arduino.definitions_['define_' + 'HC595_STCP ' + value_rck] = '#define ' + 'HC595_STCP ' + value_rck
    Blockly.Arduino.definitions_['define_' + 'HC595_SHCP ' + value_sck] = '#define ' + 'HC595_SHCP ' + value_sck
    Blockly.Arduino.definitions_['define_' + 'hc595_num ' + value_jl] = '#define ' + 'hc595_num ' + value_jl
    Blockly.Arduino.definitions_['include_' + 'myLib_asr_ch595'] = '#include "' + 'myLib/asr_ch595.h' + '"'
    Blockly.Arduino.setups_['_HC595_Init'] = '_HC595_Init();'
    return '';
};
