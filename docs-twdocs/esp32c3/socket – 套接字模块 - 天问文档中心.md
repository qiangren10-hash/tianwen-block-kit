# socket – 套接字模块 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F30-socket-%E2%80%93-%E5%A5%97%E6%8E%A5%E5%AD%97%E6%A8%A1%E5%9D%97

文档 

# socket – 套接字模块

 更新于 2024-12-26 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/30-socket-–-套接字模块

# 一、 创建套接字 
 
 socket.socket(af, type, proto) 
 参数 
 af ：地址(协议)族 
 socket.AF_INET :=2 — TCP/IP – IPv4 
 socket.AF_INET6 :=10 — TCP/IP – IPv6 
 type ：socket类 
 socket.SOCK_STREAM :=1 — TCP流 
 socket.SOCK_DGRAM :=2 — UDP数据报 
 socket.SOCK_RAW :=3 — 原始套接字 
 socket.SO_REUSEADDR : =4 — socket可重用 
 proto ：协议号，在 MicroPython中一般不指定proto参数。 
 返回值 ：无 
 
# 二、 套接字绑定地址 
 
 socket.bind(address) 
 参数 
 address ：列表或元组，需要绑定的地址和端口号。套接字必须尚未绑定。 
 返回值 ：无 
 
# 三、 监听socket 
 
 socket.listen([backlog]) 
 监听socket，使服务器能够接收连接。如果指定了 backlog ，则必须至少为0（如果低，则将其设置为0）; 并指定在拒绝新连接之前系统将允许的未接受连接数。如果未指定，则选择默认的合理值。 
 参数 
 backlog ：接受套接字的最大个数，至少为0，如果没有指定，则默认一个合理值。 
 返回值 ：无 
 
# 四、 接受连接 
 
 socket.accept() 
 接收连接请求。socket需要指定地址并监听连接。 
 参数 
 无 
 返回值 
 元组(conn, address),其中conn是用来接收和发送数据的套接字，address是连接到服务器的客户端地址。 

# 五、 解析HOST 
 
 socket.getaddrinfo(host, port) 
 将主机域名（host）和端口（port）转换为用于创建套接字的5元组序列。在socket中不能将域名作为ipv4_address,域名需要先用该函数进行解析。 
 参数 
 host ：域名。 
 port ：端口号。 
 返回值 
 5元组序列，分别为(family, type, proto, canonname, sockaddr)。 
 family ：地址族，比如 AF_INET 或 AF_INET6 。 
 type ：套接字类型，比如SOCK_STREAM或SOCK_DGRAM。 
 proto ：协议，通常是0。 
 canonname ：连接名称，通常为空字符串， 但在某些情况下可能会提供规范化的主机名。 
 sockaddr ：一个元组， 对于 IPv4 来说它是一个形如 (address, port) 的二元组；对于 IPv6，则可能是四元组。 
 注意：在本图形块我们只返回了 sockaddr 。 

### 使用示例 
 
 import network
import socket

print((socket.getaddrinfo('www.baidu.com',80)[0][-1])) 

# 六、 连接到主机 
 
 socket.connect(address) 
 连接到指定地址的远端套接字。 
 参数 
 address ：地址和端口号的元组或列表 
 返回值 ：无 
 
### 使用示例 
 
 import network
import socket

host = "192.168.3.147"
port = 100
s.connect((host, port)) 

# 七、 套接字发送数据("short write") 
 
 socket.send(bytes) 
 将数据发送到套接字。套接字必须连接到远程套接字。因为网络状态等等原因，实际发送的数据可能小于需要发送的数据。 
 参数 
 bytes ：要发送的数据，可以是字符串(在文本模式下)或字节对象(在二进制模式下)。 
 返回值 
 返回发送的字节数，可能小于数据长度 (“short write”)。 

### 使用示例 
 
 import network
import socket

s=socket.socket(socket.AF_INET,socket.SOCK_STREAM)
s.connect(('192.168.2.136', 80))
data_sent = s.send('twen51')
print('Bytes sent: {}'.format(data_sent,))
s.close() 

# 八、 套接字发送数据到指定地址 
 
 socket.sendto(bytes, address) 
 将数据发送到套接字。套接字不应连接到远程套接字，因为目标套接字由地址指定。用于UDP通信。 
 参数 
 bytes ： 要发送的数据，可以是字符串(在文本模式下)或字节对象(在二进制模式下)。 
 address ：目标地址和端口号的元组。 
 返回值 
 发送的字节数。 图像块这里没有使用该返回值。 

### 使用示例 
 
 import network
import socket

s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)
s.sendto('twen51', ('192.168.2.136', 80))
s.close() 

# 九、 套接字发送数据(无 "short write" ) 
 
 socket.write(buf) 
 将字节缓冲区写入套接字。此函数将尝试将所有数据写入套接字（无“短写”）。 但是，对于非阻塞套接字，这可能是不可能的，并且返回值将小于buf的长度。如果写入失败(例如连接被对方关闭或网络中断)，会抛出异常。 
 参数 
 buf ： 要发送的数据，可以是字符串(在文本模式下)或字节对象(在二进制模式下)。 
 返回值： 写入的字节数。 图像块部分未使用返回值。 
 
