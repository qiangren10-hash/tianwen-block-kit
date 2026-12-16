Blockly.Arduino['even_re'] = function(block) {
    var text_0 = block.getFieldValue('0');
    var dropdown_recall_txt = block.getFieldValue('recall_txt');
    // TODO: Assemble Arduino into code variable.
    var code = 'flex_button_event_read(&user_button[' + text_0 + ']) == ' + dropdown_recall_txt;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['tongyong_recall'] = function(block) {
    var value_tiaojian = Blockly.Arduino.valueToCode(block, 'tiaojian', Blockly.Arduino.ORDER_ATOMIC);
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    // TODO: Assemble Arduino into code variable.
    if(!Blockly.Arduino.definitions_['recall']) {
         Blockly.Arduino.definitions_['recall'] = 'void common_btn_evt_cb(void *arg){\n' +
              '  ' + 'flex_button_t *btn = (flex_button_t *)arg;\n'+'  ' + 
              Blockly.Arduino.scrub_(block, 'if('+ value_tiaojian +'){\n' +statements_name.replace(/\s+$/,'') + '\n').replace(/\n/g, '\n  ') +'}\n}\n'
        } else {
             Blockly.Arduino.definitions_['recall'] =Blockly.Arduino.definitions_['recall'].replace(/}\n$/, ''+ 
             Blockly.Arduino.scrub_(block, '  if('+ value_tiaojian +'){\n' +statements_name.replace(/\s+$/,'') + '\n').replace(/\n/g, '\n  ') +'}\n}\n')
    }
    return null;
};
Blockly.Arduino['saomiao'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'flex_button_scan();' + '\n';
    return code;
};
Blockly.Arduino['geteven'] = function(block) {
    var text_0 = block.getFieldValue('0');
    // TODO: Assemble Arduino into code variable.
    var code = 'flex_button_event_read(&user_button[' + text_0 + '])';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['user_gpio_init'] = function(block) {
    var value_gpio = Blockly.Arduino.valueToCode(block, 'GPIO', Blockly.Arduino.ORDER_ATOMIC);
    var text_key = block.getFieldValue('key');
    var dropdown_pull = block.getFieldValue('pull');
    // TODO: Assemble Arduino into code variable.
    var code = 'button_gpio_Init('+ text_key+',' + value_gpio + ',' + dropdown_pull + ');' + '\n';;
    return code;
};
Blockly.Arduino['user_button_init'] = function(block) {
    var text_10 = block.getFieldValue('10');
    var dropdown_dianping = block.getFieldValue('dianping');
    var text_1500 = block.getFieldValue('1500');
    var text_3000 = block.getFieldValue('3000');
    var text_4000 = block.getFieldValue('4000');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_flexible_button'] = '#include "' + 'myLib/flexible_button.h' + '"'
    Blockly.Arduino.definitions_['define_' + 'USER_BUTTON_MAX ' + text_10] = '#define ' + 'USER_BUTTON_MAX ' + text_10
    var code = 'user_button_init('+dropdown_dianping +','+text_1500 +','+text_3000 +','+text_4000 +');';
    return code;
};
