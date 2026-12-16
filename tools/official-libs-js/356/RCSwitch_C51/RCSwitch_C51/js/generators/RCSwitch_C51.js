Blockly.Arduino['rf_init'] = function(block) {
    var dropdown_protocol = block.getFieldValue('Protocol');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_stc51_rcswitch.h'] = '#include "rcswitch.h"';
    var code = 'RCSwitchInit();\n';
    return code;
};
Blockly.Arduino['rf_available'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'RFavailable()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_value'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'RFgetReceivedValue()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_bitlen'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'RFgetReceivedBitlength()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_protocol'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'RFgetReceivedProtocol()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rf_resetavailable'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'RFresetAvailable();\r\n';
    return code;
};