# 十、 套接字接收数据 
 
 socket.recv(bufsize) 
 从套接字接收数据。接收到服务器发送的一帧数据时或达到1024字节即会返回。因此如果服务器发送的数据大于1024字节，则需要多次调用 recv 来累计足够的数据。 
 参数 
 bufsize ：指定一次接收的最大数据量。 
 返回值 
 接收数据的字节对象(bytes)。一次接收的最大数据量由 bufsize 指定。 

### 使用示例 
 
 import network
import socket

s=socket.socket(socket.AF_INET,socket.SOCK_STREAM)
s.connect(('192.168.2.136', 80))
data_recv = s.recv(1024)
print(data_recv.decode('UTF-8','ignore')) 
 
 终端信息： 

# 十一、 从套接字接收数据并返回地址 
 
 socket.recvfrom(bufsize) 
 从套接字接收数据。该函数会返回接收的数据以及发送数据的套接字的地址。用于UDP通讯。 
 参数 
 bufsize ：指定一次接收的最大数据量 
 返回值 
 元组(bytes, address)，其中 bytes是表示接收数据的字节对象，address是发送数据的套接字的地址。 

### 使用范例 
 
 import network
import socket
from board import *

s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)
s.bind((my_wifi.sta.ifconfig()[0], 80))
s.connect(('192.168.2.136', 80))
while True:
 data_tuple = s.recvfrom(1024)
 print(data_tuple[0])
 print(data_tuple[1]) 
 
 终端打印信息： 

# 十二、 套接字读取数据直到成功 
 
 socket.read([size]) 
 从套接字中读取数据，当满足size，或者网络断开才会返回。 
 参数 
 size ：[可选]读取的字节数。 若未给定 size ，则必须在网络断开才会返回（ 这部分图像块未支持 ） 。 
 返回值 
 读取并存入缓冲区的字节数量。 

# 十三、 套接字读取一行数据 
 
 socket.readline() 
 接收一行数据，遇换行符结束。 
 参数：无 
 返回值 
 读取到的一行数据。 

# 十四、 套接字设置超时时间 
 
 socket.settimeout(value) 
 参数 
 value：超时时间，单位：秒。可以是表示秒的非负浮点数，也可以是None。 如果给出非零值，则OSError如果在操作完成之前已超过超时时间段值，则后续套接字操作将引发异常。 如果给出零，则套接字处于非阻塞模式。如果给出 None ，则套接字处于阻塞模式。 
 返回值 ：无 
 
# 十五、 套接字设置模式(阻塞/非阻塞) 
 
 socket.setblocking(flag) 
 设置socket的阻塞或非阻塞模式。使用阻塞模式，会一直等到有数据接收到才会返回。使用非阻塞模式，如果当前没有数据接收到，则会报"OSError: [Errno 11] EAGAIN"错误，在实际使用一般会和try语句配合使用。 
 该方法为某些settimeout()调用的简写: 
 sock.setblocking(True) 相当于 sock.settimeout(None) 
 sock.setblocking(False) 相当于 sock.settimeout(0) 
 参数 
 flag ：True，阻塞模式; False，非阻塞模式。 
 返回值 ：无 
 
### 使用示例一 
 使用阻塞模式接收数据： 
 
 import network
import socket

s=socket.socket(socket.AF_INET,socket.SOCK_STREAM)
s.connect(('192.168.2.136', 80))
s.setblocking(True)
while True:
 data_recv = s.recv(1024)
 print(data_recv) 

 使用示例二 
 使用阻塞模式接收数据： 
 
 import network
import socket

s=socket.socket(socket.AF_INET,socket.SOCK_STREAM)
s.connect(('192.168.2.136', 80))
s.setblocking(False)
while True:
 try:
 data_recv = s.recv(1024)
 print(data_recv)
 except:
 pass 

# 十六、 套接字关闭 
 
 socket.close() 
 标记套接字已关闭并释放所有资源。一旦发生这种情况，套接字对象上的所有未来操作都将失败。如果协议支持，远程端将接收EOF指示。 
 内存碎片回收时socket会自动关闭，但还是推荐在必要时用 close() 去关闭。 

# 十七、 其它函数 

## 函数一 
 socket. setsockopt ( level , optname , value ) 
 设置给定套接字选项的值。所需的符号常量在套接字模块中定义（ SO_ * 等）。该值可以是整数或表示缓冲区的类字节对象。 
 level ：套接字选项级别 
 optname ：socket 选项 
 value ：可以是一个整数，也可以是一个表示缓冲区的bytes类对象。 
 示例: 
 s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1) 
 函数二 
 socket. makefile ( mode = 'rb' , buffering = 0 ) 
 返回一个与socket相关联的文件对象。具体的返回类型取决于给定makefile()的参数。该支持仅限于二进制模式（ ‘rb’ 和 ‘wb’ ）。 CPython的参数为：不支持 encoding 、 errors 、 newline 。 
 Socket须为阻塞模式；允许超时存在，但若出现超时，文件对象的内部缓冲区可能会以不一致状态结束。 

## 常数 
 usocket. AF_INET 
 usocket. AF_INET6 
 地址簇 
 usocket. SOCK_STREAM 
 usocket. SOCK_DGRAM 
 套接字类型 
 usocket. IPPROTO_UDP 
 usocket. IPPROTO_TCP 
 IP协议号 
 usocket. SOL_SOCKET 
 socket选项级别,默认=4095 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 struct – 打包和解包原始数据类型 
 下一篇 RTC – 实时时钟
