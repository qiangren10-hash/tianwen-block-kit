Blockly.Arduino['dmaiicint'] = function(block) {
    var value_dmai2caddr = Blockly.Arduino.valueToCode(block, 'dmai2caddr', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_pinset = block.getFieldValue('pinset');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '  HARDIIC_IICX ' + dropdown_pinset] = '#define ' + '  HARDIIC_IICX ' + dropdown_pinset
    Blockly.Arduino.definitions_['define_' + '  DMA_SLAW ' + value_dmai2caddr] = '#define ' + '  DMA_SLAW ' + value_dmai2caddr
    Blockly.Arduino.definitions_['include_' + 'myLib_DMA_I2C'] = '#include "' + 'myLib/DMA_I2C.h' + '"'
    var code = 'dma_iic_init();' + '\n';
    return code;
};
Blockly.Arduino['i2c_zhidu_nby'] = function(block) {
    var value_i2c_zhudizhi = Blockly.Arduino.valueToCode(block, 'i2c_zhudizhi', Blockly.Arduino.ORDER_ATOMIC);
    var value_i2c_jicunqi = Blockly.Arduino.valueToCode(block, 'i2c_jicunqi', Blockly.Arduino.ORDER_ATOMIC);
    var text_i2cshuzhu = block.getFieldValue('i2cshuzhu');
    var value_i2c_shuzhuchangdu = Blockly.Arduino.valueToCode(block, 'i2c_shuzhuchangdu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_read_nbyte(' + value_i2c_zhudizhi + ',' + value_i2c_jicunqi + ',' + text_i2cshuzhu + ',' + value_i2c_shuzhuchangdu + ');' + '\n';
    return code;
};
Blockly.Arduino['i2c_acks'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_ack();' + '\n';
    return code;
};
Blockly.Arduino['i2c_sends'] = function(block) {
    var value_i2caddr = Blockly.Arduino.valueToCode(block, 'i2caddr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_send_byte(' + value_i2caddr + '); ' + '\n';
    return code;
};
Blockly.Arduino['i2c_start'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_start(); ' + ' ' + '\n';
    return code;
};
Blockly.Arduino['wniicdev_suoming'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    return null;
};
Blockly.Arduino['wniic_init'] = function(block) {
    var text_initname = block.getFieldValue('initname');
    var value_sladdr = Blockly.Arduino.valueToCode(block, 'sladdr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + ' ' + text_initname + 'sladdr     ' + value_sladdr] = '#define ' + ' ' + text_initname + 'sladdr     ' + value_sladdr
    Blockly.Arduino.definitions_['include_' + 'softiic'] = '#include "' + 'softiic.h' + '"'
    var code = 'softiic_init();' + '\n';
    return code;
};
Blockly.Arduino['wniic_du'] = function(block) {
    var text_duslaname = block.getFieldValue('duslaname');
    var value_dujicunaddr = Blockly.Arduino.valueToCode(block, 'dujicunaddr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'uint8    wn_readbyte' + '_uint8 dcv__uint8 add) {uint8 dat; softiic_start_); softiic_send_byte_dcv_);       softiic_wait_ack_); softiic_send_byte_add); softiic_wait_ack_); softiic_start_); softiic_send_byte_dcv_+1);	 softiic_wait_ack_); dat=softiic_read_byte_); softiic_nack_); softiic_stop_); return  dat;} \n'] = 'uint8    wn_readbyte' + '(uint8 dcv_,uint8 add) {uint8 dat; softiic_start(); softiic_send_byte(dcv_);       softiic_wait_ack(); softiic_send_byte(add); softiic_wait_ack(); softiic_start(); softiic_send_byte(dcv_+1);	 softiic_wait_ack(); dat=softiic_read_byte(); softiic_nack(); softiic_stop(); return  dat;} \n'
    var code = 'wn_readbyte(' + text_duslaname + 'sladdr,' + value_dujicunaddr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['wniic_xie'] = function(block) {
    var text_xieslaname = block.getFieldValue('xieslaname');
    var value_xiejicunaddr = Blockly.Arduino.valueToCode(block, 'xiejicunaddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_xiejicunchar = Blockly.Arduino.valueToCode(block, 'xiejicunchar', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + 'void  wn_writebyte' + '_uint8 dcv__uint8 add_ uint8 date){softiic_start_); softiic_send_byte_dcv_); softiic_wait_ack_); softiic_send_byte_add); softiic_wait_ack_); softiic_send_byte_date); softiic_wait_ack_); softiic_stop_);} \n'] = 'void  wn_writebyte' + '(uint8 dcv_,uint8 add, uint8 date){softiic_start(); softiic_send_byte(dcv_); softiic_wait_ack(); softiic_send_byte(add); softiic_wait_ack(); softiic_send_byte(date); softiic_wait_ack(); softiic_stop();} \n'
    var code = 'wn_writebyte(' + text_xieslaname + 'sladdr,' + value_xiejicunaddr + ',' + value_xiejicunchar + ');' + '\n';
    return code;
};
Blockly.Arduino['i2c_nacks'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_nack();' + '\n';
    return code;
};
Blockly.Arduino['i2c_wait_acksrebak'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_wait_ack()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['i2c_stop'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_stop(); ' + '\n';
    return code;
};
Blockly.Arduino['i2c_zhixie_nby'] = function(block) {
    var value_i2c_zhudizhi = Blockly.Arduino.valueToCode(block, 'i2c_zhudizhi', Blockly.Arduino.ORDER_ATOMIC);
    var value_i2c_jicunqi = Blockly.Arduino.valueToCode(block, 'i2c_jicunqi', Blockly.Arduino.ORDER_ATOMIC);
    var text_i2cshuzhu = block.getFieldValue('i2cshuzhu');
    var value_i2c_shuzhuchangdu = Blockly.Arduino.valueToCode(block, 'i2c_shuzhuchangdu', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_write_nbyte(' + value_i2c_zhudizhi + ',' + value_i2c_jicunqi + ',' + text_i2cshuzhu + ',' + value_i2c_shuzhuchangdu + ');' + '\n';
    return code;
};
Blockly.Arduino['i2c_wait_acks'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_wait_ack();' + '\n';
    return code;
};
Blockly.Arduino['dmaiiccon'] = function(block) {
    var value_dmai2caddr = Blockly.Arduino.valueToCode(block, 'dmai2caddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_dmai2crtsize = Blockly.Arduino.valueToCode(block, 'dmai2crtsize', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '  DMA_DMARTXBUF ' + value_dmai2crtsize] = '#define ' + '  DMA_DMARTXBUF ' + value_dmai2crtsize
    Blockly.Arduino.definitions_['define_' + '  DMA_DMARTXSIZE ' + value_dmai2crtsize] = '#define ' + '  DMA_DMARTXSIZE ' + value_dmai2crtsize
    var code = 'dma_iic_config();' + '\n';
    return code;
};
Blockly.Arduino['dmaiicwrite'] = function(block) {
    var value_dmai2caddr = Blockly.Arduino.valueToCode(block, 'dmai2caddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_dmai2crtsize = Blockly.Arduino.valueToCode(block, 'dmai2crtsize', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'DMA_WriteNbyte(' + value_dmai2caddr + ',' + value_dmai2crtsize + ');' + '\n';
    return code;
};
Blockly.Arduino['dmaiicread'] = function(block) {
    var value_dmai2caddr = Blockly.Arduino.valueToCode(block, 'dmai2caddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_dmai2crtsize = Blockly.Arduino.valueToCode(block, 'dmai2crtsize', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'DMA_I2C_ReadNbyte(' + value_dmai2caddr + ',' + value_dmai2crtsize + ');' + '\n';
    return code;
};
Blockly.Arduino['dmaiicinterr24'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'I2C_Interrupt(' + ');' + '\n';
    return code;
};
Blockly.Arduino['dmaiicinterr13'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'I2C_DMA_Interrupt(' + ');' + '\n';
    return code;
};
Blockly.Arduino['i2c_read_byte_cbak'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'softiic_read_byte()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
