Blockly.Arduino['ht1621_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_HT1621'] = '#include "mylib/ht1621.h"';
    var code = 'ht1621_clear();//清屏\n';
    return code;
};
Blockly.Arduino['ht1621_init'] = function(block) {
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_rd = Blockly.Arduino.valueToCode(block, 'RD', Blockly.Arduino.ORDER_ATOMIC);
    var value_wr = Blockly.Arduino.valueToCode(block, 'WR', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'DATA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
        var CS_port = value_cs.slice(0, 2);
    var CS_pin = 0x01 << value_cs.slice(3);
    if (CS_pin < 0x10) {
      CS_pin = "0x0" + CS_pin.toString(16);
    } else {
      CS_pin = "0x" + CS_pin.toString(16);
    }
    var RD_port = value_rd.slice(0, 2);
    var RD_pin = 0x01 << value_rd.slice(3);
    if (RD_pin < 0x10) {
      RD_pin = "0x0" + RD_pin.toString(16);
    } else {
      RD_pin = "0x" + RD_pin.toString(16);
    }
    var WR_port = value_wr.slice(0, 2);
    var WR_pin = 0x01 << value_wr.slice(3);
    if (WR_pin < 0x10) {
      WR_pin = "0x0" + WR_pin.toString(16);
    } else {
      WR_pin = "0x" + WR_pin.toString(16);
    }
    var DATA_port = value_data.slice(0, 2);
    var DATA_pin = 0x01 << value_data.slice(3);
    if (DATA_pin < 0x10) {
      DATA_pin = "0x0" + DATA_pin.toString(16);
    } else {
      DATA_pin = "0x" + DATA_pin.toString(16);
    }	
	Blockly.Arduino.definitions_['define_HT1621_CS'] = '#define HT1621_CS ' + value_cs;
	Blockly.Arduino.definitions_['define_HT1621_CS_MODE'] = '#define HT1621_CS_MODE {' + CS_port + 'M1&=~' + CS_pin + ';' + CS_port + 'M0&=~' + CS_pin + ';}//' + value_cs + '双向IO口';
    Blockly.Arduino.definitions_['define_HT1621_RD'] = '#define HT1621_RD ' + value_rd;
	Blockly.Arduino.definitions_['define_HT1621_RD_MODE'] = '#define HT1621_RD_MODE {' + RD_port + 'M1&=~' + RD_pin + ';' + RD_port + 'M0&=~' + RD_pin + ';}//' + value_rd + '双向IO口';
    Blockly.Arduino.definitions_['define_HT1621_WR'] = '#define HT1621_WR ' + value_wr;
	Blockly.Arduino.definitions_['define_HT1621_WR_MODE'] = '#define HT1621_WR_MODE {' + WR_port + 'M1&=~' + WR_pin + ';' + WR_port + 'M0&=~' + WR_pin + ';}//' + value_wr + '双向IO口';
	Blockly.Arduino.definitions_['define_HT1621_DATA'] = '#define HT1621_DATA ' + value_data;
	Blockly.Arduino.definitions_['define_HT1621_DATA_MODE'] = '#define HT1621_DATA_MODE {' + DATA_port + 'M1&=~' + DATA_pin + ';' + DATA_port + 'M0&=~' + DATA_pin + ';}//' + value_data + '双向IO口';
	Blockly.Arduino.definitions_['include_HT1621'] = '#include "mylib/ht1621.h"';
    var code = 'ht1621_init();//ht1621初始化\n';
    return code;
};
Blockly.Arduino['ht1621_wr_one_data'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_data = Blockly.Arduino.valueToCode(block, 'data', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_HT1621'] = '#include "mylib/ht1621.h"';
    var code = 'ht1621_wr_one_data(' + value_addr + ',' + value_data+'); //数据为低四位有效\n';
    return code;
};
Blockly.Arduino['ht1621_wr_all_data'] = function(block) {
    var value_addr = Blockly.Arduino.valueToCode(block, 'addr', Blockly.Arduino.ORDER_ATOMIC);
    var value_length = Blockly.Arduino.valueToCode(block, 'length', Blockly.Arduino.ORDER_ATOMIC);
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_HT1621'] = '#include "mylib/ht1621.h"';
    var code = 'ht1621_wr_all_data(' + value_addr + ',' + text_buf + ',' + value_length + ');//HT1621连续写入\n';
    return code;
};
