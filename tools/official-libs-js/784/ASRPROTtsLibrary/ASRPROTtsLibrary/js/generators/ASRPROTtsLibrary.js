Blockly.Arduino['asrpro_serial'] = function(block) {
    var value_text = Blockly.Arduino.valueToCode(block, 'TEXT', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    if (!Blockly.Arduino.definitions_['asrpro_serial_init']) {
        Blockly.Arduino.definitions_['asrpro_serial_init'] = '#include "HardwareSerial.h"';
        Blockly.Arduino.setups_['asrpro_serial_setup'] = 'Serial.begin(9600);'; // 初始化串口
      }
    var code = '// 发送语音合成指令到ASRPRO模块\n';
    code += 'Serial.print("TEXT:");  // 指令前缀\n';
    code += 'Serial.print(' + value_text + ');  // 用户输入文本\n';
    code += 'Serial.write(0x25);  // 发送结束符%\n';  // 使用十六进制确保正确发送 + '\n';
    return code;
};
