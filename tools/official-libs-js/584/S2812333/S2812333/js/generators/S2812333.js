Blockly.Arduino['ws2812_demo_33'] = function(block) {
    var number_spd = block.getFieldValue('spd');
    var dropdown_pin = block.getFieldValue('pin');
    // TODO: Assemble Arduino into code variable.
    var code = 'ws2812.rainbow('+number_apd+','+dropdown_pin+');\n';
    return code;
};
