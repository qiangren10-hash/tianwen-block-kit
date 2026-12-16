Blockly.Arduino['asr_dnn_asreasy'] = function(block) {
    var dropdown_dnn = block.getFieldValue('dnn');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_DNN_type'] = '//{DNN:' + dropdown_dnn + '}' + '\n'
    return '';
};
