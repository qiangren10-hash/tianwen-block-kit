Blockly.Arduino['ad2'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'P_SW2 |= 0x80;ADCTIM = 0x3f;P_SW2 &= 0x7f;ADCCFG = 0x2F;CLKDIV |=0x20;ADC_CONTR = 0x80;\n';
    return code;
};
Blockly.Arduino['adp10'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'ADC_CONTR |= 0x40;_nop_();_nop_();while (!(ADC_CONTR & 0x20));ADC_CONTR &= ~0x20;AD= ADC_RES*256+ADC_RESL;\n';
    return code;
};
Blockly.Arduino['adp11'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'ADC_CONTR |= 0x41;_nop_();_nop_();while (!(ADC_CONTR & 0x20));ADC_CONTR &= ~0x20;AD= ADC_RES*256+ADC_RESL;\n';
    return code;
};
