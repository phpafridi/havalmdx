#=========================================================================#
# HestiaCP Nginx PROXY template — Next.js app on 127.0.0.1:3100 (HTTP)    #
# Copy to /usr/local/hestia/data/templates/web/nginx/                     #
#=========================================================================#

server {
	listen      %ip%:%proxy_port%;
	server_name %domain_idn% %alias_idn%;
	error_log   /var/log/%web_system%/domains/%domain%.error.log error;

	include %home%/%user%/conf/web/%domain%/nginx.forcessl.conf*;

	location ~ /\.(?!well-known\/|file) {
		deny all;
		return 404;
	}

	# Long-lived cache for Next.js build assets
	location /_next/static/ {
		proxy_pass http://127.0.0.1:3100;
		proxy_set_header Host $host;
		expires 365d;
		add_header Cache-Control "public, max-age=31536000, immutable";
	}

	location / {
		proxy_pass         http://127.0.0.1:3100;
		proxy_http_version 1.1;
		proxy_set_header   Host              $host;
		proxy_set_header   X-Real-IP         $remote_addr;
		proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
		proxy_set_header   X-Forwarded-Proto $scheme;
		proxy_set_header   Upgrade           $http_upgrade;
		proxy_set_header   Connection        "upgrade";
		proxy_read_timeout 60s;
	}

	location /error/ {
		alias %home%/%user%/web/%domain%/document_errors/;
	}

	include %home%/%user%/conf/web/%domain%/nginx.conf_*;
}
