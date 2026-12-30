# bytes - 字节串 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F08-Python%E8%AF%AD%E6%B3%95%2F07-%E9%AB%98%E7%BA%A7%2F03-bytes---%E5%AD%97%E8%8A%82%E4%B8%B2

文档 

# bytes - 字节串

 更新于 2024-12-25 · 文档路径 esp32c3/02-天问ESP32C3-Pro/08-Python语法/07-高级/03-bytes---字节串

 bytes 是Python中的一种不可变的序列类型，它表示一个字节序列。每个元素是一个介于0到255之间的整数，代表一个字节的数据。 bytes 一旦创建后就不能修改其内容。 
 特性 
 不可变性： 一旦创建， bytes 对象的内容不能被改变。如果要修改，可以先转换为 bytearray 进行操作，然后再转回 bytes 。 
 字节序列表示 ：适用于处理二进制文件、网络协议等场景。 
 bytes 在处理二进制数据时非常有用，特别是在读取或写入二进制文件、网络通信以及其他需要精确控制字节级数据的场合。由于它的不可变特性，在你需要确保数据不会被意外修改的情况下， bytes 是一个很好的选择。 

## 一、 创建空字节串 
 
 my_bytes = bytes() 
 如果打印my_bytes输出如下： 

## 二、 创建特定长度的字节串 
 
 my_bytes = bytes(10) 
 如果打印my_bytes输出如下： 

## 三、 使用字符串创建字节串 
 
 bytes('Hello', 'utf-8') 

### 使用范例 
 
 my_bytes = bytes('Hello', 'utf-8')
print(my_bytes) 
 终端输出如下： 

## 四、 创建字节串字面量 
 
 b'\x01' 

### 使用示例 
 
 my_bytes = b'\x01\x02\x03abc'
print(my_bytes) 
 终端输出如下： 

## 五、 使用列表创建字节串 
 
 bytes([0, 0, 0]) 

### 使用范例 
 
 my_bytes = bytes([1, 2, 3])
print(my_bytes) 
 终端输出如下： 

## 六、 使用元组创建字节串 
 
 bytes((0, 0, 0)) 

### 使用示例 
 
 my_bytes = bytes((4, 5, 6))
print(my_bytes) 
 终端输出如下: 

## 七、 其它数据类型(元组、列表)编码为字节串 
 
 bytes() 

### 使用示例 
 
 # 将列表转为bytes
my_list = [1, 2, 3]
print(bytes(my_list))
# 将元组转为bytes
my_tuple = (4, 5, 6)
print(bytes(my_tuple)) 
 终端输出如下： 

## 八、 字符串编码为字节串 
 
 'Hello'.encode('utf-8', 'ignore') 

### 使用示例 
 
 my_str = 'hello'
my_bytes = my_str.encode('utf-8', 'ignore')
print(my_bytes) 
 终端输出如下: 

## 九、 将字节串解码为字符串 
 
 bytes([0, 0, 0]).decode('utf-8', 'ignore') 

### 使用范例 
 
 my_bytes = b'\x65\x66\x67'
my_str = my_bytes.decode('utf-8', 'ignore')
print(my_str) 
 终端输出如下： 

## 十、 获取字节串索引的值 
 
 my_bytes[0] 
 获取字符串索引的值，并返回为0-255整数。 

### 使用示例 
 
 my_bytes = b'\x65\x66\x67'
print(my_bytes[0])
print(my_bytes[1])
print(my_bytes[2]) 
 终端输出如下： 

## 十一、 从字节串获取切片，起始索引到末尾 
 
 my_bytes[0:] 
 索引可以为负值，例如-1代表倒数第一个，-2代表倒数第二个，依此类推... 

### 使用示例 
 
 my_bytes = b'efght'
print(my_bytes[1:])
print(my_bytes[(-2):]) 
 终端输出如下： 

## 十二、 从字节串获取切片，起始索引到结束索引 
 
 my_bytes[0:5] 
 获取到的切片包含起始索引的值，不包含结束索引的值。 
 起始索引如果不填，默认为0。结束索引如果不填，则默认结束索引是之间到末尾。 
 索引可以为负值，例如-1代表倒数第一个，-2代表倒数第二个，依此类推... 
 起始索引必须必须在字节串的前面，结束索引必须在字节串的后面，否则会返回空字节串(b'')。 

### 使用示例 
 
 my_bytes = b'efght'
# 返回索引1(包含)到索引3(不包含)的值
print(my_bytes[1:3])
# 返回索引2(包含)到末尾的值
print(my_bytes[2:])
# 返回索引-2(包含)到末尾的值
print(my_bytes[-2:])
# 如果起始索引在结束索引后面
print(my_bytes[3:2]) 
 终端输出如下： 

## 十三、 返回字节串的长度 
 
 len(my_bytes) 

### 使用示例 
 
 my_bytes = b'efght'
print(len(my_bytes))
my_bytes = b''
print(len(my_bytes)) 

## 十四、 字节串转为整数，设置字节顺序 
 
 int.from_bytes(my_bytes, 'big') 
 该函数能够将字节串按大端或者小端的格式转换为整数。在例如获取文件大小，二进制数据长度等的时候方便使用。在实际处理中我们更多会使用struct的函数来处理，struct能够提供更灵活的处理。 

### 使用示例 
 
 my_bytes = b'\x01\x02\x03\x04'
# 大端, 0x0203
print(int.from_bytes((my_bytes[1:3]), 'big'))
# 小端, 0x0302
print(int.from_bytes((my_bytes[1:3]), 'little')) 
 终端输出如下： 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 List - 列表 
 下一篇 bytearray - 字节数组
