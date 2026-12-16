Blockly.Blocks['dma1_rxtx'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DMA通道")
            .appendField(new Blockly.FieldDropdown([["UART1_TX", "UART1_TX"], ["UART1_RX", "UART1_RX"], ["ADC", "ADC"], ["SPI1_TX", "SPI1_TX"], ["SPI1_RX", "SPI1_RX"], ["I2C1_TX", "I2C1_TX"], ["I2C1_RX", "I2C1_RX"], ["TIM1_CH1", "TIM1_CH1"], ["TIM1_CH2", "TIM1_CH2"], ["TIM1_CH3", "TIM1_CH3"], ["TIM1_CH4", "TIM1_CH4"], ["TIM2_CH1", "TIM2_CH1"], ["TIM2_CH2", "TIM2_CH2"], ["TIM2_CH3", "TIM2_CH3"], ["TIM2_CH4", "TIM2_CH4"]]), "NAME");
        this.appendValueInput("data")
            .setCheck(null)
            .appendField("DMA收发数据");
        this.appendValueInput("len")
            .setCheck(null)
            .appendField("长度");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dma_rxtx_start'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("初始化DMA");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dma_init'] = {
    init: function() {
        this.appendDummyInput()
            .appendField("DMA通道")
            .appendField(new Blockly.FieldDropdown([["UART1_TX", "UART1_TX"], ["UART1_RX", "UART1_RX"], ["ADC", "ADC"], ["SPI1_TX", "SPI1_TX"], ["SPI1_RX", "SPI1_RX"], ["I2C1_TX", "I2C1_TX"], ["I2C1_RX", "I2C1_RX"], ["TIM1_CH1", "TIM1_CH1"], ["TIM1_CH2", "TIM1_CH2"], ["TIM1_CH3", "TIM1_CH3"], ["TIM1_CH4", "TIM1_CH4"], ["TIM2_CH1", "TIM2_CH1"], ["TIM2_CH2", "TIM2_CH2"], ["TIM2_CH3", "TIM2_CH3"], ["TIM2_CH4", "TIM2_CH4"]]), "tongdao");
        this.appendDummyInput()
            .appendField("存储器地址模式")
            .appendField(new Blockly.FieldDropdown([["递增", "DMA_MemoryInc_Enable"], ["不变", "DMA_MemoryInc_Disable"]]), "DMA_MemoryInc");
        this.appendDummyInput()
            .appendField("外设地址数据宽度")
            .appendField(new Blockly.FieldDropdown([["8 位", "DMA_PeripheralDataSize_Byte"], ["16 位", "DMA_PeripheralDataSize_HalfWord"], ["32 位", "DMA_PeripheralDataSize_Word"]]), "DMA_PeripheralDataSize");
        this.appendDummyInput()
            .appendField("存储器地址数据宽度")
            .appendField(new Blockly.FieldDropdown([["8 位", "DMA_MemoryDataSize_Byte"], ["16 位", "DMA_MemoryDataSize_HalfWord"], ["32 位", "DMA_MemoryDataSize_Word"]]), "DMA_MemoryDataSize");
        this.appendDummyInput()
            .appendField("存储器到存储器模式")
            .appendField(new Blockly.FieldDropdown([["打开", "DMA_M2M_Enable"], ["关闭", "DMA_M2M_Disable"]]), "DMA_M2M");
        this.appendValueInput("DMA_PeripheralBaseAddr")
            .setCheck(null)
            .appendField("外设地址");
        this.appendDummyInput()
            .appendField("优先级")
            .appendField(new Blockly.FieldDropdown([["最高", "DMA_Priority_VeryHigh"], ["高", "DMA_Priority_High"], ["中", "DMA_Priority_Medium"], ["低", "DMA_Priority_Low"]]), "DMA_Priority");
        this.appendValueInput("DMA_MemoryBaseAddr")
            .setCheck(null)
            .appendField("储存器地址");
        this.appendDummyInput()
            .appendField("数据源")
            .appendField(new Blockly.FieldDropdown([["存储器", "DMA_DIR_PeripheralDST"], ["外设", "DMA_DIR_PeripheralSRC"]]), "DMA_DIR");
        this.appendValueInput("DMA_BufferSize")
            .setCheck(null)
            .appendField("数据长度");
        this.appendDummyInput()
            .appendField("外设地址模式")
            .appendField(new Blockly.FieldDropdown([["递增", "DMA_PeripheralInc_Enable"], ["不变", "DMA_PeripheralInc_Disable"]]), "DMA_PeripheralInc");
        this.appendDummyInput()
            .appendField("通道模式")
            .appendField(new Blockly.FieldDropdown([["循环", "DMA_Mode_Circular"], ["单次", "DMA_Mode_Normal"]]), "DMA_Mode");
        this.appendDummyInput()
            .appendField("通道初始化状态")
            .appendField(new Blockly.FieldDropdown([["打开", "ENABLE"], ["关闭", "DISABLE"]]), "OFF");
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART1_TX", "USART_DMACmd(USART1, USART_DMAReq_Tx, ENABLE);//开启串口DMA发送"], ["UART1_RX", "USART_DMACmd(USART1, USART_DMAReq_Rx, ENABLE);//开启串口DMA发送"], ["ADC1", "ADC_DMACmd(ADC1, ENABLE);"], ["SPI1_TX", "SPI_I2S_DMACmd(SPI1, SPI_I2S_DMAReq_Tx, ENABLE);"], ["SPI1_RX", "SPI_I2S_DMACmd(SPI1, SPI_I2S_DMAReq_Rx, ENABLE);"], ["I2C1", "I2C_DMACmd(I2C1, ENABLE);"]]), "DMA_WAISHE")
            .appendField("使能DMA");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dma_id'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART1", "(u32) (&USART1->DATAR)"], ["ADC1", "(u32)&ADC1->RDATAR"], ["IIC1", "( u32 )&I2C1->DATAR"], ["SPI1", "(u32)&SPI1->DATAR"], ["TIM1_CH1", "(u32)&TIM1->CH1CVR"], ["TIM1_CH2", "(u32)&TIM1->CH2CVR"], ["TIM1_CH3", "(u32)&TIM1->CH3CVR"], ["TIM1_CH4", "(u32)&TIM1->CH4CVR"], ["TIM2_CH1", "(u32)&TIM2->CH1CVR"], ["TIM2_CH2", "(u32)&TIM2->CH2CVR"], ["TIM2_CH3", "(u32)&TIM2->CH3CVR"], ["TIM2_CH4", "(u32)&TIM2->CH4CVR"]]), "NAME");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
Blockly.Blocks['dma_tongdao'] = {
    init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([["UART1_TX", "DMA1_Channel4"], ["UART1_RX", "DMA1_Channel5"], ["ADC", "DMA1_Channel1"], ["SPI1_TX", "DMA1_Channel3"], ["SPI1_RX", "DMA1_Channel2"], ["I2C1_TX", "DMA1_Channel6"], ["I2C1_RX", "DMA1_Channel7"], ["TIM1_CH1", "DMA1_Channel2"], ["TIM1_CH2", "DMA1_Channel3"], ["TIM1_CH3", "DMA1_Channel6"], ["TIM1_CH4", "DMA1_Channel4"], ["TIM2_CH1", "DMA1_Channel5"], ["TIM2_CH2", "DMA1_Channel7"], ["TIM2_CH3", "DMA1_Channel1"], ["TIM2_CH4", "DMA1_Channel7"]]), "NAME");
        this.setInputsInline(false);
        this.setOutput(true, null);
        this.setColour(260);
        this.setTooltip('');
        this.setHelpUrl('http://bbs.haohaodada.com');
    }
};
