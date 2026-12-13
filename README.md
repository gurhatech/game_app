1. नया user create करें
```
sudo adduser deploy
```
2.User को sudo group में add करें
```
sudo usermod -aG sudo deploy
```
3.Sudo permission check करें
``` 
groups deploy
```
4.नए user से login करें
```
sudo - deploy
sudo whoami
``` 
## Reverb Configration VPS Server

```
server {
  listen 8081 ssl;
  listen [::]:8081 ssl;
  {{ssl_certificate_key}}
  {{ssl_certificate}}
  server_name hero51.tech www1.hero51.tech;
  location / {
        proxy_http_version 1.1;
        proxy_set_header Host $http_host;
        proxy_set_header Scheme $scheme;
        proxy_set_header SERVER_PORT $server_port;
        proxy_set_header REMOTE_ADDR $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
 
        proxy_pass http://0.0.0.0:8082;
        }
}
```
## Ubuntu VPS में port 8081 allow करने के लिए UFW command चलाएँ:
1.Port 8081 allow करें
```
sudo ufw allow 8081/tcp
```
2.Firewall reload करें
```
sudo ufw reload
```
3.Check करें
```
sudo ufw status numbered
```
4.Check करें कि port पर service चल रही है
```
sudo ss -tulpn | grep 8081
```
5.VPS में port 8081 को UFW firewall से delete करने के लिए:
```
sudo ufw delete 2
sudo ufw status
```

## Laravel Queue Configration using supervisor VPS Server.
First of all Install supervisor and Create file in conf.d folder
```
sudo apt-get update
sudo apt-get install supervisor
sudo vim /etc/supervisor/conf.d/laravel-worker.conf
```
supervisor configration
```
[program:laravel-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /home/forge/app.com/artisan queue:work --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=forge
numprocs=8
redirect_stderr=true
stdout_logfile=/home/forge/app.com/worker.log
stopwaitsecs=3600
```
start supervisor
```
sudo supervisorctl reread

sudo supervisorctl update

sudo supervisorctl start "laravel-worker:*"
```

