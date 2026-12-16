Blockly.Arduino['mpu6050_read'] = function(block) {
    var dropdown_axis = block.getFieldValue('AXIS');
    var value__ = Blockly.Arduino.valueToCode(block, '_', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + int16_t AcX_ AcY_ AcZ;] = int16_t AcX, AcY, AcZ;
    Blockly.Arduino.definitions_['define_' + #define READ_MPU6050_) \
  Wire_beginTransmission_0x68); \
  Wire_write_0x3B); \
  Wire_endTransmission_false); \
  Wire_requestFrom_0x68_ 6_ true); \
  AcX = Wire_read_) << 8 | Wire_read_); \
  AcY = Wire_read_) << 8 | Wire_read_); \
  AcZ = Wire_read_) << 8 | Wire_read_);] = '#define ' + #define READ_MPU6050() \
  Wire.beginTransmission(0x68); \
  Wire.write(0x3B); \
  Wire.endTransmission(false); \
  Wire.requestFrom(0x68, 6, true); \
  AcX = Wire.read() << 8 | Wire.read(); \
  AcY = Wire.read() << 8 | Wire.read(); \
  AcZ = Wire.read() << 8 | Wire.read();
    READ_MPU6050();
    return '';
};
Blockly.Arduino['mpu6050_init'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + Blockly.Arduino.addInclude('wire_lib', '#include <Wire.h>');] = '#include "' + Blockly.Arduino.addInclude('wire_lib', '#include <Wire.h>'); + '"'
    Blockly.Arduino.definitions_['var_declare_' + Wire_begin_);
  Wire_beginTransmission_0x68);
  Wire_write_0x6B);
  Wire_write_0);
  Wire_endTransmission_true);\n`;
  return code;
};] = Wire.begin();
  Wire.beginTransmission(0x68);
  Wire.write(0x6B);
  Wire.write(0);
  Wire.endTransmission(true);\n`;
  return code;
};
    return '';
};
