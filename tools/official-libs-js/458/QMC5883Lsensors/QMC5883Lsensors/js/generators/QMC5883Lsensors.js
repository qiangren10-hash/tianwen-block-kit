Blockly.Arduino['xmc_sprintf'] = function(block) {
    var text_sprintf6 = block.getFieldValue('sprintf6');
    var text_sprintf = block.getFieldValue('sprintf');
    var text_sprintf2 = block.getFieldValue('sprintf2');
    var text_sprintf3 = block.getFieldValue('sprintf3');
    var text_sprintf4 = block.getFieldValue('sprintf4');
    // TODO: Assemble Arduino into code variable.
    var code = ' ' + '\n';
    return code;
};
Blockly.Arduino['xmc_zhinanzhen'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'zhibeizhen';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xmc_stanby'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_write_reg(0x09 ,28); \n ' + '\n';
    return code;
};
Blockly.Arduino['xmc_work_mod'] = function(block) {
    var dropdown_work_m = block.getFieldValue('work_m');
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_SetMode(' + dropdown_work_m + '); \n' + '\n';
    return code;
};
Blockly.Arduino['hmc_setup'] = function(block) {
    var dropdown_qmc_dusulv = block.getFieldValue('qmc_dusulv');
    var dropdown_qmc_gcyl = block.getFieldValue('qmc_gcyl');
    var dropdown_qmc_scsl = block.getFieldValue('qmc_scsl');
    var dropdown_qmc_dsjsd = block.getFieldValue('qmc_dsjsd');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['define_' + '  qmc_SULV   ' + dropdown_qmc_dusulv] = '#define ' + '  qmc_SULV   ' + dropdown_qmc_dusulv
    Blockly.Arduino.definitions_['define_' + ' OSR ' + dropdown_qmc_gcyl] = '#define ' + ' OSR ' + dropdown_qmc_gcyl
    Blockly.Arduino.definitions_['define_' + '  ODR  ' + dropdown_qmc_scsl] = '#define ' + '  ODR  ' + dropdown_qmc_scsl
    Blockly.Arduino.definitions_['define_' + '  RNG  ' + dropdown_qmc_dsjsd] = '#define ' + '  RNG  ' + dropdown_qmc_dsjsd
    var code = 'qmc_write_reg(0X00,' + dropdown_qmc_dusulv + ');\n  ' + '\n';
    return code;
};
Blockly.Arduino['xmc_while'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_while();\n';
    return code;
};
Blockly.Arduino['xmc_init'] = function(block) {
    var value_scl = Blockly.Arduino.valueToCode(block, 'SCL', Blockly.Arduino.ORDER_ATOMIC);
    var value_sda = Blockly.Arduino.valueToCode(block, 'SDA', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var SCL_port = value_scl.slice(0, 2);
        var SCL_pin = 0x01 << value_scl.slice(3);
        if (SCL_pin < 0x10) {
          SCL_pin = "0x0" + SCL_pin.toString(16);
        } else {
          SCL_pin = "0x" + SCL_pin.toString(16);
        }
        var SDA_port = value_sda.slice(0, 2);
        var SDA_pin = 0x01 << value_sda.slice(3);
        if (SDA_pin < 0x10) {
          SDA_pin = "0x0" + SDA_pin.toString(16);
        } else {
          SDA_pin = "0x" + SDA_pin.toString(16);
        }
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL'] = '#define SOFTIIC_SCL ' + value_scl;
        Blockly.Arduino.definitions_['define_SOFTIIC_SCL_OUT'] = '#define SOFTIIC_SCL_OUT {' + SCL_port + 'M1|=' + SCL_pin + ';' + SCL_port + 'M0|=' + SCL_pin + ';}//' + value_scl + '开漏输出';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA'] = '#define SOFTIIC_SDA ' + value_sda;
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_IN'] = '#define SOFTIIC_SDA_IN {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0&=~' + SDA_pin + ';}//' + value_sda + '高阻输入';
        Blockly.Arduino.definitions_['define_SOFTIIC_SDA_OUT'] = '#define SOFTIIC_SDA_OUT {' + SDA_port + 'M1|=' + SDA_pin + ';' + SDA_port + 'M0|=' + SDA_pin + ';}//' + value_sda + '开漏输出';
        Blockly.Arduino.definitions_['include_xmc5883l'] = '#include "mylib/xmc5883l.h"';
    var code = 'qmc_init();//初始化\n';
    return code;
};
Blockly.Arduino['xmc_read_xyz'] = function(block) {
    var dropdown_xmc_xyz = block.getFieldValue('xmc_xyz');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_xmc_xyz;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xmc_continue'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_write_reg(0x09 ,29);' + '\n';
    return code;
};
Blockly.Arduino['xmc_read_me'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_read_reg(0x09)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xmc_read_id'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_read_reg(0x0D)';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xmc_reset'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_write_reg(0x0A,0x80); \n ' + '\n';
    return code;
};
Blockly.Arduino['xmc_read_statata'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_read_reg(0X06) & 0x01';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xmc_read_cichqd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'cichqd';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xmc_read_temper'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_read_temper()';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['xmc_imis_xyz'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = 'qmc_cichang_dat';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
