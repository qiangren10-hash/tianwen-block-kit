Blockly.Arduino['max7219_pins'] = function(block) {
    var value_din = Blockly.Arduino.valueToCode(block, 'DIN', Blockly.Arduino.ORDER_ATOMIC);
    var value_cs = Blockly.Arduino.valueToCode(block, 'CS', Blockly.Arduino.ORDER_ATOMIC);
    var value_clk = Blockly.Arduino.valueToCode(block, 'CLK', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_SetPins(%1, %2, %3);\n;
    return code;
};
Blockly.Arduino['max7219_check'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_ShowEmoji(5);\n;
    return code;
};
Blockly.Arduino['max7219_exclaim'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_ShowEmoji(4);\n;
    return code;
};
Blockly.Arduino['max7219_number'] = function(block) {
    var value___ = Blockly.Arduino.valueToCode(block, '__', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_ShowNumber(%1);\n;
    return code;
};
Blockly.Arduino['max7219_smile'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_ShowEmoji(0);\n;
    return code;
};
Blockly.Arduino['max7219_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_max7219'] = '#include "Max7219Matrix.h"\n'; Blockly.Arduino.definitions_['max7219_code'] = 'uint8_t MAX_DIN = PA0;\\nuint8_t MAX_CS = PA1;\\nuint8_t MAX_CLK = PA2;\\nconst uint8_t EMOJI_SMILE[8] = {0x3C,0x42,0xA5,0x81,0xA5,0x99,0x42,0x3C};\\nconst uint8_t EMOJI_HEART[8] = {0x00,0x66,0xFF,0xFF,0x7E,0x3C,0x18,0x00};\\nconst uint8_t EMOJI_SAD[8] = {0x3C,0x42,0xA5,0x81,0x99,0xA5,0x42,0x3C};\\nconst uint8_t ARROW_UP[8] = {0x18,0x3C,0x7E,0xFF,0x18,0x18,0x18,0x18};\\nconst uint8_t EXCLAIM[8] = {0x18,0x18,0x18,0x18,0x18,0x00,0x18,0x18};\\nconst uint8_t CHECK[8] = {0x00,0x00,0x06,0x0C,0x18,0x30,0x60,0x00};\\nconst uint8_t NUM_PATTERNS[10][8] = {{0x3C,0x66,0x6E,0x76,0x66,0x66,0x66,0x3C},{0x18,0x38,0x18,0x18,0x18,0x18,0x18,0x7E},{0x3C,0x66,0x06,0x0C,0x30,0x60,0x7E,0x7E},{0x3C,0x66,0x06,0x1C,0x06,0x66,0x3C,0x00},{0x06,0x0E,0x1E,0x66,0x7F,0x06,0x06,0x00},{0x7E,0x60,0x7C,0x06,0x06,0x66,0x3C,0x00},{0x3C,0x66,0x60,0x7C,0x66,0x66,0x3C,0x00},{0x7E,0x06,0x0C,0x18,0x30,0x30,0x30,0x00},{0x3C,0x66,0x66,0x3C,0x66,0x66,0x3C,0x00},{0x3C,0x66,0x66,0x3E,0x06,0x66,0x3C,0x00}};\\nvoid Max7219_SendByte(uint8_t data) { for(uint8_t i=0;i<<8;i++) { digitalWrite(MAX_CLK,LOW); digitalWrite(MAX_DIN,(data&0x80)?HIGH:LOW); data<<=1; digitalWrite(MAX_CLK,HIGH); } }\\nvoid Max7219_SendCmd(uint8_t addr,uint8_t data) { digitalWrite(MAX_CS,LOW); Max7219_SendByte(addr); Max7219_SendByte(data); digitalWrite(MAX_CS,HIGH); }\\nvoid Max7219_SetPins(uint8_t din,uint8_t cs,uint8_t clk) { MAX_DIN=din; MAX_CS=cs; MAX_CLK=clk; }\\nvoid Max7219_Init() { pinMode(MAX_DIN,OUTPUT); pinMode(MAX_CS,OUTPUT); pinMode(MAX_CLK,OUTPUT); digitalWrite(MAX_CS,HIGH); Max7219_SendCmd(0x0C,0x01); Max7219_SendCmd(0x09,0x00); Max7219_SendCmd(0x0B,0x07); Max7219_SendCmd(0x0A,0x08); Max7219_SendCmd(0x0F,0x00); Max7219_Clear(); }\\nvoid Max7219_Clear() { for(uint8_t i=0;i<<8;i++) Max7219_SendCmd(0x01+i,0x00); }\\nvoid Max7219_SetIntensity(uint8_t intensity) { if(intensity>15) intensity=15; Max7219_SendCmd(0x0A,intensity); }\\nvoid Max7219_DrawPattern(const uint8_t pattern[8]) { for(uint8_t i=0;i<<8;i++) Max7219_SendCmd(0x01+i,pattern[i]); }\\nvoid Max7219_ShowNumber(uint8_t num) { if(num>9) num=9; Max7219_DrawPattern(NUM_PATTERNS[num]); }\\nvoid Max7219_ShowEmoji(uint8_t emoji) { switch(emoji) { case 0: Max7219_DrawPattern(EMOJI_SMILE); break; case 1: Max7219_DrawPattern(EMOJI_HEART); break; case 2: Max7219_DrawPattern(EMOJI_SAD); break; case 3: Max7219_DrawPattern(ARROW_UP); break; case 4: Max7219_DrawPattern(EXCLAIM); break; case 5: Max7219_DrawPattern(CHECK); break; default: Max7219_Clear(); } }\\n';
    var code = Max7219_Init();\n;
    return code;
};
Blockly.Arduino['max7219_heart'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_ShowEmoji(1);\n;
    return code;
};
Blockly.Arduino['max7219_sad'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_ShowEmoji(2);\n;
    return code;
};
Blockly.Arduino['max7219_arrow'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_ShowEmoji(3);\n;
    return code;
};
Blockly.Arduino['max7219_clear'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = Max7219_Clear();\n;
    return code;
};
