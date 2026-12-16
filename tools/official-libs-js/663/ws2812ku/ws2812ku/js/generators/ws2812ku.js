Blockly.Arduino['ws2812int'] = function(block) {
    var value_w2 = Blockly.Arduino.valueToCode(block, 'W2', Blockly.Arduino.ORDER_ATOMIC);
    var value_sh2 = Blockly.Arduino.valueToCode(block, 'SH2', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'W2C ' + value_w2] = '#define ' + 'W2C ' + value_w2
    Blockly.Arduino.definitions_['define_' + 'SHU2 ' + value_sh2] = '#define ' + 'SHU2 ' + value_sh2
    return '';
};
Blockly.Arduino['ws2812send1'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'uint8 ko,si,sj,sk,temp;W2C = 0;for(si=0;si<15;si++){for(sj=0;sj<20;sj++){;}}for (si = 0; si <SHU2; si = si + 1) {for (sj = 0; sj < 3; sj = sj + 1) {temp = ws[si][sj];for (sk = 0; sk < 8; sk = sk + 1) {if((temp&0x80) == 0x80){W2C = 1;for (ko = 0; ko < 14; ko = ko + 1) {_nop_();}W2C = 0;for (ko = 0; ko < 10; ko = ko + 1) {_nop_();}}else{W2C = 1;for (ko = 0; ko < 1; ko = ko + 1) {_nop_();}W2C = 0;for (ko = 0; ko < 14; ko = ko + 1) {_nop_();}}temp = (temp<<1);}}} W2C = 0;for(si=0;si<15;si++){for(sj=0;sj<20;sj++){;}}';
    return code;
};
Blockly.Arduino['ws2812send2'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'uint16 si;uint8 ko,sj,sk,temp;W2C = 0;for(si=0;si<15;si++){for(sj=0;sj<20;sj++){;}}for (si = 0; si <SHU2; si = si + 1) {for (sj = 0; sj < 3; sj = sj + 1) {temp = ws[si][sj];for (sk = 0; sk < 8; sk = sk + 1) {if((temp&0x80) == 0x80){W2C = 1;for (ko = 0; ko < 14; ko = ko + 1) {_nop_();}W2C = 0;for (ko = 0; ko < 10; ko = ko + 1) {_nop_();}}else{W2C = 1;for (ko = 0; ko < 1; ko = ko + 1) {_nop_();}W2C = 0;for (ko = 0; ko < 14; ko = ko + 1) {_nop_();}}temp = (temp<<1);}}}W2C = 0;for(si=0;si<15;si++){for(sj=0;sj<20;sj++){;}}';
    return code;
};
Blockly.Arduino['qingling1'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'uint8 ql;for (ql = 0; ql <SHU2; ql = ql + 1) {ws[ql][0]=0;ws[ql][1]=0;ws[ql][2]=0;}';
    return code;
};
Blockly.Arduino['qingling2'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'uint16 ql;for(ql = 0; ql <SHU2; ql = ql + 1) {ws[ql][0]=0;ws[ql][1]=0;ws[ql][2]=0;}';
    return code;
};
