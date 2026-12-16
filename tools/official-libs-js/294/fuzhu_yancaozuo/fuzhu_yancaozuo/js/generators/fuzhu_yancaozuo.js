Blockly.Arduino['yan_mo_kuai'] = function(block) {
    var value_shujv = Blockly.Arduino.valueToCode(block, 'shujv', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "uint8 " + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;"] = "uint8 " + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;"
    Blockly.Arduino.definitions_['var_declare_' + "uint8 " + value_shujv + "_E4_B8_8B_E9_99_8D_E6_B2_BF = 0;"] = "uint8 " + value_shujv + "_E4_B8_8B_E9_99_8D_E6_B2_BF = 0;"
    Blockly.Arduino.definitions_['var_declare_' + "uint8 " + value_shujv + "_E7_BC_93_E5_AD_98 = 0;"] = "uint8 " + value_shujv + "_E7_BC_93_E5_AD_98 = 0;"
    Blockly.Arduino.definitions_['var_declare_' + '\n' + "void " + value_shujv + "_yan_mo_kuai(uint8 x){" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8B_E9_99_8D_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = ((x^" + value_shujv + "_E7_BC_93_E5_AD_98)&x);" + '\n' + value_shujv + "_E4_B8_8B_E9_99_8D_E6_B2_BF = ((x^" + value_shujv + "_E7_BC_93_E5_AD_98)&~x);" + '\n' + value_shujv + "_E7_BC_93_E5_AD_98 = x;}"] = '\n' + "void " + value_shujv + "_yan_mo_kuai(uint8 x){" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8B_E9_99_8D_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = ((x^" + value_shujv + "_E7_BC_93_E5_AD_98)&x);" + '\n' + value_shujv + "_E4_B8_8B_E9_99_8D_E6_B2_BF = ((x^" + value_shujv + "_E7_BC_93_E5_AD_98)&~x);" + '\n' + value_shujv + "_E7_BC_93_E5_AD_98 = x;}"
    var code = value_shujv + "_yan_mo_kuai(" + value_shujv + ");" + "\n";
    return code;
};
Blockly.Arduino['pcon_pd'] = function(block) {
    // TODO: Assemble Arduino into code variable.
    var code = "PCON = PD;" + "\n";
    return code;
};
Blockly.Arduino['yan_x'] = function(block) {
    var value_shujv = Blockly.Arduino.valueToCode(block, 'shujv', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "bit " + value_shujv + "_xia_yan();"] = "bit " + value_shujv + "_xia_yan();"
    Blockly.Arduino.definitions_['var_declare_' + "bit " + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF = 0;"] = "bit " + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF = 0;"
    Blockly.Arduino.definitions_['var_declare_' + "bit " + value_shujv + "_E4_B8_8B_E7_BC_93_E5_AD_98 = 0;"] = "bit " + value_shujv + "_E4_B8_8B_E7_BC_93_E5_AD_98 = 0;"
    Blockly.Arduino.definitions_['var_declare_' + '\n' + "bit " + value_shujv + "_xia_yan(){bit x=" + value_shujv + ";" + '\n' + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF = ((x^" + value_shujv + "_E4_B8_8B_E7_BC_93_E5_AD_98)&~x);" + '\n' + value_shujv + "_E4_B8_8B_E7_BC_93_E5_AD_98 = x;" + '\n' + "return " + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF;}"] = '\n' + "bit " + value_shujv + "_xia_yan(){bit x=" + value_shujv + ";" + '\n' + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF = ((x^" + value_shujv + "_E4_B8_8B_E7_BC_93_E5_AD_98)&~x);" + '\n' + value_shujv + "_E4_B8_8B_E7_BC_93_E5_AD_98 = x;" + '\n' + "return " + value_shujv + "_E4_B8_8B_E5_8D_87_E6_B2_BF;}"
    var code = value_shujv + "_xia_yan(" + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['yan_s'] = function(block) {
    var value_shujv = Blockly.Arduino.valueToCode(block, 'shujv', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_' + "bit " + value_shujv + "_shang_yan();"] = "bit " + value_shujv + "_shang_yan();"
    Blockly.Arduino.definitions_['var_declare_' + "bit " + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;"] = "bit " + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;"
    Blockly.Arduino.definitions_['var_declare_' + "bit " + value_shujv + "_E4_B8_8A_E7_BC_93_E5_AD_98 = 0;"] = "bit " + value_shujv + "_E4_B8_8A_E7_BC_93_E5_AD_98 = 0;"
    Blockly.Arduino.definitions_['var_declare_' + '\n' + "bit " + value_shujv + "_shang_yan(){bit x=" + value_shujv + ";" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = ((x^" + value_shujv + "_E4_B8_8A_E7_BC_93_E5_AD_98)&x);" + '\n' + value_shujv + "_E4_B8_8A_E7_BC_93_E5_AD_98 = x;" + '\n' + "return " + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF;}"] = '\n' + "bit " + value_shujv + "_shang_yan(){bit x=" + value_shujv + ";" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = 0;" + '\n' + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF = ((x^" + value_shujv + "_E4_B8_8A_E7_BC_93_E5_AD_98)&x);" + '\n' + value_shujv + "_E4_B8_8A_E7_BC_93_E5_AD_98 = x;" + '\n' + "return " + value_shujv + "_E4_B8_8A_E5_8D_87_E6_B2_BF;}"
    var code = value_shujv + "_shang_yan(" + ")";
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
