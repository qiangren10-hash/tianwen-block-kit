Blockly.Arduino['eprq'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'IAP_CONTR = 0x80;IAP_TPS = 33;IAP_CMD = 3;IAP_ADDRL = 0x0000;IAP_ADDRH = 0x0000 >> 8;IAP_TRIG = 0x5a;IAP_TRIG = 0xa5;_nop_();IAP_CONTR = 0;IAP_CMD = 0;IAP_TRIG = 0;IAP_ADDRH = 0x80;IAP_ADDRL = 0;\n';
    return code;
};
Blockly.Arduino['eprdu'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'IAP_CONTR = 0x80;IAP_TPS = 33;IAP_CMD = 1;IAP_ADDRL = addr;IAP_ADDRH = addr >> 8;IAP_TRIG = 0x5a;IAP_TRIG = 0xa5;_nop_();dat = IAP_DATA;IAP_CONTR = 0;IAP_CMD = 0;IAP_TRIG = 0;IAP_ADDRH = 0x80;IAP_ADDRL = 0;\n';
    return code;
};
Blockly.Arduino['eprxie'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'IAP_CONTR = 0x80;IAP_TPS = 33;IAP_CMD = 2;IAP_ADDRL = addr;IAP_ADDRH = addr >> 8;IAP_DATA = dat;IAP_TRIG = 0x5a;IAP_TRIG = 0xa5;_nop_();IAP_CONTR = 0;IAP_CMD = 0;IAP_TRIG = 0;IAP_ADDRH = 0x80;IAP_ADDRL = 0;\n';
    return code;
};
