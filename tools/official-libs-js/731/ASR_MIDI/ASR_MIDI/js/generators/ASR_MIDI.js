Blockly.Arduino['hardware_midi_set_ins_type'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_channel = Blockly.Arduino.valueToCode(block, 'channel', Blockly.Arduino.ORDER_ATOMIC);
    var value_type = Blockly.Arduino.valueToCode(block, 'type', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_hdmidi'] = '#include "myLib/hdmidi.h"'
    Blockly.Arduino.definitions_['declare_HD_MIDI_' + value_port] = 'HD_MIDI HD_MIDI_' + value_port + '(' + value_port + ');'
    Blockly.Arduino.setups_['declare_HD_MIDI_' + value_port] = 'HD_MIDI_' + value_port + '.begin();'
    if (value_channel.match(/^-?\d+$/)) {
        value_channel > 15 ? value_channel = 15 : value_channel < 0 ? value_channel = 0 : '';
        // If the index is a naked number, decrement it right now.
        value_channel = '0xc' + parseInt(value_channel, 10).toString(16);
    } else {
        // If the index is dynamic, decrement it in code.
        value_channel = '0xc0+' + value_channel;
    }
    if (value_type.match(/^-?\d+(?:\.\d+)?$/)) {
        value_type > 127 ? value_type = 127 : value_type < 0 ? value_type = 0 : '';
        value_type = '0x' + parseInt(value_type, 10).toString(16);
    }
    var code = 'HD_MIDI_' + value_port + '.Send(' + value_channel + ',' + value_type + ',' + value_type + ');\n';
    return code;
};
Blockly.Arduino['hardware_midi_send'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_channel = Blockly.Arduino.valueToCode(block, 'channel', Blockly.Arduino.ORDER_ATOMIC);
    var value_scale = Blockly.Arduino.valueToCode(block, 'scale', Blockly.Arduino.ORDER_ATOMIC);
    var value_diacritical = Blockly.Arduino.valueToCode(block, 'diacritical', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_hdmidi'] = '#include "myLib/hdmidi.h"'
    Blockly.Arduino.definitions_['declare_HD_MIDI_' + value_port] = 'HD_MIDI HD_MIDI_' + value_port + '(' + value_port + ');'
    Blockly.Arduino.setups_['declare_HD_MIDI_' + value_port] = 'HD_MIDI_' + value_port + '.begin();'
    if (value_channel.match(/^-?\d+$/)) {
        value_channel > 15 ? value_channel = 15 : value_channel < 0 ? value_channel = 0 : '';
        // If the index is a naked number, decrement it right now.
        value_channel = '0x9' + parseInt(value_channel, 10).toString(16);
    } else {
        // If the index is dynamic, decrement it in code.
        value_channel = '0x90+' + value_channel;
    }
    if (value_scale.match(/^-?\d+$/) && value_diacritical.match(/^-?\d+$/)) {
        // If the index is dynamic, decrement it in code.
        value_scale > 9 ? value_scale = 9 : value_scale < -1 ? value_scale = -1 : '';
        value_diacritical > 11 ? value_diacritical = 11 : value_diacritical < 0 ? value_diacritical = 0 : '';
        var note = (parseInt(value_scale, 10) + 1) * 12 + parseInt(value_diacritical, 10);
        note = '0x' + parseInt(note, 10).toString(16);
    } else if (value_scale.match(/^-?\d+$/)) {
        // If the index is dynamic, decrement it in code.
        value_scale > 9 ? value_scale = 9 : value_scale < -1 ? value_scale = -1 : '';
        var note = '0x' + ((parseInt(value_scale, 10) + 1) * 12).toString(16) + '+' + value_diacritical;
    } else if (value_diacritical.match(/^-?\d+$/)) {
        // If the index is dynamic, decrement it in code.
        value_diacritical > 11 ? value_diacritical = 11 : value_diacritical < 0 ? value_diacritical = 0 : '';
        var note = '('+ value_scale + '+1)*0xc+' + parseInt(value_diacritical, 10);
    } else {
        var note = '('+ value_scale + '+1)*0xc+' + '0x' + value_diacritical.toString(16);
    }
    if (value_vol.match(/^-?\d+$/)) {
        value_vol > 127 ? value_vol = 127 : value_vol < 0 ? value_vol = 0 : '';
        value_vol = '0x' + parseInt(value_vol, 10).toString(16);
    }
    var code = 'HD_MIDI_' + value_port + '.Send(' + value_channel + ',' + note + ',' + value_vol + ');\n';
    return code;
};
Blockly.Arduino['hardware_midi_send_percussion'] = function(block) {
    var value_port = Blockly.Arduino.valueToCode(block, 'port', Blockly.Arduino.ORDER_ATOMIC);
    var value_type = Blockly.Arduino.valueToCode(block, 'type', Blockly.Arduino.ORDER_ATOMIC);
    var value_vol = Blockly.Arduino.valueToCode(block, 'vol', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_hdmidi'] = '#include "myLib/hdmidi.h"'
    Blockly.Arduino.definitions_['declare_HD_MIDI_' + value_port] = 'HD_MIDI HD_MIDI_' + value_port + '(' + value_port + ');'
    Blockly.Arduino.setups_['declare_HD_MIDI_' + value_port] = 'HD_MIDI_' + value_port + '.begin();'
    if (value_type.match(/^-?\d+$/)) {
        value_type > 127 ? value_type = 127 : value_type < 0 ? value_type = 0 : '';
        value_type = '0x' + parseInt(value_type, 10).toString(16);
    }
    if (value_vol.match(/^-?\d+$/)) {
        value_vol > 127 ? value_vol = 127 : value_vol < 0 ? value_vol = 0 : '';
        value_vol = '0x' + parseInt(value_vol, 10).toString(16);
    }
    var code = 'HD_MIDI_' + value_port + '.Send(0x99,' + value_type + ',' + value_vol + ');\n';
    return code;
};
Blockly.Arduino['midi_diacritical'] = Blockly.Arduino['midi_scale'] = Blockly.Arduino['midi_timbre_percussion'] = Blockly.Arduino['midi_timbre'] = Blockly.Arduino['midi_channel'] = function (block) {
    var code = block.getFieldValue('value');
    return [code, Blockly.Arduino.ORDER_ATOMIC];
};
