Blockly.Arduino['tm1650key'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'softiic'] = '#include "' + 'softiic.h' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'unsigned char ScanKey_void){unsigned char rekey_i;softiic_start_); softiic_send_byte_0x49);softiic_wait_ack_);SOFTIIC_SDA=1; for_i=0;i<8;i++){ SOFTIIC_SCL=0;rekey=rekey>>1; delay_us_30);SOFTIIC_SCL=1;if_SOFTIIC_SDA){rekey=rekey|0x80;} else{rekey=rekey|0x00;}delay_us_30);}softiic_wait_ack_);softiic_stop_);return _rekey);}'] = 'unsigned char ScanKey(void){unsigned char rekey,i;softiic_start(); softiic_send_byte(0x49);softiic_wait_ack();SOFTIIC_SDA=1; for(i=0;i<8;i++){ SOFTIIC_SCL=0;rekey=rekey>>1; delay_us(30);SOFTIIC_SCL=1;if(SOFTIIC_SDA){rekey=rekey|0x80;} else{rekey=rekey|0x00;}delay_us(30);}softiic_wait_ack();softiic_stop();return (rekey);}'
    var code = 'ScanKey()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
