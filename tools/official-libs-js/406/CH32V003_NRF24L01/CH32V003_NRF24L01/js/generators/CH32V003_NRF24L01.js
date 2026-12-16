Blockly.Arduino['nrf24l01_radio_softspi_init'] = function(block) {
    var value_ce = Blockly.Arduino.valueToCode(block, 'CE', Blockly.Arduino.ORDER_ATOMIC);
    var value_csn = Blockly.Arduino.valueToCode(block, 'CSN', Blockly.Arduino.ORDER_ATOMIC);
    var value_irq = Blockly.Arduino.valueToCode(block, 'IRQ', Blockly.Arduino.ORDER_ATOMIC);
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_miso = Blockly.Arduino.valueToCode(block, 'MISO', Blockly.Arduino.ORDER_ATOMIC);
    var value_mosi = Blockly.Arduino.valueToCode(block, 'MOSI', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'NRF24L01 nrf24l01_' + value_ce + '_' + value_csn + '_' + value_irq + '_' + value_sck + '_' + value_miso + '_' + value_mosi + ''] = 'NRF24L01 nrf24l01(' + value_ce + ',' + value_csn + ',' + value_irq + ',' + value_sck + ',' + value_miso + ',' + value_mosi + ');'
    var code = 'nrf24l01.begin();' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_ch'] = function(block) {
    var value_channal = Blockly.Arduino.valueToCode(block, 'channal', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.set_tx_ch(' + value_channal + ');' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_add'] = function(block) {
    var value_add = Blockly.Arduino.valueToCode(block, 'add', Blockly.Arduino.ORDER_ATOMIC);
    var value_add1 = Blockly.Arduino.valueToCode(block, 'add1', Blockly.Arduino.ORDER_ATOMIC);
    var value_add2 = Blockly.Arduino.valueToCode(block, 'add2', Blockly.Arduino.ORDER_ATOMIC);
    var value_add3 = Blockly.Arduino.valueToCode(block, 'add3', Blockly.Arduino.ORDER_ATOMIC);
    var value_add4 = Blockly.Arduino.valueToCode(block, 'add4', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_CH32V_NRF24L01'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t nrf24l01_tx_add[5];'] = 'uint8_t nrf24l01_tx_add[5];'
    var code = 'nrf24l01_tx_add[0]='+value_add+';nrf24l01_tx_add[1]='+value_add1+';nrf24l01_tx_add[2]='+value_add2+';nrf24l01_tx_add[3]='+value_add3+';nrf24l01_tx_add[4]='+value_add4+';\n' + 
                'nrf24l01.set_tx_addr(nrf24l01_tx_add);\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_setup'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.tx_setup();' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_ch'] = function(block) {
    var value_channal = Blockly.Arduino.valueToCode(block, 'channal', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.set_rx_ch(' + value_channal + ');' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_add'] = function(block) {
    var value_add = Blockly.Arduino.valueToCode(block, 'add', Blockly.Arduino.ORDER_ATOMIC);
    var value_add1 = Blockly.Arduino.valueToCode(block, 'add1', Blockly.Arduino.ORDER_ATOMIC);
    var value_add2 = Blockly.Arduino.valueToCode(block, 'add2', Blockly.Arduino.ORDER_ATOMIC);
    var value_add3 = Blockly.Arduino.valueToCode(block, 'add3', Blockly.Arduino.ORDER_ATOMIC);
    var value_add4 = Blockly.Arduino.valueToCode(block, 'add4', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'uint8_t nrf24l01_rx_add[5];'] = 'uint8_t nrf24l01_rx_add[5];'
    var code = 'nrf24l01_rx_add[0]='+value_add+';nrf24l01_rx_add[1]='+value_add1+';nrf24l01_rx_add[2]='+value_add2+';nrf24l01_rx_add[3]='+value_add3+';nrf24l01_rx_add[4]='+value_add4+';\n' +
                'nrf24l01.set_rx_addr(nrf24l01_rx_add);\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_setup'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.rx_setup();' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_nbyte'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.write(' + text_buf + ');' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_nbyte'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.read(' + text_buf + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['nrf24l01_radio_tx_num'] = function(block) {
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.write(' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_str'] = function(block) {
    var value_str = Blockly.Arduino.valueToCode(block, 'str', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.write(' + value_str + ');' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_name'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'name', Blockly.Arduino.ORDER_ATOMIC);
    var value_num = Blockly.Arduino.valueToCode(block, 'num', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.write(' + value_name + ',' + value_num + ');' + '\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_num'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.read_num()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['nrf24l01_radio_rx_str'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.read_str()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['nrf24l01_radio_rx_name'] = function(block) {
    var value_name = Blockly.Arduino.valueToCode(block, 'name', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.read_name(' + value_name + ')';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['nrf24l01_radio_rx_read'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    var code = 'nrf24l01.read()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['nrf24l01_radio_hardspi_init'] = function(block) {
    var value_ce = Blockly.Arduino.valueToCode(block, 'CE', Blockly.Arduino.ORDER_ATOMIC);
    var value_csn = Blockly.Arduino.valueToCode(block, 'CSN', Blockly.Arduino.ORDER_ATOMIC);
    var value_irq = Blockly.Arduino.valueToCode(block, 'IRQ', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + '"myLib_CH32V_NRF24L01"'] = '#include ' + '"myLib/CH32V_NRF24L01.h"'
    Blockly.Arduino.definitions_['var_declare_' + 'NRF24L01 nrf24l01_' + value_ce + '_' + value_csn + '_' + value_irq + ''] = 'NRF24L01 nrf24l01(' + value_ce + ',' + value_csn + ',' + value_irq + ');'
    var code = 'nrf24l01.begin();' + '\n';
    return code;
};
