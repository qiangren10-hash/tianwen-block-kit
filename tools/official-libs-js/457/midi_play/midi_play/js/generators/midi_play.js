Blockly.Arduino['midi_demo_4'] = function(block) {
    var number_dem0_4 = block.getFieldValue('dem0_4');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.play_demo(4,'+ number_dem0_4 + ');\n';
    return code;
};
Blockly.Arduino['midi_play_diy'] = function(block) {
    var number_diy_play = block.getFieldValue('diy_play');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.play_diy(midi_array ,(sizeof(midi_array) / sizeof(midi_array[0])),' + number_diy_play +');//自定义代码\n';
    return code;
};
Blockly.Arduino['midi_diy'] = function(block) {
    var text_midi = block.getFieldValue('midi');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'int midi_array[] ={'+text_midi+'};\n'] = 'int midi_array[] ={'+text_midi+'};\n'
    var code = '\n';
    return code;
};
Blockly.Arduino['midi_beat1'] = function(block) {
    var number_beat1 = block.getFieldValue('beat1');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.beat1('+ number_beat1 + ');\n';
    return code;
};
Blockly.Arduino['midi_beat0'] = function(block) {
    var number_beat0 = block.getFieldValue('beat0');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.beat0('+ number_beat0 + ');\n';
    return code;
};
Blockly.Arduino['midi_demo_0'] = function(block) {
    var number_mod_0 = block.getFieldValue('mod_0');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.play_demo(0,'+ number_mod_0 + ');\n';
    return code;
};
Blockly.Arduino['midi_demo_3'] = function(block) {
    var number_mod_3 = block.getFieldValue('mod_3');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.play_demo(3,'+ number_mod_3 + ');\n';
    return code;
};
Blockly.Arduino['midi_demo_2'] = function(block) {
    var number_mod_2 = block.getFieldValue('mod_2');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.play_demo(2,'+ number_mod_2 + ');\n';
    return code;
};
Blockly.Arduino['midi_demo_1'] = function(block) {
    var number_mod_1 = block.getFieldValue('mod_1');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.play_demo(1,'+ number_mod_1 + ');\n';
    return code;
};
Blockly.Arduino['midi_play'] = function(block) {
    var dropdown_onte = block.getFieldValue('onte');
    var number_midi_time = block.getFieldValue('midi_time');
    // TODO: Assemble Arduino into code variable.
    var code = 'midi.play('+ dropdown_onte +','+ number_midi_time+');//自定义代码\n';
    return code;
};
Blockly.Arduino['midi_init'] = function(block) {
    var dropdown_init = block.getFieldValue('init');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'MIDI'] = '#include "' + 'MIDI.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'MIDI midi = MIDI_'+dropdown_init+');__自定义代码\n'] = 'MIDI midi = MIDI('+dropdown_init+');//自定义代码\n'
    return '';
};
