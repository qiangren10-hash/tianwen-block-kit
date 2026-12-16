Blockly.Arduino['bluerf_init'] = function(block) {
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_timer = block.getFieldValue('Timer');
    var dropdown_protocol = block.getFieldValue('Protocol');
    var text_cishu = block.getFieldValue('cishu');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_blueRF.h'] = '#include "CH32V_blueRF.h"';
    Blockly.Arduino.definitions_['define_'+dropdown_protocol+'_class'] = dropdown_protocol+' my_'+dropdown_protocol+'('+value_ioinput+','+dropdown_timer+','+text_cishu  +');';
    var code = '';
    return code;
};
Blockly.Arduino['bluerf_1527_send'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'arg2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'my_rf1527.send('+value_arg1+','+value_arg2+');\n';
    return code;
};
Blockly.Arduino['bluerf_2262_send'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'my_rf2262.sendTriState('+value_arg1+');\n';
    return code;
};
Blockly.Arduino['bluerf_dooya_set'] = function(block) {
    var value_arg1 = Blockly.Arduino.valueToCode(block, 'arg1', Blockly.Arduino.ORDER_ATOMIC);
    var value_arg2 = Blockly.Arduino.valueToCode(block, 'arg2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code =  'my_dooya.setAddress('+value_arg1+');\n'+'my_dooya.setChannel('+value_arg2+');\n';
    return code;
};
Blockly.Arduino['bluerf_dooya_cmd'] = function(block) {
    var dropdown_cmd = block.getFieldValue('cmd');
    // TODO: Assemble Arduino into code variable.
    var code =  'my_dooya.'+dropdown_cmd+'();\n';
    return code;
};
Blockly.Arduino['bluerf_matchcode'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'my_dooya.matchCode();\n';
    return code;
};
