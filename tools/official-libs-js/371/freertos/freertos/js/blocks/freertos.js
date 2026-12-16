Blockly.Blocks['asr_freertos_vtaskcreate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建线程");
        this.appendDummyInput()
            .appendField("任务函数")
            .appendField(new Blockly.FieldTextInput("pxTaskCode"), "pxTaskCode");
        this.appendDummyInput()
            .appendField("任务名")
            .appendField(new Blockly.FieldTextInput("pcName"), "pcName");
        this.appendValueInput("usStackDepth")
            .setCheck(null)
            .appendField("堆栈大小");
        this.appendValueInput("uxPriotiry")
            .setCheck(null)
            .appendField("优先级");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vtaskdelete'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("删除自身线程");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphorecreatebinary'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建二值信号量")
            .appendField(new Blockly.FieldTextInput("BinarySemaphore"), "BinarySemaphore");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphoregive'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("释放信号量(二值/计数型/互斥)")
            .appendField(new Blockly.FieldTextInput("Semaphore"), "BinarySemaphore");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphoretake'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取信号量(二值/计数型/互斥)")
            .appendField(new Blockly.FieldTextInput("Semaphore"), "BinarySemaphore");
        this.appendValueInput("xBlockTime")
            .setCheck(null)
            .appendField("阻塞时间");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphorecreatecounting'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建计数型信号量")
            .appendField(new Blockly.FieldTextInput("CountSemaphore"), "CountSemaphore");
        this.appendValueInput("uxMaxCount")
            .setCheck(null)
            .appendField("最大计数值");
        this.appendValueInput("uxInitialCount")
            .setCheck(null)
            .appendField("初始值");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_uxsemaphoregetcount'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取计数型信号量值")
            .appendField(new Blockly.FieldTextInput("CountSemaphore"), "CountSemaphore");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphorecreatemutex'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建互斥信号量")
            .appendField(new Blockly.FieldTextInput("MutexSemaphore"), "MutexSemaphore");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphorecreaterecursivemutex'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("创建递归互斥信号量")
            .appendField(new Blockly.FieldTextInput("RecursiveMutex"), "RecursiveMutex");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphoretakerecursive'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取递归互斥信号量")
            .appendField(new Blockly.FieldTextInput("RecursiveMutex"), "RecursiveMutex");
        this.appendValueInput("xBlockTime")
            .setCheck(null)
            .appendField("阻塞时间");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphoregiverecursiv'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("释放递归互斥信号量")
            .appendField(new Blockly.FieldTextInput("RecursiveMutex"), "RecursiveMutex");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_pvportmalloc'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内存申请");
        this.appendValueInput("xWantedSize")
            .setCheck(null)
            .appendField("大小(字节)");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vportfree'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("内存释放")
            .appendField(new Blockly.FieldTextInput("pv"), "pv");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xqueuecreate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建队列消息")
            .appendField(new Blockly.FieldTextInput("message1"), "msg");
        this.appendValueInput("ItemSize")
            .setCheck(null)
            .appendField("单消息长度(字节)");
        this.appendValueInput("len")
            .setCheck(null)
            .appendField("队列消息数");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xqueuesend'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("向消息")
            .appendField(new Blockly.FieldTextInput("message1"), "msg");
        this.appendDummyInput()
            .appendField("发送&")
            .appendField(new Blockly.FieldVariable("var"), "var");
        this.appendValueInput("time")
            .setCheck(null)
            .appendField("等待时间");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xqueuesendfromisr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("中断内 向消息")
            .appendField(new Blockly.FieldTextInput("message1"), "msg");
        this.appendDummyInput()
            .appendField("发送&")
            .appendField(new Blockly.FieldVariable("var"), "var");
        this.appendValueInput("woken")
            .setCheck(null)
            .appendField("是否唤醒任务");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xtimercb'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("软件定时器")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]]), "timex")
            .appendField("回调函数");
        this.appendStatementInput("timer_cb")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xtimerstart'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("启动软件定时器")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]]), "timex");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xtimerstop'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("停止软件定时器")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]]), "timex");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_critical'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("临界保护");
        this.appendStatementInput("fun")
            .setCheck(null);
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupcreate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建事件标志组")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupclearbits'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("事件标志组")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup");
        this.appendDummyInput()
            .appendField("位")
            .appendField(new Blockly.FieldDropdown([["0", "0x01"], ["1", "0x02"], ["2", "0x04"], ["3", "0x08"], ["4", "0x10"], ["5", "0x20"], ["6", "0x40"], ["7", "0x80"]]), "bit")
            .appendField("清零");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupsetbits'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("事件标志组")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup");
        this.appendDummyInput()
            .appendField("位")
            .appendField(new Blockly.FieldDropdown([["0", "0x01"], ["1", "0x02"], ["2", "0x04"], ["3", "0x08"], ["4", "0x10"], ["5", "0x20"], ["6", "0x40"], ["7", "0x80"]]), "bit")
            .appendField("置一");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupsetbitsfromisr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("中断内 事件标志组")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup");
        this.appendDummyInput()
            .appendField("位")
            .appendField(new Blockly.FieldDropdown([["0", "0x01"], ["1", "0x02"], ["2", "0x04"], ["3", "0x08"], ["4", "0x10"], ["5", "0x20"], ["6", "0x40"], ["7", "0x80"]]), "bit")
            .appendField("置一");
        this.appendDummyInput()
            .appendField("标记是否任务切换")
            .appendField(new Blockly.FieldVariable("var"), "var");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupgetbits'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("获取事件标志组")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup")
            .appendField("值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphoregivefromisr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("中断内 释放信号量(二值/计数型/互斥)")
            .appendField(new Blockly.FieldTextInput("BinarySemaphore"), "BinarySemaphore");
        this.appendDummyInput()
            .appendField("标记是否任务切换")
            .appendField(new Blockly.FieldVariable("var"), "var");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xsemaphoretakefromisr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("中断内 获取信号量(二值/计数型/互斥)")
            .appendField(new Blockly.FieldTextInput("BinarySemaphore"), "BinarySemaphore");
        this.appendDummyInput()
            .appendField("标记是否任务切换")
            .appendField(new Blockly.FieldVariable("var"), "var");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupclearbitsfromisr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("中断内 事件标志组")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup");
        this.appendDummyInput()
            .appendField("位")
            .appendField(new Blockly.FieldDropdown([["0", "0x01"], ["1", "0x02"], ["2", "0x04"], ["3", "0x08"], ["4", "0x10"], ["5", "0x20"], ["6", "0x40"], ["7", "0x80"]]), "bit")
            .appendField("清零");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupgetbitsfromisr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("中断内 获取事件标志组")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup")
            .appendField("值");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xeventgroupwaitbits'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("等待指定事件")
            .appendField(new Blockly.FieldTextInput("xEventGroup"), "xEventGroup");
        this.appendValueInput("bit")
            .setCheck(null)
            .appendField("   事件标志组值");
        this.appendDummyInput()
            .appendField("退出后事件位")
            .appendField(new Blockly.FieldDropdown([["清零", "pdTRUE"], ["不变", "pdFALSE"]]), "clr");
        this.appendDummyInput()
            .appendField("等待事件")
            .appendField(new Blockly.FieldDropdown([["全置1", "pdTRUE"], ["任意一个置1", "pdFALSE"]]), "waitforall");
        this.appendValueInput("time")
            .setCheck(null)
            .appendField("阻塞时间");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xqueuereceive'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("接收消息")
            .appendField(new Blockly.FieldTextInput("message1"), "msg");
        this.appendDummyInput()
            .appendField("存入&")
            .appendField(new Blockly.FieldVariable("var"), "var");
        this.appendValueInput("time")
            .setCheck(null)
            .appendField("等待时间");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vtaskcreate2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建线程");
        this.appendDummyInput()
            .appendField("任务函数")
            .appendField(new Blockly.FieldTextInput("pxTaskCode"), "pxTaskCode");
        this.appendDummyInput()
            .appendField("任务名")
            .appendField(new Blockly.FieldTextInput("pcName"), "pcName");
        this.appendDummyInput()
            .appendField("任务句柄")
            .appendField(new Blockly.FieldTextInput("pcHandle"), "pcHandle");
        this.appendValueInput("usStackDepth")
            .setCheck(null)
            .appendField("堆栈大小");
        this.appendValueInput("uxPriotiry")
            .setCheck(null)
            .appendField("优先级");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vtaskdelete2'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("删除线程")
            .appendField("任务句柄")
            .appendField(new Blockly.FieldTextInput("pcHandle"), "pcHandle");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_xtimercreate'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("新建软件定时器")
            .appendField(new Blockly.FieldDropdown([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]]), "timex");
        this.appendValueInput("time")
            .setCheck(null)
            .appendField("每隔");
        this.appendDummyInput()
            .appendField("ms")
            .appendField(new Blockly.FieldDropdown([["单次运行", "0"], ["重复运行", "1"]]), "type");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_taskfun'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("线程")
            .appendField(new Blockly.FieldTextInput("app"), "app");
        this.appendStatementInput("NAME")
            .setCheck(null);
        this.setInputsInline(true);
        this.setColour(120);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vportmaxdelay'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["portMAX_DELAY", "portMAX_DELAY"]]), "delay");
        this.setInputsInline(true);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vtasksuspend'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("挂起任务")
            .appendField("任务句柄")
            .appendField(new Blockly.FieldTextInput("task"), "task");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vtaskresume'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("恢复任务运行")
            .appendField("任务句柄")
            .appendField(new Blockly.FieldTextInput("task"), "task");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['asr_freertos_vtaskresumefromisr'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("恢复任务运行(中断内)")
            .appendField("任务句柄")
            .appendField(new Blockly.FieldTextInput("task"), "task");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
