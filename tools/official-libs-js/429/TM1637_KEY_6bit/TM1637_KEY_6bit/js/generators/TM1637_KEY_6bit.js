Blockly.Arduino['tm1637key_6bit'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'unsigned char ScanKey_void) {unsigned char rekey_i;tm1637_start_);tm1637_send_byte_0x42);tm1637_wait_ack_); TM1637_SDA_6bit=1;for_i=0;i<8;i++){ TM1637_SCL_6bit=0;rekey=rekey>>1;tm1637_delay_us_30);TM1637_SCL_6bit=1;if_TM1637_SDA_6bit){rekey=rekey|0x80;}else{rekey=rekey|0x00;}tm1637_delay_us_30);}tm1637_wait_ack_);tm1637_stop_); return _rekey);}'] = 'unsigned char ScanKey(void) {unsigned char rekey,i;tm1637_start();tm1637_send_byte(0x42);tm1637_wait_ack(); TM1637_SDA_6bit=1;for(i=0;i<8;i++){ TM1637_SCL_6bit=0;rekey=rekey>>1;tm1637_delay_us(30);TM1637_SCL_6bit=1;if(TM1637_SDA_6bit){rekey=rekey|0x80;}else{rekey=rekey|0x00;}tm1637_delay_us(30);}tm1637_wait_ack();tm1637_stop(); return (rekey);}'
    var code = 'ScanKey()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
