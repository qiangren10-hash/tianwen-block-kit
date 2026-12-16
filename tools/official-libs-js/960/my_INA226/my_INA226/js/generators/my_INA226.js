Blockly.Arduino['asrpro_my_lina226'] = function(block) {
    var value_pin = Blockly.Arduino.valueToCode(block, 'PIN', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + #define INA226_ADDR 0x80] = '#include "' + #define INA226_ADDR 0x80 + '"'
    uint16_t ina226_read_register(uint8_t reg) {
        Wire.beginTransmission(INA226_ADDR);
        Wire.write(reg);
        Wire.endTransmission();
        Wire.requestFrom(INA226_ADDR, 2);
        if (Wire.available() == 2) {
            uint16_t value = Wire.read() << 8;
            value |= Wire.read();
            return value;
        }
        return 0;
    }
    Blockly.Arduino.definitions_['include_' + #define INA226_REG_CONFIG 0x00] = '#include "' + #define INA226_REG_CONFIG 0x00 + '"'
    Blockly.Arduino.definitions_['include_' + #define INA226_REG_SHUNT 0x01] = '#include "' + #define INA226_REG_SHUNT 0x01 + '"'
    Blockly.Arduino.definitions_['include_' + #define INA226_REG_BUS 0x02] = '#include "' + #define INA226_REG_BUS 0x02 + '"'
    Blockly.Arduino.definitions_['include_' + #define INA226_REG_POWER 0x03] = '#include "' + #define INA226_REG_POWER 0x03 + '"'
    Blockly.Arduino.definitions_['include_' + #define INA226_REG_CURRENT 0x04] = '#include "' + #define INA226_REG_CURRENT 0x04 + '"'
    Blockly.Arduino.definitions_['include_' + #define INA226_REG_CALIBRATION 0x05] = '#include "' + #define INA226_REG_CALIBRATION 0x05 + '"'
    Blockly.Arduino.definitions_['include_' + #define INA226_CAL 2048] = '#include "' + #define INA226_CAL 2048 + '"'
    var code = ina226_read_register(INA226_REG_CURRENT);
    return code;
};
