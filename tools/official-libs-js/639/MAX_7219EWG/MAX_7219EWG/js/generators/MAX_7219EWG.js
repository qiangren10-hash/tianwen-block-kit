Blockly.Arduino['stc_jilian_yinjiao'] = function(block) {
    var dropdown_duoxin = block.getFieldValue('duoxin');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_duoxin;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['stc_quankai_quanguan'] = function(block) {
    var value_quan = Blockly.Arduino.valueToCode(block, 'quan', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_mei = block.getFieldValue('mei');
    // TODO: Assemble Arduino into code variable.
    var code = 'quankai_quanguan(' + value_quan + ',' + dropdown_mei + ');' + '\n';
    return code;
};
Blockly.Arduino['stc_qing_chu_shan'] = function(block) {
    var value_shan = Blockly.Arduino.valueToCode(block, 'shan', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_wei = block.getFieldValue('wei');
    // TODO: Assemble Arduino into code variable.
    var code = 'qing_chu(' + value_shan + ',' + dropdown_wei + ');' + '\n';
    return code;
};
Blockly.Arduino['stc_xianshi_shuju'] = function(block) {
    var value_xian = Blockly.Arduino.valueToCode(block, 'xian', Blockly.Arduino.ORDER_ATOMIC);
    var value_hang = Blockly.Arduino.valueToCode(block, 'hang', Blockly.Arduino.ORDER_ATOMIC);
    var value_lie = Blockly.Arduino.valueToCode(block, 'lie', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_dian = block.getFieldValue('dian');
    // TODO: Assemble Arduino into code variable.
    var code = 'Write_hang_lie_Max7219(' + value_xian + ',' + value_hang + ',' + value_lie + ',' + dropdown_dian + ');' + '\n';
    return code;
};
Blockly.Arduino['stc_liang_du'] = function(block) {
    var dropdown_liang_du = block.getFieldValue('liang_du');
    // TODO: Assemble Arduino into code variable.
    var code = 'liang_du(' + dropdown_liang_du + ');' + '\n';
    return code;
};
Blockly.Arduino['stc_init_7219'] = function(block) {
    var value_pin_clk = Blockly.Arduino.valueToCode(block, 'PIN_CLK', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin_cs = Blockly.Arduino.valueToCode(block, 'PIN_CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_pin_din = Blockly.Arduino.valueToCode(block, 'PIN_DIN', Blockly.Arduino.ORDER_ATOMIC);
    var number_init0 = block.getFieldValue('INIT0');
    var dropdown_init1 = block.getFieldValue('INIT1');
    var dropdown_init2 = block.getFieldValue('INIT2');
    var dropdown_init3 = block.getFieldValue('INIT3');
    var dropdown_init4 = block.getFieldValue('INIT4');
    var dropdown_init5 = block.getFieldValue('INIT5');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + 'Max7219_pin_CLK          ' + value_pin_clk] = '#define ' + 'Max7219_pin_CLK          ' + value_pin_clk
    var value_pin_clk_port = value_pin_clk.slice(0, 2);
    var value_pin_clk_pin = 0x01 << value_pin_clk.slice(3);
    if (value_pin_clk_pin < 0x10) {
        value_pin_clk_pin = '0x0' + value_pin_clk_pin.toString(16);
    } else {
        value_pin_clk_pin = '0x' + value_pin_clk_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pin_CLK_MODE'] = '#define Max7219_pin_CLK_MODE {' + value_pin_clk_port + 'M1&=~' + value_pin_clk_pin + ';' + value_pin_clk_port + 'M0|=' + value_pin_clk_pin + ';} //' + value_pin_clk + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'Max7219_pin_CS           ' + value_pin_cs] = '#define ' + 'Max7219_pin_CS           ' + value_pin_cs
    var value_pin_cs_port = value_pin_cs.slice(0, 2);
    var value_pin_cs_pin = 0x01 << value_pin_cs.slice(3);
    if (value_pin_cs_pin < 0x10) {
        value_pin_cs_pin = '0x0' + value_pin_cs_pin.toString(16);
    } else {
        value_pin_cs_pin = '0x' + value_pin_cs_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pin_CS_MODE'] = '#define Max7219_pin_CS_MODE {' + value_pin_cs_port + 'M1&=~' + value_pin_cs_pin + ';' + value_pin_cs_port + 'M0|=' + value_pin_cs_pin + ';} //' + value_pin_cs + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'Max7219_pin_DIN          ' + value_pin_din] = '#define ' + 'Max7219_pin_DIN          ' + value_pin_din
    var value_pin_din_port = value_pin_din.slice(0, 2);
    var value_pin_din_pin = 0x01 << value_pin_din.slice(3);
    if (value_pin_din_pin < 0x10) {
        value_pin_din_pin = '0x0' + value_pin_din_pin.toString(16);
    } else {
        value_pin_din_pin = '0x' + value_pin_din_pin.toString(16);
    }
    Blockly.Arduino.definitions_['define_Max7219_pin_DIN_MODE'] = '#define Max7219_pin_DIN_MODE {' + value_pin_din_port + 'M1&=~' + value_pin_din_pin + ';' + value_pin_din_port + 'M0|=' + value_pin_din_pin + ';} //' + value_pin_din + '推挽输出'
    Blockly.Arduino.definitions_['define_' + 'Max7219_count_DOUT          ' + number_init0] = '#define ' + 'Max7219_count_DOUT          ' + number_init0
    Blockly.Arduino.definitions_['include_' + 'myLib_MAX_7219EWG'] = '#include "' + 'myLib/MAX_7219EWG.h' + '"'
    var code = 'Init7219(' + dropdown_init1 + ',' + dropdown_init2 + ',' + dropdown_init3 + ',' + dropdown_init4 + ',' + dropdown_init5 + ');' + '\n';
    return code;
};
