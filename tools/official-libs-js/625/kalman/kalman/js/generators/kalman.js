Blockly.Arduino['kalmaninittt'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['include_' + 'myLib_kalman'] = '#include "' + 'myLib/kalman.h' + '"'
    var code = 'kalman_init(&krmstate, 0, 1, 0.01, 0.1);// 初始化卡尔曼滤波器 \n' + '\n';
    return code;
};
Blockly.Arduino['kalmanruntt'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = '/* 循环更新卡尔曼滤波器状态变量和协方差矩阵，并输出结果*/  \n  for (krm_i = 0; krm_i < sizeof(krm_z)/sizeof(float); krm_i++) {   \n   kalman_predict(&krmstate, krm_z[krm_i]);   \n  kalman_update(&krmstate, krm_z[krm_i]); 	} \n' + '\n';
    return code;
};
Blockly.Arduino['kalmanzuobiaosta'] = function(block) {
    var dropdown_krmm = block.getFieldValue('krmm');
    // TODO: Assemble Arduino into code variable.
    var code = dropdown_krmm;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['kalmanzuobiaoxyz'] = function(block) {
    var value_x = Blockly.Arduino.valueToCode(block, 'X', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_krmmr = block.getFieldValue('krmmr');
    // TODO: Assemble Arduino into code variable.
    var code = 'krmstate.' + dropdown_krmmr + ' = ' + value_x + ' ; ' + '\n';
    return code;
};
