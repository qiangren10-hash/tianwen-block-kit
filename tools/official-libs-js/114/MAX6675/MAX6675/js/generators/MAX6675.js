Blockly.Arduino['max6675_read_temp'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_max6675'] = '#include "mylib/max6675.h"'
    var code = 'max6675_read_temp()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['max6675_init'] = function(block) {
    var value_sck = Blockly.Arduino.valueToCode(block, 'SCK', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_so = Blockly.Arduino.valueToCode(block, 'SO', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
      Blockly.Arduino.definitions_['include_max6675'] = '#include "mylib/max6675.h"'  

 Blockly.Arduino.definitions_['define_SOFTSPI_SCK_PIN'] = '#define SOFTSPI_SCK_PIN  ' + value_sck;

 var SCK_port = value_sck.slice(0, 2);
 var SCK_pin = 0x01 << value_sck.slice(3);
 if (SCK_pin < 0x10) {
     SCK_pin = "0x0" + SCK_pin.toString(16);
  } else {
         SCK_pin = "0x" + SCK_pin.toString(16);
         }
    Blockly.Arduino.definitions_['define_SOFTSPI_SCK_MODE'] = '#define SOFTSPI_SCK_MODE {' + SCK_port + 'M1&=~' + SCK_pin + ';' + SCK_port + 'M0&=~' + SCK_pin + ';} //双向IO口';


Blockly.Arduino.definitions_['define_MAX6675_CS'] = '#define MAX6675_CS  ' + value_cs;

 var CS_port = value_cs.slice(0, 2);
 var CS_pin = 0x01 << value_cs.slice(3);
 if (CS_pin < 0x10) {
     CS_pin = "0x0" + CS_pin.toString(16);
  } else {
         CS_pin = "0x" + CS_pin.toString(16);
         }
    Blockly.Arduino.definitions_['define_MAX6675_CS_MODE'] = '#define MAX6675_CS_MODE {' + CS_port + 'M1&=~' + CS_pin + ';' + CS_port + 'M0&=~' + CS_pin + ';} //双向IO口';


Blockly.Arduino.definitions_['define_SOFTSPI_MISO_PIN'] = '#define SOFTSPI_MISO_PIN  ' + value_so;

 var SO_port = value_so.slice(0, 2);
 var SO_pin = 0x01 << value_so.slice(3);
 if (SO_pin < 0x10) {
     SO_pin = "0x0" + SO_pin.toString(16);
  } else {
         SO_pin = "0x" + SO_pin.toString(16);
         }
    Blockly.Arduino.definitions_['define_SOFTSPI_MISO_MODE'] = '#define SOFTSPI_MISO_MODE {' + SO_port + 'M1&=~' + SO_pin + ';' + SO_port + 'M0&=~' + SO_pin + ';} //双向IO口';
    var code = 'max6675_init();//MAX6675初始化\n';
    return code;
};
