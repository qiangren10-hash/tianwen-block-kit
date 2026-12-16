Blockly.Blocks['midi_demo_4'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MIDI 播放【早安隆回】")
            .appendField("T = ")
            .appendField(new Blockly.FieldNumber(80, 0, 255), "dem0_4");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('播放midi音乐.\nT表示速度,数字越大播放速度越快');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_play_diy'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("播放编好的MIDI代码   T = ")
            .appendField(new Blockly.FieldNumber(60, 0, 255), "diy_play");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('播放自己编写的MIDI代码.\nT表示速度,数字越大播放速度越快');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_diy'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("编辑midi代码:")
            .appendField(new Blockly.FieldTextInput("//输入MIDI代码,以逗号分隔"), "midi");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('编写自己的midi代码，都是用大写字母表示，一共有3个八度，C0[低音]，C[中音]，C1[高音].\nC代表音符[1234567]对应的[ABCDEFG].\n后面的数字表示演奏哪个八度，0是低八度，1是高八度，什么没有就是中音.\n时值用大写L表示。如：L4，代表4分音符.\n时值分别有：[L1,L2,L4,L8,L16,L32]，分别对应着[全音符，2分，4分，8分，16分，32分音符].\n在时值LX的后面加一个0可以表示一位附点音符，如：L40,L80...\n字母N表示休止符，在需要停顿的地方使用.\n直接输就可以，用逗号分隔，开头必须是音符，末尾必须是一个时值，下面是一个例子:\nG,L8,A,L8,G,L8,A,L8,G,L8,A,L8,G,L4,G,L8,A0,L8,B,L8,A,L8,G,L4,E,L4,G,L8,G,L8,E,L8,F,L8,G,L8,G,L8,E,L4,G,L8,G,L8,E,L8,F,L8,G,L4,G,L4,E,L4,C,L8,F,L8,E,L8,D,L8,C,L8,D,L8,C,L4');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_beat1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("节拍器：哒哒哒哒.")
            .appendField("T = ")
            .appendField(new Blockly.FieldNumber(60, 0, 255), "beat1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('一拍响一下，T表示速度，需要放入循环中使用，建议放在线程中。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_beat0'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("节拍器：滴答滴答..")
            .appendField("T = ")
            .appendField(new Blockly.FieldNumber(60, 0, 255), "beat0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('一拍响两下，T表示速度，需要放入循环中使用，建议放在线程中。');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_demo_0'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MIDI 播放【沧海一声笑】")
            .appendField("T = ")
            .appendField(new Blockly.FieldNumber(60, 0, 255), "mod_0");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('播放midi音乐.\nT表示速度,数字越大播放速度越快');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_demo_3'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MIDI 播放【赛马】")
            .appendField("T = ")
            .appendField(new Blockly.FieldNumber(110, 0, 255), "mod_3");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('播放midi音乐.\nT表示速度,数字越大播放速度越快');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_demo_2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MIDI 播放【孤勇者】")
            .appendField("T = ")
            .appendField(new Blockly.FieldNumber(60, 0, 255), "mod_2");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('播放midi音乐.\nT表示速度,数字越大播放速度越快');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_demo_1'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MIDI 播放【别知己】")
            .appendField("T = ")
            .appendField(new Blockly.FieldNumber(60, 0, 255), "mod_1");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('播放midi音乐.\nT表示速度,数字越大播放速度越快');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_play'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("MIDI演奏音符")
            .appendField(new Blockly.FieldDropdown([["[低音] C0", "262"], ["D0", "294"], ["E0", "330"], ["F0", "394"], ["G0", "392"], ["A0", "440"], ["B0", "494"], ["[中音] C", "523"], ["D", "587"], ["E", "659"], ["F", "698"], ["G", "784"], ["A", "880"], ["B", "988"], ["[高音] C1", "1047"], ["D1", "1175"], ["E1", "1319"], ["F1", "1397"], ["G1", "1568"], ["A1", "1760"], ["B1", "1976"], ["N", "0"]]), "onte")
            .appendField("演奏时长")
            .appendField(new Blockly.FieldNumber(60, 0, 255), "midi_time");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('演奏一个音符，有3个八度可以选择，太长了不好选，所以没弄.\n演奏时长表示速度,数字越大播放速度越快');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
Blockly.Blocks['midi_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化无源蜂鸣器")
            .appendField("在引脚")
            .appendField(new Blockly.FieldDropdown([["PA4", "4"], ["PA2", "2"], ["PA3", "3"], ["PA0", "0"], ["PA5", "5"], ["PA6", "6"], ["PB5", "13"], ["PB6", "14"], ["PC4", "20"]]), "init")
            .appendField("上");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(180);
        this.setTooltip('初始化无源蜂鸣器在选定引脚，只需要这一条指令\n 正确的使用方式是本初始化图形搭配任意一条播放块\n 如果播放自己编写的就需要再添加一条播放命令(初始化，编辑midi，播放编好的midi).');
        this.setHelpUrl('https://haohaodada.com/new/bbs/forum.php?mod=viewthread&tid=840&extra=');
    }
};
