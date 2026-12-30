# struct – 打包和解包原始数据类型 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F29-struct-%E2%80%93-%E6%89%93%E5%8C%85%E5%92%8C%E8%A7%A3%E5%8C%85%E5%8E%9F%E5%A7%8B%E6%95%B0%E6%8D%AE%E7%B1%BB%E5%9E%8B

文档 

# struct – 打包和解包原始数据类型

 更新于 2025-02-06 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/29-struct-–-打包和解包原始数据类型

 这个模块实现了相应 CPython 模块的一个子集，如下所述。有关更多信息，请参阅原始CPython文档: struct 

## 格式化字符串 
 格式字符串是用于在打包和解包数据时指定预期布局的机制。它们是从格式字符构建的，它指定打包/解包的数据类型。此外，还有用于控制字节顺序，大小和对齐的特殊字符。 

### 字节顺序，大小和对齐 
 默认情况下，C类型以机器的本机格式和字节顺序表示，并在必要时通过跳过填充字节进行正确对齐（根据C编译器使用的规则）。 或者，根据下表，格式字符串的第一个字符可用于指示打包数据的字节顺序，大小和对齐方式： 
 字符 
 字节顺序 
 大小 
 对齐 
 
 @ 
 跟随本机 
 跟随本机 
 跟随本机 
 
 < 
 小端模式 
 标准 
 无 
 
 > 
 大端模式 
 标准 
 无 
 
 ! 
 网络字节顺序 (实际上是大端模式) 
 标准 
 无 

### 格式字符 
 格式字符具有以下含义; 根据类型，C和Python值之间的转换应该是显而易见的。“标准大小”列是指使用标准大小时打包值的大小（以字节为单位）; 也就是说，当格式字符串中的一个开始'<'，'>'或'!'。使用本机大小时，打包值的大小取决于平台。 
 格式字符 
 C类型 
 Python类型 
 标准大小 
 
 x 
 pad byte 
 no value 

 c 
 char 
 bytes of length 1 
 1 
 
 b 
 signed char 
 integer 
 1 
 
 B 
 unsigned char 
 integer 
 1 
 
 ? 
 _Bool 
 bool 
 1 
 
 h 
 short 
 integer 
 2 
 
 H 
 unsigned short 
 integer 
 2 
 
 i 
 int 
 integer 
 4 
 
 I 
 unsigned int 
 integer 
 4 
 
 l 
 long 
 integer 
 4 
 
 L 
 unsigned long 
 integer 
 4 
 
 q 
 long long 
 integer 
 8 
 
 Q 
 unsigned long long 
 integer 
 8 
 
 n 
 ssize_t 
 integer 

 N 
 size_t 
 integer 

 e 
 (7) 
 float 
 2 
 
 f 
 float 
 float 
 4 
 
 d 
 double 
 float 
 8 
 
 s 
 char[] 
 bytes 

 p 
 char[] 
 bytes 

 P 
 void * 
 integer 

 注意: 格式字符串中不支持空格。 

## API说明 

# 一、 数据打包 

### 函数原型 
 
 struct.pack(fmt, v1, v2, ...) 
 根据格式字符串fmt打包值v1，v2，...。 
 参数 
 fmt ：字符串， 表示如何解释打包的数据。格式字符串定义了每个参数的类型（如整数、浮点数等）以及它们在结果字节串中的布局。 
 v1, v2, ... ：要打包成字节串的值。这些值的数量和类型必须和格式字符串中指定的相匹配。 
 返回值 ：返回一个包含打包后的数据的字节串(bytes)对象。 
 
### 使用示例： 
 
 import struct

print(struct.pack('bb', 1, 2))
print(struct.pack('<HH', 1, 2))
print(struct.pack('>HH', 1, 2)) 
 终端打印信息如下： 

### 函数原型 
 
 struct.pack_into(fmt, buffer, offset, v1, v2, ...) 
 根据格式字符串fmt将值v1，v2，...打包到从偏移量开始的缓冲区中。 
 参数 
 fmt ：字符串， 表示如何解释打包的数据。格式字符串定义了每个参数的类型（如整数、浮点数等）以及它们在结果字节串中的布局。 
 buffer ：可变缓冲区对象，如 bytearray 或 memoryview ，它将接收打包后的数据。 
 offset ：整数，表示从缓冲区的哪个位置开始写入数据(以字节为单位)。可以是负值，从缓冲区的末尾开始计数。 
 v1, v2, ... ： 要打包成字节串的值。这些值的数量和类型必须与格式字符串中指定的相匹配。 
 返回值 ：无任何值返回。 
 使用示例： 
 
 import struct

my_byte_array = bytearray(12)
struct.pack_into('<HH', my_byte_array, 3, 1234, 5678)
print(my_byte_array) 
 终端打印信息如下： 
 
 可以看到，实际数据从字节数组的索引3开始存放。 

# 二、 数据解包 

### 函数原型 
 
 struct.unpack(fmt, buffer) 
 根据格式字符串fmt从数据中解包。 
 参数 
 fmt ：字符串，表示如何解释要解包的数据。 
 buffer ：字节串对象(bytes或bytearray)，包含要解包的数据。该缓冲区必须包含足够的数据来满足格式字符串的要求。 
 返回值 ：返回一个元组，包含根据格式字符串解包后的值。 
 使用示例： 
 
 import struct

buf = b'\x01\x02'
print(struct.unpack('bb', buf)) 
 终端打印信息如下： 

### 函数原型 
 
 struct.unpack_from(fmt, data, offset=0,/) 
 根据格式字符串fmt从偏移量offset开始的数据中解包。 
 参数 
 fmt ： 格式字符串，定义了如何解释缓冲区中的数据。 
 buffer ： 包含要解析的二进制数据的缓冲区，可以是任何支持缓冲协议的对象，如 bytes、bytearray 或 memoryview。 
 offset ： 可选参数，表示从缓冲区的哪个字节开始读取。 
 返回值 ： 返回一个元组，包含解包后的值。 
 使用示例： 
 
 import struct

buf = b'\x01\x02'
print(struct.unpack_from('b', buf, 1)) 
 终端打印信息如下： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 I2S - 音频总线 
 下一篇 socket – 套接字模块
