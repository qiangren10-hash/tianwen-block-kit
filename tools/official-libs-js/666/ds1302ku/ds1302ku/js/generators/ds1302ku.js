Blockly.Arduino['ds1302int'] = function(block) {
    var value_ds5 = Blockly.Arduino.valueToCode(block, 'DS5', Blockly.Arduino.ORDER_ATOMIC);
    var value_ds6 = Blockly.Arduino.valueToCode(block, 'DS6', Blockly.Arduino.ORDER_ATOMIC);
    var value_ds7 = Blockly.Arduino.valueToCode(block, 'DS7', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'D_S5 ' + value_ds5] = '#define ' + 'D_S5 ' + value_ds5
    Blockly.Arduino.definitions_['define_' + 'D_S6 ' + value_ds6] = '#define ' + 'D_S6 ' + value_ds6
    Blockly.Arduino.definitions_['define_' + 'D_S7 ' + value_ds7] = '#define ' + 'D_S7 ' + value_ds7
    return '';
};
Blockly.Arduino['dswrite'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'uint8 dsn1,dsn,dsaddr,dsdat;dsaddr=0x8E;dsdat=0x00;D_S5= 0;_nop_();D_S7 = 0;_nop_();D_S5 = 1;_nop_();for (dsn = 0; dsn < 8; dsn = dsn + 1) {D_S6 = (dsaddr&0x01);dsaddr = (dsaddr>>1);D_S7 = 1;_nop_();D_S7 = 0;_nop_();}for (dsn = 0; dsn < 8; dsn = dsn + 1) {D_S6 = (dsdat&0x01);dsdat = (dsdat>>1); D_S7 = 1;_nop_();D_S7 = 0;_nop_();}D_S5 = 0;_nop_();for (dsn1 = 0; dsn1 < 7; dsn1 = dsn1 + 1) {dsaddr=0x80+2*dsn1;dsdat=TIME[dsn1];D_S5= 0;_nop_();D_S7 = 0;_nop_();D_S5 = 1;_nop_();for (dsn = 0; dsn < 8; dsn = dsn + 1) {D_S6 = (dsaddr&0x01);dsaddr = (dsaddr>>1);D_S7 = 1;_nop_();D_S7 = 0;_nop_();}for (dsn = 0; dsn < 8; dsn = dsn + 1) {D_S6 = (dsdat&0x01);dsdat = (dsdat>>1); D_S7 = 1;_nop_();D_S7 = 0;_nop_();}D_S5 = 0;_nop_(); }dsaddr=0x8E;dsdat=0x80;D_S5= 0;_nop_();D_S7 = 0;_nop_();D_S5 = 1;_nop_();for (dsn = 0; dsn < 8; dsn = dsn + 1) {D_S6 = (dsaddr&0x01);dsaddr = (dsaddr>>1);D_S7 = 1;_nop_();D_S7 = 0;_nop_();}for (dsn = 0; dsn < 8; dsn = dsn + 1) {D_S6 = (dsdat&0x01);dsdat = (dsdat>>1); D_S7 = 1;_nop_();D_S7 = 0;_nop_();}D_S5 = 0;_nop_();';
    return code;
};
Blockly.Arduino['dsread'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'uint8 dsn1,dsn,dsdat1,dsdat2,dsaddr1;for(dsn1=0;dsn1<7;dsn1=dsn1+1) {dsaddr1=0x81+2*dsn1;D_S5=0;_nop_();D_S7=0;_nop_();D_S5=1;_nop_();for(dsn=0; dsn<8;dsn=dsn+1){D_S6=(dsaddr1&0x01);dsaddr1=(dsaddr1>>1);D_S7=1;_nop_();D_S7= 0;_nop_();}_nop_();for(dsn=0;dsn<8;dsn=dsn+1){dsdat2=D_S6;dsdat1=((dsdat1>>1)|(dsdat2<<7));D_S7=1;_nop_();D_S7=0;_nop_();}D_S5=0;_nop_();D_S7=1;_nop_();D_S6=0;_nop_();D_S6=1;_nop_();TIME[dsn1]=dsdat1;}';
    return code;
};
