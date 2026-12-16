Blockly.Arduino['customserialvoice'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_CustomSerialVoice'] = '#include "CustomSerialVoice.h"'
    Blockly.Arduino.definitions_['declare_initCustomSerialVoice'] = 'void initCustomSerialVoice();'
    Blockly.Arduino.definitions_['var_receivedString'] = 'String receivedString = "";'
    var code = 'initCustomSerialVoice();\n';
        return code;
    };
    Blockly.Arduino['customserialvoice1'] = function(block) {
        Blockly.Arduino.definitions_['declare_playSerialString'] = 'void playSerialString();'
    var code = 'playSerialString();\n' + '\n';
    return code;
};
