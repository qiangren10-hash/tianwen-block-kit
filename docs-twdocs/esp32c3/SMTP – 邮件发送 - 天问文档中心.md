# SMTP – 邮件发送 - 天问文档中心

> 来源：https://zs.haohaodada.com/twdocs/index.php?p=doc&path=esp32c3%2F02-%E5%A4%A9%E9%97%AEESP32C3-Pro%2F09-%E6%89%A9%E5%B1%95%E7%B1%BB%E5%BA%93%2F24-SMTP-%E2%80%93-%E9%82%AE%E4%BB%B6%E5%8F%91%E9%80%81

文档 

# SMTP – 邮件发送

 更新于 2024-12-25 · 文档路径 esp32c3/02-天问ESP32C3-Pro/09-扩展类库/24-SMTP-–-邮件发送

 SMTP （Simple Mail Transfer Protocol，简单邮件传输协议）是一种用于电子邮件传输的互联网标准。它定义了电子邮件客户端与服务器之间，以及不同电子邮件服务器之间的通信规则。 
 以下是一个SMTP发送邮件的示例： 
 
 import umail

smtp = umail.SMTP('smtp.qq.com',465,ssl_s=True,username='xxxxxxxxxx@qq.com',password='lobimhumbvjgjdge')

smtp.connect()smtp.to('xxxxxxxxxx@qq.com')
smtp.qq_email_send(Subject='Test Email from ESP32',content='This is an example')
smtp.quit() 

## 一、 SMTP初始化 
 
 # 类
class umail.SMTP(host, port, ssl_s=False, username=None, password=None) 
 参数 
 host ：SMTP服务器地址。 
 port ：SMTP端口(一般为465或587)。 
 ssl_s ：是否加密，True:加密；False:不加密。 
 username ：用户的账号。 
 password ：用户的授权码。 
 
## 二、 SMTP连接服务器 
 
 SMTP.connect() 
 连接SMTP服务器。 

## 三、 SMTP配置要发送的邮箱地址 
 
 SMTP.to(addrs, mail_from=None) 
 配置收件人地址以及发件人地址。 
 参数 
 addrs ：收件人地址。如果有多个收件人地址，则可以使用列表的方式传入，例如["xxxxxxx1@qq.com","xxxxxxx2@qq.com"]。 
 mail_from ：[可选]发件人地址。 
 
## 四、 SMTP给QQ邮箱发送邮件 
 
 SMTP.qq_email_send(content='',Subject="QQ Email Send from ESP32") 
 参数 
 content：邮件的标题。 
 Subject：邮件的内容。 
 
## 五、 SMTP发送原始数据 
 
 SMTP.send(content='') 

## 六、 SMTP关闭连接 
 
 SMTP.quit() 

 这篇文档对你有帮助吗？ 
 有用 
 没解决 
 去论坛提问 → 

 上一篇 LCD1602 - 液晶屏 
 下一篇 ESPNOW - 无线通信
