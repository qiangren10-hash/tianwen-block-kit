Blockly.Arduino['rc522_init'] = function(block) {
    var value_nss = Blockly.Arduino.valueToCode(block, 'NSS', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_mosi = Blockly.Arduino.valueToCode(block, 'MOSI', Blockly.Arduino.ORDER_ATOMIC);
    var value_miso = Blockly.Arduino.valueToCode(block, 'MISO', Blockly.Arduino.ORDER_ATOMIC);
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['class_rc522'] = 'RC522 rc522('+value_nss +','+value_sck +','+value_mosi +','+value_miso +','+ value_rst +');\n';
    var code = 'rc522.begin();//RC522初始化\n';
    return code;
};
Blockly.Arduino['rc522_pcd_code'] = function(block) {
    var dropdown_code = block.getFieldValue('code');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    var code = dropdown_code;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_request'] = function(block) {
    var text_ptagtype = block.getFieldValue('pTagType');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8_t rc522_pcd_status;';
    var code = 'rc522.rc522_pcd_request(0x52,' + text_ptagtype + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_anticoll'] = function(block) {
    var text_psnr = block.getFieldValue('pSnr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8_t rc522_pcd_status;';
    var code = 'rc522.rc522_pcd_anticoll(' + text_psnr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_select'] = function(block) {
    var text_psnr = block.getFieldValue('pSnr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8_t rc522_pcd_status;';
    var code = 'rc522.rc522_pcd_select(' + text_psnr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_auth_state'] = function(block) {
    var dropdown_auth_mode = block.getFieldValue('auth_mode');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pkey = block.getFieldValue('pKey');
    var text_psnr = block.getFieldValue('pSnr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8_t rc522_pcd_status;';
    var code = 'rc522.rc522_pcd_auth_state('+ dropdown_auth_mode + ',' + value_addr + ',' + text_pkey + ',' + text_psnr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_read'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pdata = block.getFieldValue('pData');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8_t rc522_pcd_status;';
    var code = 'rc522.rc522_pcd_read(' + value_addr + ',' + text_pdata + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_write'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pdata = block.getFieldValue('pData');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8_t rc522_pcd_status;';
    var code = 'rc522.rc522_pcd_write(' + value_addr + ',' + text_pdata + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_value'] = function(block) {
    var dropdown_dd_mode = block.getFieldValue('dd_mode');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pvalue = block.getFieldValue('pValue');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    var code = 'rc522.rc522_pcd_value(' + dropdown_dd_mode + ',' + value_addr + ',' + text_pvalue + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_bak_value'] = function(block) {
    var value_sourceaddr = Blockly.Arduino.valueToCode(block, 'sourceaddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_goaladdr = Blockly.Arduino.valueToCode(block, 'goaladdr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/RC522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8_t rc522_pcd_status;';
    var code = 'rc522.rc522_pcd_bak_value(' + value_sourceaddr + ',' + value_goaladdr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
