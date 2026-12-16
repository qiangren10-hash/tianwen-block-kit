Blockly.Arduino['cgq_init'] = function(block) {
    var dropdown_type = block.getFieldValue('type');
    var value_ioinput = Blockly.Arduino.valueToCode(block, 'ioinput', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var port = value_ioinput.slice(0, 2);
    var pin = 0x01 << value_ioinput.slice(3);
    if (pin < 0x10) {
        pin = "0x0" + pin.toString(16);
    } else {
        pin = "0x" + pin.toString(16);
    }
    
    // 全部传感器 统一串口模式 RX/TX
    // 统一宏定义，所有传感器都一样
    Blockly.Arduino.definitions_['define_SENSOR_IO'] = '#define SENSOR_IO ' + value_ioinput;
    Blockly.Arduino.definitions_['define_SENSOR_IO_MODE'] = '#define SENSOR_IO_MODE {' + port + 'M1&=~' + pin + ';' + port + 'M0&=~' + pin + ';}//' + value_ioinput + ' 串口RX/TX引脚';
    
    // 统一串口
    Blockly.Arduino.definitions_['include_SoftwareSerial'] = '#include <SoftwareSerial.h>';
    Blockly.Arduino.definitions_['define_SS_BAUD'] = '#define SS_BAUD 9600';
    Blockly.Arduino.definitions_['softSerial'] = 'SoftwareSerial sensorSerial(2, 3); // RX=2, TX=3 接STM32';
    
    // 统一头文件（全部走串口，只需要一个通用库）
    Blockly.Arduino.definitions_['include_sensor_uart'] = '#include "mylib/sensor_uart.h"';
    
    // 统一类型定义（全部用串口读取）
    if (dropdown_type === "DHT11") {
      Blockly.Arduino.definitions_['define_SENSOR_TYPE'] = '#define SENSOR_DHT11';
    }
    else if (dropdown_type === "噪声传感器") {
      Blockly.Arduino.definitions_['define_SENSOR_TYPE'] = '#define SENSOR_NOISE';
    }
    else if (dropdown_type === "光敏传感器") {
      Blockly.Arduino.definitions_['define_SENSOR_TYPE'] = '#define SENSOR_LIGHT';
    }
    else if (dropdown_type === "灰尘传感器") {
      Blockly.Arduino.definitions_['define_SENSOR_TYPE'] = '#define SENSOR_DUST';
    }
    var code = return 'sensor_uart_init();\n';;
    return code;
};
Blockly.Arduino['dhtxx_read'] = function(block) {
    var dropdown_state = block.getFieldValue('state');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_dhtxx'] = '#include "mylib/dhtxx.h"';
    var code = 'dhtxx_read_' + dropdown_state + '()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
