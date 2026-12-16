Blockly.Arduino['explain'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return null;
};
Blockly.Arduino['readlvdf'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "(PCON|0x20)!=0";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['auto_freq'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "myLib/autofreq.h"] = '#include "' + "myLib/autofreq.h" + '"'
    var code = "autofreq();" + "\n";
    return code;
};
Blockly.Arduino['s0mode'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "PCON = 0x00;" + "\n";
    return code;
};
Blockly.Arduino['s3shuimian'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "PCON = 0x02;" + "\n";
    return code;
};
Blockly.Arduino['s1shuimian'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "PCON = 0x01;" + "\n";
    return code;
};
