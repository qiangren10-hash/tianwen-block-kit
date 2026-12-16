Blockly.Arduino['lb_fma_math_var_chinese'] = function(block) {
    var variable_n0 = Blockly.Arduino.variableDB_.getName(block.getFieldValue('n0'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var str=variable_n0;
    var id=str.indexOf('__');
    var code='';
    if(id!=-1){
       code=str.slice(0,id);
    }else{
       code=str;
    }
    return [code, 0];
    return '';
};
Blockly.Arduino['lb_fma_math_t_v_o_in'] = function(block) {
    var variable_var0 = Blockly.Arduino.variableDB_.getName(block.getFieldValue('var0'), Blockly.Variables.NAME_TYPE);
    var dropdown_opt0 = block.getFieldValue('opt0');
    var value_p0 = Blockly.Arduino.valueToCode(block, 'P0', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '';
        var str=variable_var0;
        var str1='';
        var id=str.indexOf('__');
        //var id=str.findSpaces;
        if(id!=-1){
           str1=str.slice(0,id);
        }else{
           str1=str;
        }
            if(dropdown_opt0 =='1'){
                code=  str1 + '++;\n';
            }
            else if(dropdown_opt0 =='2'){
                code=  str1 + '--;\n';
            }else{
              code= str1 + dropdown_opt0 + value_p0+';\n';
            };
    return code;
};
Blockly.Arduino['lb_mfc_superstring_init'] = function(block) {
    var dropdown_n0 = block.getFieldValue('n0');
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var value_v1 = Blockly.Arduino.valueToCode(block, 'v1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var htxt='';//'LB_MFC_Point_';
    
    if(dropdown_n0=='String'){
        htxt='LB_MFC_SuperString_';
    }else{
        htxt='';
    }
        Blockly.Arduino.definitions_['var_declare_' +htxt+value_v0] = dropdown_n0 +' *' + 
        htxt + value_v0+';//托管数组或字符串用的指针';//声明一个全局字符串指针
    var code = '';
        if(dropdown_n0=='String'){
          code=htxt+value_v0 +'=&'+value_v1 + ';\n';
        }else{
          code=htxt+value_v0 +'='+value_v1 + ';\n';
        };
    return code;
};
Blockly.Arduino['lb_mfb_countdown_do'] = function(block) {
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var statements_ctxt = Blockly.Arduino.statementToCode(block, 'ctxt');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_'+value_v0] = 'uint32_t ' + 
        'GC_' + value_v0 + '=0xFFFFFFFF;//倒计数单元声明'
    var code = 'if(GC_'+value_v0 +' && GC_' + value_v0 + '< 0XFFFFFFFF){\n' +
            '  GC_'+value_v0 + '--;}else if(!GC_'+ value_v0+'){\n' +
            '  GC_' + value_v0 +'--;\n' +
            statements_ctxt +'}\n';
    return code;
};
Blockly.Arduino['lb_mfb_countdown_get'] = function(block) {
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_op = block.getFieldValue('op');
    // TODO: Assemble Arduino into code variable.
    var code = '';
            var pCode='';
            if(dropdown_op ==0){
                pCode="(!GC_"+value_v0 + ' || GC_' + value_v0 +'==0xFFFFFFFF)';
            }
            if(dropdown_op ==1){
                pCode='GC_'+value_v0 + '+1';
            }
            code=pCode;;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['lb_mfb_countdown_set'] = function(block) {
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var value_v1 = Blockly.Arduino.valueToCode(block, 'v1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = 'GC_' + value_v0 +'='+value_v1 +';\n';
    return code;
};
Blockly.Arduino['lbmfa_luoji_x_to_y'] = function(block) {
    var value_v1 = Blockly.Arduino.valueToCode(block, 'v1', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_m = block.getFieldValue('m');
    var value_v2 = Blockly.Arduino.valueToCode(block, 'v2', Blockly.Arduino.ORDER_ATOMIC);
    var value_v3 = Blockly.Arduino.valueToCode(block, 'v3', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '';
            if(dropdown_m =='y'){
              code= '(' + value_v1 + '>=' + value_v2 + ')&&(' + value_v1 + '<=' + value_v3 + ')';
            }else{
              code= '(' + value_v1 + '<' + value_v2 + ')||(' + value_v1 + '>' + value_v3 + ')';
            };;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['lb_mfc_superstring_geta'] = function(block) {
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_opt0 = block.getFieldValue('opt0');
    // TODO: Assemble Arduino into code variable.
    Blockly.Arduino.definitions_['var_declare_'+value_v1] = 'String *' + 
        'pStr_' + value_v1+';//托管字符串用的指针';//声明一个全局字符串指针
    var code = 'pStr_'+value_v1 +'=&'+value_v0 + '\n';
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['lb_mfc_superstring_savea'] = function(block) {
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_opt0 = block.getFieldValue('opt0');
    var value_v1 = Blockly.Arduino.valueToCode(block, 'v1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '';
        var c1='LB_MFC_SuperString_'+value_v0;
        if(dropdown_opt0==0){
          code='if('+c1+'){\n'
          code+=c1 +'->toCharArray('+value_v1+',sizeof('+value_v1+')'+',0);\n';
           code+='}\n'
        }else if(dropdown_opt0==1){
          
        }
        return code;;
    return code;
};
Blockly.Arduino['lb_mfc_superstring_qa'] = function(block) {
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_opt0 = block.getFieldValue('opt0');
    var value_v1 = Blockly.Arduino.valueToCode(block, 'v1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '';
                    var pCode='';
                    if(dropdown_opt0==0){
                        pCode='(uint32_t)(LB_MFC_SuperString_' + value_v0 + '->indexOf(' + value_v1 + ',0)+1)\n';
                    }
                    if(dropdown_opt0==1){
                        pCode='//暂无功能';
                    }
                    code=pCode;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['lb_fma_math_out_t_v_o'] = function(block) {
    var value_p0 = Blockly.Arduino.valueToCode(block, 'P0', Blockly.Arduino.ORDER_ATOMIC);
    var dropdown_opt0 = block.getFieldValue('opt0');
    var text_t0 = block.getFieldValue('t0');
    var value_p1 = Blockly.Arduino.valueToCode(block, 'P1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var code = '';
            if(dropdown_opt0 =='0'){
              code=  value_p0+ text_t0 + value_p1;
            }else{
              code=  value_p0 + dropdown_opt0 + value_p1;
            }; 
            // TODO: Change ORDER_NONE to the correct strength.
            return [code, Blockly.Arduino.ORDER_NONE];;
    // TODO: Change ORDER_NONE to the correct strength.
    return [code, Blockly.Arduino.ORDER_NONE];
};
Blockly.Arduino['lb_fma_math_array_get'] = function(block) {
    var variable_n0 = Blockly.Arduino.variableDB_.getName(block.getFieldValue('n0'), Blockly.Variables.NAME_TYPE);
    var value_p0 = Blockly.Arduino.valueToCode(block, 'P0', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var str=variable_n0;
    var id=str.indexOf('__');
    var code='';
    if(id!=-1){
       code='*('+str.slice(0,id)+'+'+value_p0+')';
    }else{
       code='*('+str+'+'+value_p0+')';
    }
    return [code, Blockly.Arduino.ORDER_NONE];
    return '';
};
Blockly.Arduino['lb_fma_math_array_set'] = function(block) {
    var variable_n0 = Blockly.Arduino.variableDB_.getName(block.getFieldValue('n0'), Blockly.Variables.NAME_TYPE);
    var value_p0 = Blockly.Arduino.valueToCode(block, 'P0', Blockly.Arduino.ORDER_ATOMIC);
    var value_p1 = Blockly.Arduino.valueToCode(block, 'P1', Blockly.Arduino.ORDER_ATOMIC);
    // TODO: Assemble Arduino into code variable.
    var str=variable_n0;
    var id=str.indexOf('__');
    var code='';
    if(id!=-1){
       code=str.slice(0,id)+'['+value_p0+']='+value_p1;
    }else{
       code=str+'['+value_p0+']='+value_p1;
    }
    code+=';';
    return [code];
    return '';
};
Blockly.Arduino['lb_fma_math_var_create_chinese'] = function(block) {
    var variable_n0 = Blockly.Arduino.variableDB_.getName(block.getFieldValue('n0'), Blockly.Variables.NAME_TYPE);
    var dropdown_opt2 = block.getFieldValue('opt2');
    var dropdown_opt0 = block.getFieldValue('opt0');
    var dropdown_opt1 = block.getFieldValue('opt1');
    var text_t0 = block.getFieldValue('t0');
    // TODO: Assemble Arduino into code variable.
    var ClassTxt='';
    var str=variable_n0;
    var id=str.indexOf('__');
    var str1='';
    if(id!=-1){
       str1=str.slice(0,id);
    }else{
       str1=str;
    }
    let v0=dropdown_opt0;
    if(v0==0){
        ClassTxt='code ';
    }else if(v0==1){
        ClassTxt='data ';
    }else if(v0==2){
        ClassTxt='xdata ';
    }else{
        ClassTxt='';
    }
    let type0='';
    v0=dropdown_opt1;
    if(v0==0){
        type0='uint8_t ';
    }else if(v0==1){
        type0='uint16_t ';
    }else if(v0==2){
        type0='uint32_t ';
    }else if(v0==3){
        type0='int8_t ';
    }else if(v0==4){
        type0='int16_t ';
    }else if(v0==5){
        type0='int32_t ';
    }else if(v0==6){
        type0='float ';
    }else if(v0==7){
        type0='bit ';
    }else if(v0==8){
        type0='bool ';
    }else{
        type0='';
    }
    if(dropdown_opt2==0){
        Blockly.Arduino.definitions_['var_declare_' + str1] =text_t0+ ClassTxt+type0+str1+';';
    }else if((dropdown_opt2==1)){
        var code=text_t0+ClassTxt+type0+str1+';'  
        return code;
    }
    return '';
};
Blockly.Arduino['lb_fma_math_define_chinese'] = function(block) {
    var text_t0 = block.getFieldValue('t0');
    var variable_n0 = Blockly.Arduino.variableDB_.getName(block.getFieldValue('n0'), Blockly.Variables.NAME_TYPE);
    // TODO: Assemble Arduino into code variable.
    var str=variable_n0;
    var id=str.indexOf('__');
    var code='';
    if(id!=-1){
       code=str.slice(0,id);
    }else{
       code=str;
    }
    Blockly.Arduino.definitions_['define_' + text_t0] = '#define ' + code + ' '+text_t0 ;
    return '';
    return '';
};
Blockly.Arduino['lb_prg_ctrii_count_box'] = function(block) {
    var value_v0 = Blockly.Arduino.valueToCode(block, 'v0', Blockly.Arduino.ORDER_ATOMIC);
    var value_v1 = Blockly.Arduino.valueToCode(block, 'v1', Blockly.Arduino.ORDER_ATOMIC);
    var statements_ctxt = Blockly.Arduino.statementToCode(block, 'ctxt');
    var dropdown_opt0 = block.getFieldValue('opt0');
    // TODO: Assemble Arduino into code variable.
    var c1='GSC_'+value_v0;
    Blockly.Arduino.definitions_['var_declare_'+c1] = 'uint32_t ' + 
        c1 + '=0xFFFFFFFF;//约定执行单元的计数器定义';
    var code='';
    if(dropdown_opt0==0){
        code = 'if('+c1 +' && '+c1 + '< 0XFFFFFFFF){\n' +
          '  '+c1 + '--;\n}else if(!'+c1+'){\n' +
          '  '+c1 +'='+value_v1+';\n' +
          statements_ctxt +'\n}\n'+
          '';
    }else if(dropdown_opt0==1){
        code = 'if('+c1 +' && '+c1 + '< 0XFFFFFFFF){\n' +
          '  '+c1 +'--;\n}else if(!'+c1+'){\n' +
          statements_ctxt +'\n}\n'+
          '';   
    }else if(dropdown_opt0==2){
      code = 'if('+c1 +' && '+c1 + '< 0XFFFFFFFF){\n' +
        '  '+c1 +'--;\n}else if(!'+c1+'){\n' +
        '  '+c1 +'--;\n' +
        statements_ctxt +'\n}\n'+
        '';   
    }
    return code;
    return '';
};
