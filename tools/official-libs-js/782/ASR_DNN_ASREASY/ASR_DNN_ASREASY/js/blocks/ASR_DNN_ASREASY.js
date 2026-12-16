Blockly.Blocks['asr_dnn_asreasy'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("设置模型DNN类别（ASREASY专用）")
            .appendField(new Blockly.FieldDropdown([["中文普通话通用_pro_V1_0.6M_V00923", "00923"], ["中文普通话用_pro4_V2_0.6M_V01051", "01051"], ["中文普通话晾衣杆用_pro4_V2_0.6M_V01170", "01170"], ["中文电饭锅领域专用_pro4_V7_0.6M_V01529", "01529"], ["中文晾衣杆领域专用_pro4_V6_0.6M_V01531", "01531"], ["中文取暖器通用_pro4_V1_0.6M_V01604", "01604"], ["中文茶吧机通用_pro4_V12_0.6M_V01663", "01663"]]), "dnn");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('');
        this.setHelpUrl('http://haohaodada.com/new/bbs/');
    }
};
