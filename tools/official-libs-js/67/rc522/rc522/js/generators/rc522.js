Blockly.Arduino['rc522_init'] = function(block) {
    var value_rst = Blockly.Arduino.valueToCode(block, 'RST', Blockly.Arduino.ORDER_ATOMIC);
    var value_nss = Blockly.Arduino.valueToCode(block, 'NSS', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_miso = Blockly.Arduino.valueToCode(block, 'MISO', Blockly.Arduino.ORDER_ATOMIC);
    var value_mosi = Blockly.Arduino.valueToCode(block, 'MOSI', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
        var SCK_port = value_sck.slice(0, 2);
    var SCK_pin = 0x01 << value_sck.slice(3);
    if (SCK_pin < 0x10) {
        SCK_pin = "0x0" + SCK_pin.toString(16);
    } else {
        SCK_pin = "0x" + SCK_pin.toString(16);
    }
    var MISO_port = value_miso.slice(0, 2);
    var MISO_pin = 0x01 << value_miso.slice(3);
    if (MISO_pin < 0x10) {
        MISO_pin = "0x0" + MISO_pin.toString(16);
    } else {
        MISO_pin = "0x" + MISO_pin.toString(16);
    }
    var MOSI_port = value_mosi.slice(0, 2);
    var MOSI_pin = 0x01 << value_mosi.slice(3);
    if (MOSI_pin < 0x10) {
        MOSI_pin = "0x0" + MOSI_pin.toString(16);
    } else {
        MOSI_pin = "0x" + MOSI_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_SOFTSPI_SCK_PIN'] = '#define SOFTSPI_SCK_PIN  ' + value_sck;
    Blockly.Arduino.definitions_['define_SOFTSPI_SCK_MODE'] = '#define SOFTSPI_SCK_MODE {' + SCK_port + 'M1&=~' + SCK_pin + ';' + SCK_port + 'M0&=~' + SCK_pin + ';}//' + value_sck + '双向IO口';
    Blockly.Arduino.definitions_['define_SOFTSPI_MISO_PIN'] = '#define SOFTSPI_MISO_PIN ' + value_miso;
    Blockly.Arduino.definitions_['define_SOFTSPI_MISO_MODE'] = '#define SOFTSPI_MISO_MODE {' + MISO_port + 'M1&=~' + MISO_pin + ';' + MISO_port + 'M0&=~' + MISO_pin + ';}//' + value_miso + '双向IO口';
    Blockly.Arduino.definitions_['define_SOFTSPI_MOSI_PIN'] = '#define SOFTSPI_MOSI_PIN ' + value_mosi;
    Blockly.Arduino.definitions_['define_SOFTSPI_MOSI_MODE'] = '#define SOFTSPI_MOSI_MODE {' + MOSI_port + 'M1&=~' + MOSI_pin + ';' + MOSI_port + 'M0&=~' + MOSI_pin + ';}//' + value_mosi + '双向IO口';
    var RST_port = value_rst.slice(0, 2);
    var RST_pin = 0x01 << value_rst.slice(3);
    if (RST_pin < 0x10) {
      RST_pin = "0x0" + RST_pin.toString(16);
    } else {
      RST_pin = "0x" + RST_pin.toString(16);
    }
    var NSS_port = value_nss.slice(0, 2);
    var NSS_pin = 0x01 << value_nss.slice(3);
    if (NSS_pin < 0x10) {
      NSS_pin = "0x0" + NSS_pin.toString(16);
    } else {
      NSS_pin = "0x" + NSS_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_RC522_RST'] = '#define RC522_RST ' + value_rst;
    Blockly.Arduino.definitions_['define_RC522_RST_MODE'] = '#define RC522_RST_MODE {' + RST_port + 'M1&=~' + RST_pin + ';' + RST_port + 'M0&=~' + RST_pin + ';}//' + value_rst + '双向IO口';
    Blockly.Arduino.definitions_['define_RC522_NSS'] = '#define RC522_NSS ' + value_nss;
    Blockly.Arduino.definitions_['define_rc522_NSS_MODE'] = '#define RC522_NSS_MODE {' + NSS_port + 'M1&=~' + NSS_pin + ';' + NSS_port + 'M0&=~' + NSS_pin + ';}//' + value_nss + '双向IO口';
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    var code = 'rc522_init();//RC522初始化\n';
    return code;
};
Blockly.Arduino['rc522_pcd_code'] = function(block) {
    var dropdown_code = block.getFieldValue('code');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    var code = dropdown_code;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_request'] = function(block) {
    var text_ptagtype = block.getFieldValue('pTagType');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_request(0x52,' + text_ptagtype + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_anticoll'] = function(block) {
    var text_psnr = block.getFieldValue('pSnr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_anticoll(' + text_psnr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_select'] = function(block) {
    var text_psnr = block.getFieldValue('pSnr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_select(' + text_psnr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_auth_state'] = function(block) {
    var dropdown_auth_mode = block.getFieldValue('auth_mode');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pkey = block.getFieldValue('pKey');
    var text_psnr = block.getFieldValue('pSnr');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_auth_state('+ dropdown_auth_mode + ',' + value_addr + ',' + text_pkey + ',' + text_psnr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_read'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pdata = block.getFieldValue('pData');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_read(' + value_addr + ',' + text_pdata + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_write'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pdata = block.getFieldValue('pData');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_write(' + value_addr + ',' + text_pdata + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_value'] = function(block) {
    var dropdown_dd_mode = block.getFieldValue('dd_mode');
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var text_pvalue = block.getFieldValue('pValue');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_value(' + dropdown_dd_mode + ',' + value_addr + ',' + text_pvalue + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['rc522_pcd_bak_value'] = function(block) {
    var value_sourceaddr = Blockly.Arduino.valueToCode(block, 'sourceaddr', Blockly.Arduino.ORDER_ATOMIC);
    var value_goaladdr = Blockly.Arduino.valueToCode(block, 'goaladdr', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_rc522'] = '#include "mylib/rc522.h"';
    Blockly.Arduino.definitions_['vardeclare_rc522_pcd_status'] = 'int8 rc522_pcd_status;';
    var code = 'rc522_pcd_bak_value(' + value_sourceaddr + ',' + value_goaladdr + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
