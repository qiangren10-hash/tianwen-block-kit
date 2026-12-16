Blockly.Arduino['nvdata_init'] = function(block) {
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'pro_nvdata'] = '#include "' + 'pro_nvdata.h' + '"'
    var code = 'asrpro_nvdata_init(&' + value_data + ',sizeof(' + value_data + '),' + value_id + ');' + '\n';
    return code;
};
Blockly.Arduino['nvdata_write'] = function(block) {
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'pro_nvdata'] = '#include "' + 'pro_nvdata.h' + '"'
    var code = 'asrpro_nvdata_write(&' + value_data + ',sizeof(' + value_data + '),' + value_id + ');' + '\n';
    return code;
};
Blockly.Arduino['nvdata_read'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'pro_nvdata'] = '#include "' + 'pro_nvdata.h' + '"'
    var code = 'asrpro_nvdata_read(' + value_id + ',sizeof(' + value_data + '),&' + value_data + ');' + '\n';
    return code;
};
Blockly.Arduino['nvdata_delete'] = function(block) {
    var value_id = Blockly.Arduino.valueToCode(block, 'id', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'pro_nvdata'] = '#include "' + 'pro_nvdata.h' + '"'
    var code = 'cinv_item_delete(' + value_id + ');' + '\n';
    return code;
};
