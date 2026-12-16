Blockly.Arduino['wakeup'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.wakeUp();\n';
    return code;
};
Blockly.Arduino['w25qx_powerdown'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.powerDown();\n';
    return code;
};
Blockly.Arduino['w25qx_erasesector'] = function(block) {
    var value_sector = Blockly.Arduino.valueToCode(block, 'Sector', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.eraseSector('+ value_sector  +');\n';
    return code;
};
Blockly.Arduino['w25qx_eraseblock'] = function(block) {
    var value_block = Blockly.Arduino.valueToCode(block, 'block', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.eraseblock('+value_block  +');\n';
    return code;
};
Blockly.Arduino['w25qx_erasechip'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.eraseChip();\n';
    return code;
};
Blockly.Arduino['w25qx_write'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.w25qxx_write(' + value_addr + ',' + text_buf + ',' + value_len + ');' + '\n';
    return code;
};
Blockly.Arduino['w25qx_read'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_len = Blockly.Arduino.valueToCode(block, 'len', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.read(' + value_addr + ',' + text_buf + ',' + value_len + ');' + '\n';
    return code;
};
Blockly.Arduino['w25q_soft_init'] = function(block) {
    var value_cs_pin = Blockly.Arduino.valueToCode(block, 'CS_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck_pin = Blockly.Arduino.valueToCode(block, 'SCK_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_mosi_pin = Blockly.Arduino.valueToCode(block, 'MOSI_PIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_miso_pin = Blockly.Arduino.valueToCode(block, 'MISO_PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'W25Qxx_USE_HARDSPI  1'] = '#define ' + 'W25Qxx_USE_HARDSPI  0'
        Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
        Blockly.Arduino.definitions_['var_declare_' + 'W25Qxx W25Qx_dev_' + value_cs_pin + ''] = 'W25Qxx W25Qx_dev(' + value_cs_pin + ','+ value_sck_pin  + ','+ value_mosi_pin  + ','+ value_miso_pin  +');'
        Blockly.Arduino.setups_['W25Qx_dev_begin'] = 'W25Qx_dev.begin();'
    return '';
};
Blockly.Arduino['id_read'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = 'W25Qx_dev.readId()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['id_control'] = function(block) {
    var dropdown_devid = block.getFieldValue('devid');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_W25Qxx'] = '#include "' + 'myLib/W25Qxx.h' + '"'
    var code = dropdown_devid;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
