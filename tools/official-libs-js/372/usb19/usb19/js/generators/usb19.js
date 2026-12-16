Blockly.Arduino['usbinit'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'STCUSB19'] = '#include "' + 'STCUSB19.h' + '"'
    var code = 'UsbInit()' + ';' + '\n';
    return code;
};
