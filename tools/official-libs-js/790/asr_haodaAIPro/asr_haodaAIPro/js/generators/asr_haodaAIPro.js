Blockly.Arduino['haodaaipro_waitdevicereadyok'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.waitDeviceReadyOk();' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_visionbegin'] = function(block) {
    var dropdown_algorithm = block.getFieldValue('algorithm');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.visionBegin(' + dropdown_algorithm + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_get_result'] = function(block) {
    var dropdown_algorithm = block.getFieldValue('algorithm');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRaw();' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_get_result_num'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getResultNum()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_card_recognizer_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_classifier_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_color_recognizer_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_face_recognizer_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_find_apriltags_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_find_blobs_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_find_qrcode_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.' + dropdown_type + value_index + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_find_sport_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_hand_keys_detection_get'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getHandValue_buf(' + text_buf + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_line_tracking_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_ocr_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.' + dropdown_type + value_index + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_pose_detection_get'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getPoseValue_buf(' + text_buf + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_self_learning_get'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_face_recognizer_set'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.' + dropdown_type + '();' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_color_recognizer_set_num'] = function(block) {
    var dropdown_num = block.getFieldValue('num');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.setParamNum' + '(' + dropdown_num + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_find_blobs_set_num'] = function(block) {
    var dropdown_num = block.getFieldValue('num');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.setParamNum' + '(' + dropdown_num + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_find_blobs_set'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.setParamBlob(' + value_index + ',' + dropdown_type + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_color_recognizer_set'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var value__x = Blockly.Arduino.valueToCode(block, '_x', Blockly.Arduino.ORDER_ATOMIC);
    var value__y = Blockly.Arduino.valueToCode(block, '_y', Blockly.Arduino.ORDER_ATOMIC);
    var value__width = Blockly.Arduino.valueToCode(block, '_width', Blockly.Arduino.ORDER_ATOMIC);
    var value__height = Blockly.Arduino.valueToCode(block, '_height', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.setParamColor(' + value_index + ',' + value__x + ',' + value__y + ',' + value__width + ',' + value__height + ');' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_classifier_enum'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = dropdown_type;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_card_recognizer_enum'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = dropdown_type;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_color_recognizer_enum'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = dropdown_type;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['haodaaipro_init_soft_iic'] = function(block) {
    var value_sda = Blockly.Arduino.valueToCode(block, 'sda', Blockly.Arduino.ORDER_ATOMIC);
    var value_scl = Blockly.Arduino.valueToCode(block, 'scl', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'HaodaAIPro haodaaipro_' + value_sda + '_' + value_scl + ''] = 'HaodaAIPro haodaaipro(' + value_sda + ',' + value_scl + ');'
    var code = 'haodaaipro.begin();' + '\n';
    return code;
};
Blockly.Arduino['haodaaipro_custom_get'] = function(block) {
    var value_index = Blockly.Arduino.valueToCode(block, 'index', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_type = block.getFieldValue('type');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'asr_haodaAIPro'] = '#include "' + 'asr_haodaAIPro.h' + '"'
    var code = 'haodaaipro.getRawResult(' + value_index + ',' + dropdown_type + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
