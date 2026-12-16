Blockly.Arduino['setvolumemode'] = function(block) {
    var dropdown_mode = block.getFieldValue('mode');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_volume_mode'] = '#include "volume_mode.h"';
    var code = 'setVolumeMode("' + dropdown_mode + '");\n';
    return code;
};
