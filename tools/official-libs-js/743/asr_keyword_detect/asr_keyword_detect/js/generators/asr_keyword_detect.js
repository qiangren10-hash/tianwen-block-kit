Blockly.Arduino['asr_keyword_detect'] = function(block) {
    var statements_keyword = Blockly.Arduino.statementToCode(block, 'KEYWORD');
    var value_threshold = Blockly.Arduino.valueToCode(block, 'THRESHOLD', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + "asr_pro_sdk.h"] = '#include "' + "asr_pro_sdk.h" + '"'
    Blockly.Arduino.definitions_['include_' + <string.h>] = '#include "' + <string.h> + '"'
    var code = String asr_buffer = "";
        
        void asr_keyword_detect() {
          // 1. 读取串口数据（假设格式："识别结果:天气不错"）
          while (Serial.available()) {
            char c = Serial.read();
            if (c == '\n') {  // 换行符结束
              // 2. 提取识别文本（去掉 "识别结果:" 前缀）
              int colonIndex = asr_buffer.indexOf(':');
              if (colonIndex != -1) {
                String asr_text = asr_buffer.substring(colonIndex + 1).trim();
                
                // 3. 获取用户配置的关键词和阈值
                const char* keyword = Blockly.Arduino.statementToCode(block, "KEYWORD");
                int threshold = Blockly.Arduino.valueToCode(block, "THRESHOLD", Blockly.Arduino.ORDER_ATOMIC);
                
                // 4. 关键词匹配（阈值暂用简单逻辑）
                if (asr_text.indexOf(keyword) != -1) {
                  // 5. 触发后续模块（如播放语音）
                  Blockly.Arduino.runNextBlocks(block);
                }
              }
              asr_buffer = "";  // 清空缓存
            } else {
              asr_buffer += c;  // 拼接串口数据
            }
          }
        }
        
        // 模块执行入口（必须完整定义）
        Blockly.Arduino["asr_keyword_detect"] = function(block) {
          String code = "asr_keyword_detect();\n";
          return code;
        };;
    return code;
};
Blockly.Arduino['example_value_input'] = function(block) {
    var value_value = Blockly.Arduino.valueToCode(block, 'value', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'from libs import lib'] = '#include "' + 'from libs import lib' + '"'
    Blockly.Arduino.definitions_['include_' + 'import mylib'] = '#include "' + 'import mylib' + '"'
    Blockly.Arduino.definitions_['var_declare_' + 'instance = mylib_' + value_value + ')'] = 'instance = mylib(' + value_value + ')'
    var code = 'instance.set()' + '\n';
    return code;
};
