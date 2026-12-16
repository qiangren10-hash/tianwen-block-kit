Blockly.Arduino['rf_receive_init'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '433Mor315M'] = '#include "' + '433Mor315M.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'RCSwitch myRece_' + value_rec_pin + ';'] = 'RCSwitch myRece_' + value_rec_pin + ';'
    Blockly.Arduino.setups_['myRece_' + value_rec_pin + '_enableReceive_' + value_rec_pin + ');\n'] = 'myRece_' + value_rec_pin + '.enableReceive(' + value_rec_pin + ');\n'
    return '';
};
Blockly.Arduino['rf_receive_pin_enable'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.enableReceive(' + value_rec_pin + ');' + '\n';
    return code;
};
Blockly.Arduino['rf_receive_pin_available'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.available()';;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_receive_pin_received_value'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.getReceivedValue()';;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_receive_pin_received_bit_length'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.getReceivedBitlength()';;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_receive_pin_received_protocol'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.getReceivedBitlength()';;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_receive_pin_disable'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.disableReceive();' + '\n';
    return code;
};
Blockly.Arduino['rf_receive_pin_reset_available'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.resetAvailable();' + '\n';
    return code;
};
Blockly.Arduino['rf_receive_pin_received_delay'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.getReceivedDelay()';;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_receive_pin_received_rawdata'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.getReceivedRawdata()';;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_receive_pin_set_receive_tolerance'] = function(block) {
    var value_rec_pin = Blockly.Arduino.valueToCode(block, 'rec_pin', Blockly.Arduino.ORDER_ATOMIC);
    var value_rec_tolerance = Blockly.Arduino.valueToCode(block, 'rec_tolerance', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'myRece_' + value_rec_pin + '.setReceiveTolerance(' + value_rec_tolerance + ')';;
    return code;
};
Blockly.Arduino['rf_transmit_init'] = function(block) {
    var value_send_pin = Blockly.Arduino.valueToCode(block, 'send_pin', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_timer = block.getFieldValue('Timer');
    var dropdown_protocol = block.getFieldValue('Protocol');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '433Mor315M'] = '#include "' + '433Mor315M.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + dropdown_protocol + '  mySend_'  + dropdown_protocol + '_' + value_send_pin + '_' + dropdown_timer + ');\n'] = dropdown_protocol + '  mySend_'  + dropdown_protocol + '(' + value_send_pin + ',' + dropdown_timer + ');\n'
    return '';
};
Blockly.Arduino['rf_transmit_pin_send_1527'] = function(block) {
    var value_send_address_bit = Blockly.Arduino.valueToCode(block, 'send_address_bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_send_data_bit = Blockly.Arduino.valueToCode(block, 'send_data_bit', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'mySend_rf1527.send(' + value_send_address_bit + ',' + value_send_data_bit + ');\n';
    return code;
};
Blockly.Arduino['rf_transmit_pin_send_2262'] = function(block) {
    var value_send_2262_data = Blockly.Arduino.valueToCode(block, 'send_2262_data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'mySend_rf2262.sendTriState(' + value_send_2262_data + ');\n';
    return code;
};
Blockly.Arduino['rf_transmit_pin_send_dooya'] = function(block) {
    var value_send_address_bit = Blockly.Arduino.valueToCode(block, 'send_address_bit', Blockly.Arduino.ORDER_ATOMIC);
    var value_send_channel_bit = Blockly.Arduino.valueToCode(block, 'send_channel_bit', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'mySend_dooya.setAddress(' + value_send_address_bit + ');\nmySend_dooya.setChannel(' + value_send_channel_bit + ');\n';
    return code;
};
Blockly.Arduino['rf_transmit_pin_send_dooya_control'] = function(block) {
    var dropdown_name = block.getFieldValue('NAME');
    // TODO: Assemble Arduino into code variable.
    var code = 'mySend_dooya.' + dropdown_name + '();\n';
    return code;
};
Blockly.Arduino['rf_transmit_pin_send_dooya_match_code'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'mySend_dooya.matchCode();\n';
    return code;
};
Blockly.Arduino['rf_transmit_pin_send_dooya_cmd'] = function(block) {
    var value_send_cmd = Blockly.Arduino.valueToCode(block, 'send_cmd', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'mySend_dooya.sendCmd(' + value_send_cmd + ');\n';
    return code;
};
