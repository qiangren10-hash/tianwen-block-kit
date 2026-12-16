Blockly.Arduino['lcd19264_show_num_drawing'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_sz = Blockly.Arduino.valueToCode(block, 'sz', Blockly.Arduino.ORDER_ATOMIC);
    var value_size = Blockly.Arduino.valueToCode(block, 'size', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_lcd19264_drawing'] = '#include "' + 'myLib/lcd19264_drawing.h' + '"'
    var code = 'lcd19264_show_num_drawing(' + value_x + ',' + value_y + ',' + value_sz + ',' + value_size + ');' + '\n';
    return code;
};
Blockly.Arduino['lcd19264_show_string_drawing'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_zfc = Blockly.Arduino.valueToCode(block, 'zfc', Blockly.Arduino.ORDER_ATOMIC);
    var value_size = Blockly.Arduino.valueToCode(block, 'size', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_lcd19264_drawing'] = '#include "' + 'myLib/lcd19264_drawing.h' + '"'
    var code = 'lcd19264_show_string_drawing(' + value_x + ',' + value_y + ',' + value_zfc + ',' + value_size + ');' + '\n';
    return code;
};
Blockly.Arduino['lcd19264_show_char_drawing'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var value_zf = Blockly.Arduino.valueToCode(block, 'zf', Blockly.Arduino.ORDER_ATOMIC);
    var value_size = Blockly.Arduino.valueToCode(block, 'size', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_lcd19264_drawing'] = '#include "' + 'myLib/lcd19264_drawing.h' + '"'
    var code = 'lcd19264_show_char_drawing(' + value_x + ',' + value_y + ',' + value_zf + ',' + value_size + ');' + '\n';
    return code;
};
Blockly.Arduino['lcd19264_drawimage'] = function(block) {
    var value_image = Blockly.Arduino.valueToCode(block, 'image', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_lcd19264_drawing'] = '#include "' + 'myLib/lcd19264_drawing.h' + '"'
    var code = 'LCD19264_DrawImage(' + 'gImage_19264_' + value_image + ');' + '\n';
    return code;
};
Blockly.Arduino['lcd19264_show_font'] = function(block) {
    var value_hz = Blockly.Arduino.valueToCode(block, 'hz', Blockly.Arduino.ORDER_ATOMIC);
    var value_x = Blockly.Arduino.valueToCode(block, 'x', Blockly.Arduino.ORDER_ATOMIC);
    var value_y = Blockly.Arduino.valueToCode(block, 'y', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_size = block.getFieldValue('size');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_lcd19264_drawing'] = '#include "' + 'myLib/lcd19264_drawing.h' + '"'
    var code = 'LCD19264_show_font' + dropdown_size + '(' + value_hz + ',' + value_x + ',' + value_y + ');' + '\n';
    return code;
};
Blockly.Arduino['lcd19264_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_lcd19264_drawing'] = '#include "' + 'myLib/lcd19264_drawing.h' + '"'
    var code = 'LCD19264_Clear();' + '\n';
    return code;
};
Blockly.Arduino['lcd19264_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_lcd19264_drawing'] = '#include "' + 'myLib/lcd19264_drawing.h' + '"'
    Blockly.Arduino.setups_['LCD19264_Init'] = 'LCD19264_Init();'
    return '';
};
