Blockly.Arduino['nrf24l01_radio_init'] = function(block) {
    var value_ce = Blockly.Arduino.valueToCode(block, 'CE', Blockly.Arduino.ORDER_ATOMIC);
    var value_csn = Blockly.Arduino.valueToCode(block, 'CSN', Blockly.Arduino.ORDER_ATOMIC);
    var value_irq = Blockly.Arduino.valueToCode(block, 'IRQ', Blockly.Arduino.ORDER_ATOMIC);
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
    var CE_port = value_ce.slice(0, 2);
    var CE_pin = 0x01 << value_ce.slice(3);
    if (CE_pin < 0x10) {
      CE_pin = "0x0" + CE_pin.toString(16);
    } else {
      CE_pin = "0x" + CE_pin.toString(16);
    }
    var CSN_port = value_csn.slice(0, 2);
    var CSN_pin = 0x01 << value_csn.slice(3);
    if (CSN_pin < 0x10) {
      CSN_pin = "0x0" + CSN_pin.toString(16);
    } else {
      CSN_pin = "0x" + CSN_pin.toString(16);
    }
    var IRQ_port = value_irq.slice(0, 2);
    var IRQ_pin = 0x01 << value_irq.slice(3);
    if (IRQ_pin < 0x10) {
      IRQ_pin = "0x0" + IRQ_pin.toString(16);
    } else {
      IRQ_pin = "0x" + IRQ_pin.toString(16);
    }
	Blockly.Arduino.definitions_['define_SOFTSPI_SCK_PIN'] = '#define SOFTSPI_SCK_PIN  ' + value_sck;
	Blockly.Arduino.definitions_['define_SOFTSPI_SCK_MODE'] = '#define SOFTSPI_SCK_MODE {' + SCK_port + 'M1&=~' + SCK_pin + ';' + SCK_port + 'M0&=~' + SCK_pin + ';}//' + value_sck + '双向IO口';
    Blockly.Arduino.definitions_['define_SOFTSPI_MISO_PIN'] = '#define SOFTSPI_MISO_PIN ' + value_miso;
	Blockly.Arduino.definitions_['define_SOFTSPI_MISO_MODE'] = '#define SOFTSPI_MISO_MODE {' + MISO_port + 'M1&=~' + MISO_pin + ';' + MISO_port + 'M0&=~' + MISO_pin + ';}//' + value_miso + '双向IO口';
    Blockly.Arduino.definitions_['define_SOFTSPI_MOSI_PIN'] = '#define SOFTSPI_MOSI_PIN ' + value_mosi;
	Blockly.Arduino.definitions_['define_SOFTSPI_MOSI_MODE'] = '#define SOFTSPI_MOSI_MODE {' + MOSI_port + 'M1&=~' + MOSI_pin + ';' + MOSI_port + 'M0&=~' + MOSI_pin + ';}//' + value_mosi + '双向IO口';
    Blockly.Arduino.definitions_['define_NRF24L01_CE_PIN'] = '#define NRF24L01_CE_PIN ' + value_ce;
    Blockly.Arduino.definitions_['define_NRF24L01_CE_MODE'] = '#define NRF24L01_CE_MODE {' + CE_port + 'M1&=~' + CE_pin + ';' + CE_port + 'M0&=~' + CE_pin + ';}//' + value_ce + '双向IO口';
    Blockly.Arduino.definitions_['define_NRF24L01_CSN_PIN'] = '#define NRF24L01_CSN_PIN ' + value_csn;
    Blockly.Arduino.definitions_['define_NRF24L01_CSN_MODE'] = '#define NRF24L01_CSN_MODE {' + CSN_port + 'M1&=~' + CSN_pin + ';' + CSN_port + 'M0&=~' + CSN_pin + ';}//' + value_csn + '双向IO口';
    Blockly.Arduino.definitions_['define_NRF24L01_IRQ_PIN'] = '#define NRF24L01_IRQ_PIN ' + value_irq;
    Blockly.Arduino.definitions_['define_NRF24L01_IRQ_MODE'] = '#define NRF24L01_IRQ_MODE {' + IRQ_port + 'M1&=~' + IRQ_pin + ';' + IRQ_port + 'M0&=~' + IRQ_pin + ';}//' + value_irq + '双向IO口';
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    var code = 'nrf24l01_radio_init();//NRF24L01初始化\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_ch'] = function(block) {
    var value_channal = Blockly.Arduino.valueToCode(block, 'channal', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    var code = 'nrf24l01_radio_tx_ch(' + value_channal + ');//设置无线发送通道\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_add'] = function(block) {
    var value_add = Blockly.Arduino.valueToCode(block, 'add', Blockly.Arduino.ORDER_ATOMIC);
    var value_add1 = Blockly.Arduino.valueToCode(block, 'add1', Blockly.Arduino.ORDER_ATOMIC);
    var value_add2 = Blockly.Arduino.valueToCode(block, 'add2', Blockly.Arduino.ORDER_ATOMIC);
    var value_add3 = Blockly.Arduino.valueToCode(block, 'add3', Blockly.Arduino.ORDER_ATOMIC);
    var value_add4 = Blockly.Arduino.valueToCode(block, 'add4', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    Blockly.Arduino.definitions_['var_declare_nrf24l01_tx_add'] = 'uint8 nrf24l01_tx_add[5];\n';
    var code = 'nrf24l01_tx_add[0]='+value_add+';nrf24l01_tx_add[1]='+value_add1+';nrf24l01_tx_add[2]='+value_add2+';nrf24l01_tx_add[3]='+value_add3+';nrf24l01_tx_add[4]='+value_add4+';\n' +
        'nrf24l01_radio_tx_add(nrf24l01_tx_add);\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_setup'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    var code = 'nrf24l01_radio_tx_setup();//配置无线发送\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_tx_nbyte'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    var code = 'nrf24l01_radio_tx_nbyte(' + text_buf + ');//无线发送数组\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_ch'] = function(block) {
    var value_channal = Blockly.Arduino.valueToCode(block, 'channal', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    var code = 'nrf24l01_radio_rx_ch(' + value_channal + ');//设置无线接收通道\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_add'] = function(block) {
    var value_add = Blockly.Arduino.valueToCode(block, 'add', Blockly.Arduino.ORDER_ATOMIC);
    var value_add1 = Blockly.Arduino.valueToCode(block, 'add1', Blockly.Arduino.ORDER_ATOMIC);
    var value_add2 = Blockly.Arduino.valueToCode(block, 'add2', Blockly.Arduino.ORDER_ATOMIC);
    var value_add3 = Blockly.Arduino.valueToCode(block, 'add3', Blockly.Arduino.ORDER_ATOMIC);
    var value_add4 = Blockly.Arduino.valueToCode(block, 'add4', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    Blockly.Arduino.definitions_['var_declare_nrf24l01_rx_add'] = 'uint8 nrf24l01_rx_add[5];\n';
    var code = 'nrf24l01_rx_add[0]='+value_add+';nrf24l01_rx_add[1]='+value_add1+';nrf24l01_rx_add[2]='+value_add2+';nrf24l01_rx_add[3]='+value_add3+';nrf24l01_rx_add[4]='+value_add4+';\n' +
        'nrf24l01_radio_rx_add(nrf24l01_rx_add);\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_setup'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    var code = 'nrf24l01_radio_rx_setup();//配置无线接收\n';
    return code;
};
Blockly.Arduino['nrf24l01_radio_rx_nbyte'] = function(block) {
    var text_buf = block.getFieldValue('buf');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_nrf24l01'] = '#include "mylib/nrf24l01.h"';
    var code = 'nrf24l01_radio_rx_nbyte(' + text_buf + ')/*接收到数据返回1*/';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
