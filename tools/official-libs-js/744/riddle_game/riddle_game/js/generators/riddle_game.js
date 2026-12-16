Blockly.Arduino['riddle_game'] = function(block) {
    var statements_name = Blockly.Arduino.statementToCode(block, 'NAME');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '#define MAX_RIDDLES 5'] = '#define ' + '#define MAX_RIDDLES 5'
    Blockly.Arduino.definitions_['include_' + '#include <String.h>' + '#include <stdlib.h>'] = '#include "' + '#include <String.h>' + '#include <stdlib.h>' + '"'
    Blockly.Arduino.definitions_['var_declare_' + '__ 谜语结构体，存题目和答案 struct Riddle {     String question;     String answer; }; __ 预置谜语库，填几条谜语 Riddle riddles[] = {     {"弯弯藤儿架上爬，串串珍珠上边挂"_ "葡萄"}_     {"红口袋，绿口袋，有人怕，有人爱"_ "辣椒"} };  int currentRiddleIndex = -1; __ 当前谜语索引，-1表示还没开始猜谜'] = '// 谜语结构体，存题目和答案 struct Riddle {     String question;     String answer; }; // 预置谜语库，填几条谜语 Riddle riddles[] = {     {"弯弯藤儿架上爬，串串珍珠上边挂", "葡萄"},     {"红口袋，绿口袋，有人怕，有人爱", "辣椒"} };  int currentRiddleIndex = -1; // 当前谜语索引，-1表示还没开始猜谜'
    Blockly.Arduino.definitions_['var_declare_' + 'class_name myclass_' + value_pin + '_' + value_pin + ''] = 'class_name myclass_' + value_pin + '(' + value_pin + ');'
    Blockly.Arduino.setups_['myclass_' + value_pin + '_init'] = 'myclass_' + value_pin + '.init();'
    var code = '// 猜谜游戏的核心函数 void startRiddleGame() {   // 随机选谜语并播报   currentRiddle = random(0, sizeof(riddles)/sizeof(riddles[0]));   play_audio_text(riddles[currentRiddle].question); }  void checkRiddleAnswer() {   // 判断答案逻辑   String userAnswer = get_asr_result();   if (userAnswer.indexOf(riddles[currentRiddle].answer) != -1) {     play_audio_text("答对啦！");     // 继续下一题   } else {     play_audio_text("答错啦！");   } }  // 模块入口绑定 Blockly.Arduino["riddle_game_start"] = function(block) {   return "startRiddleGame();\n"; };  Blockly.Arduino["riddle_game_check"] = function(block) {   return "checkRiddleAnswer();\n"; };' + 'void endRiddleGame() {     playAudioText("猜谜结束啦，下次想玩再叫我哟~");      currentRiddleIndex = -1; // 重置索引，结束猜谜状态 }' + '\n';
    return code;
};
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
