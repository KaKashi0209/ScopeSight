window.SCOPESIGHT_DATA = {
 "meta": {
  "org": "AU Small Finance Bank",
  "domains": [
   "au.bank.in",
   "aubank.in",
   "auuat.bank.in"
  ],
  "collected": "2026-12-15",
  "mode": "Passive (CT, RDAP, DoH, Wayback, InternetDB, RIPEstat)",
  "requests_to_bank_hosts": 0,
  "total_outbound_requests": 1238
 },
 "kpis": {
  "assets": 918,
  "live": 301,
  "findings": 12,
  "critical": 3,
  "high": 3,
  "vendors": 18,
  "ct_names": 902
 },
 "stats": {
  "by_domain": {
   "au.bank.in": 251,
   "aubank.in": 645,
   "auuat.bank.in": 22
  },
  "by_env": {
   "prod": 842,
   "cug": 20,
   "uat": 30,
   "dr": 10,
   "beta": 3,
   "sandbox": 10,
   "dev": 3
  },
  "by_exposure": {
   "live": 301,
   "no-A": 100,
   "cname-only": 28,
   "nxdomain": 489
  },
  "by_hosting": {
   "Cloudflare": 232,
   "AWS": 26,
   "-": 14,
   "NTT (DC/DR)": 12,
   "F5 Distributed Cloud": 5,
   "Tata": 2,
   "GCP": 2,
   "CtrlS": 2
  }
 },
 "assets": [
  {
   "host": "0101admin.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "admin"
   ],
   "exposure": "live",
   "ips": [
    "104.18.18.242",
    "104.18.19.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "0101admin2.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "admin"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "0101mobile.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "0101mobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "0101mobile.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "0101mobile.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.18.242",
    "104.18.19.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "0101mobile2.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "a.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "115.114.132.75"
   ],
   "hosting": "Tata",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443
   ],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aa.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "35.244.31.59"
   ],
   "hosting": "GCP",
   "vendor": "",
   "cname": "",
   "ports": [
    443
   ],
   "cpes": [
    "cpe:/a:angularjs:angular.js",
    "cpe:/a:getbootstrap:bootstrap:2.4.0",
    "cpe:/a:jquery:jquery:3.7.1",
    "cpe:/a:jqueryui:jquery_ui:1.14.1"
   ],
   "behind_cdn": false
  },
  {
   "host": "aa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aa.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "adselfsupport.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "adselfsupport.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "adselfsupport.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aemassets.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "agri-smf-admin.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "agri-smf-admin.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "agri-smf-los.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "agri-smf-reports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "agri-smf-reports.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "agri-smf-vendor-portal.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "agri-smf.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "ai.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "59.144.138.162"
   ],
   "hosting": "BBIL-AP - BHARTI Airtel ",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:apache:http_server",
    "cpe:/a:konghq:kong:2.7.1"
   ],
   "behind_cdn": false
  },
  {
   "host": "api-cf-credit-card.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "card"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "api-cf-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "card"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "api-cf-credit-card.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "api.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "159.60.134.138"
   ],
   "hosting": "F5 Distributed Cloud",
   "vendor": "F5 Distributed Cloud",
   "cname": "ves-io-a58be3b5-c707-4ed7-bef4-b729d8c080b4.ac.vh.ves.io",
   "ports": [
    80,
    443,
    7001,
    8443
   ],
   "cpes": [
    "cpe:/a:envoyproxy:envoy",
    "cpe:/a:f5:big-ip_application_security_manager"
   ],
   "behind_cdn": true
  },
  {
   "host": "api.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "159.60.134.138"
   ],
   "hosting": "F5 Distributed Cloud",
   "vendor": "F5 Distributed Cloud",
   "cname": "ves-io-a58be3b5-c707-4ed7-bef4-b729d8c080b4.ac.vh.ves.io",
   "ports": [
    80,
    443,
    7001,
    8443
   ],
   "cpes": [
    "cpe:/a:envoyproxy:envoy",
    "cpe:/a:f5:big-ip_application_security_manager"
   ],
   "behind_cdn": true
  },
  {
   "host": "apibanking.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "apic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "159.60.134.138"
   ],
   "hosting": "F5 Distributed Cloud",
   "vendor": "F5 Distributed Cloud",
   "cname": "ves-io-c1e78053-d02c-4a41-94fd-d80b1ac21954.ac.vh.ves.io",
   "ports": [
    80,
    443,
    7001,
    8443
   ],
   "cpes": [
    "cpe:/a:envoyproxy:envoy",
    "cpe:/a:f5:big-ip_application_security_manager"
   ],
   "behind_cdn": true
  },
  {
   "host": "app.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "162.159.140.159",
    "172.66.0.157"
   ],
   "hosting": "Cloudflare",
   "vendor": "AppsFlyer",
   "cname": "onelinkalbnew.customlinks.appsflyer.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "app.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "162.159.140.159",
    "172.66.0.157"
   ],
   "hosting": "Cloudflare",
   "vendor": "AppsFlyer",
   "cname": "onelinkalbnew.customlinks.appsflyer.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "app.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "162.159.140.159",
    "172.66.0.157"
   ],
   "hosting": "Cloudflare",
   "vendor": "AppsFlyer",
   "cname": "onelinkalbnew.customlinks.appsflyer.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "approverapicredpro.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "apps02.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "apps03.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "apps03.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.20.112",
    "104.18.21.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "archiver.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "202.162.231.250"
   ],
   "hosting": "Web Werks",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "assets.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "atithi.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "203.112.147.186"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "au-ace.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "auapps.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aubank-cug-ibmb-static.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "ib",
    "mb"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "aubank-prod-cb-static.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aubank-prod-cb-static.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aubank-prod-ibmb-static.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib",
    "mb"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aubank-prod-ibmb-static.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib",
    "mb"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aubank-prod-ibmb-static.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aubank-prod-merchant-static.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aubank-prod-merchant-static.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aubank-prod-pms-static.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aubank-prod-pms-static.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.195.66",
    "104.18.194.66"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucadiy.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucadiy.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aucadiy.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucc-cdcbcc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucc-cdcbcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aucc-cdcbcc.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucc-synccbcc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucc-synccbcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aucc-synccbcc.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "auccpayments.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "pay"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "auccpayments.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "pay"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "auccpayments.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-branch.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-calling.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-client.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-dashboard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-gateway.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "gateway"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-payment.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "pay"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-service.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect-sso.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "sso"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aucollect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aufastag.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aufastag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aufastag.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aufilecompressor.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "sso"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "auinternal.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "15.207.163.246",
    "15.206.30.203",
    "13.203.34.198"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "au-internal-alb-1669433946.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:f5:nginx"
   ],
   "behind_cdn": false
  },
  {
   "host": "auinternal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.203.34.198",
    "15.206.30.203",
    "15.207.163.246"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "au-internal-alb-1669433946.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:f5:nginx"
   ],
   "behind_cdn": false
  },
  {
   "host": "aulos.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aulos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aulos.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "aumf.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "aumf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "aumf.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "auonboarding.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "auonboarding.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "auonboarding.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "auremit.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "auremit.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "auremit.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "avatar.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "axdel.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "203.112.147.101"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "axdel.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "180.179.240.31"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "axemaildel.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "mail"
   ],
   "exposure": "live",
   "ips": [
    "180.179.240.231"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "axemaildel.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "mail"
   ],
   "exposure": "live",
   "ips": [
    "180.179.240.231"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "bbps.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "bbps"
   ],
   "exposure": "live",
   "ips": [
    "45.249.110.209"
   ],
   "hosting": "CtrlS",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "bbps.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "bbps"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "bbps.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "bbpsuat.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "45.114.78.157"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "beta-preview.au.bank.in",
   "domain": "au.bank.in",
   "env": "beta",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "billpayuat.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "3.7.44.203",
    "13.235.146.73",
    "13.126.139.0"
   ],
   "hosting": "-",
   "vendor": "Setu",
   "cname": "setu-gateway-prod-kong-1972711944.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "bimastudio.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "boardpac.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "159.60.134.138"
   ],
   "hosting": "F5 Distributed Cloud",
   "vendor": "F5 Distributed Cloud",
   "cname": "ves-io-cec188d2-1b31-43ef-981a-09b6163fd18c.ac.vh.ves.io",
   "ports": [
    80,
    443,
    7001,
    8443
   ],
   "cpes": [
    "cpe:/a:envoyproxy:envoy",
    "cpe:/a:f5:big-ip_application_security_manager"
   ],
   "behind_cdn": true
  },
  {
   "host": "boardpac.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "boardpac.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "broccoli-gw.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "buie.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "buie.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "buie.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "cb.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cbapis.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cbdt.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cbdt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "cbdt.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "cc-managecard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card",
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cc-managecard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card",
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "cc-managecard.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccapply-nri.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.21.17.157",
    "172.67.177.18"
   ],
   "hosting": "Cloudflare",
   "vendor": "Salesforce",
   "cname": "ccapply-nri.au.bank.in.00dnt000001gbrl2ag.live.siteforce.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccapply-nri.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.21.86.24",
    "172.67.214.57"
   ],
   "hosting": "-",
   "vendor": "Salesforce",
   "cname": "ccapply-nri.auuat.bank.in.00dnt000001gbrl2ag.live.siteforce.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccapply.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "172.67.153.194",
    "104.21.88.220"
   ],
   "hosting": "Cloudflare",
   "vendor": "Salesforce",
   "cname": "ccapply.au.bank.in.00dnt000001gbrl2ag.live.siteforce.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccapply.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.21.74.248",
    "172.67.208.232"
   ],
   "hosting": "-",
   "vendor": "Salesforce",
   "cname": "ccapply.auuat.bank.in.00dnt000001gbrl2ag.live.siteforce.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccblitestatic.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccblitestatic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "ccblitestatic.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccm-backend.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccm-dashboard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccm-images.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccm-tools.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccm-tools.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "ccm-tools.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ccm.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cconboarding-dc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cconboarding-nri.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cconboarding.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cconboarding.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "cconboarding.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "cconboardingurva.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cconboardingurva.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "cconboardingurva.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "cib.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "clos.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "cloudvpn.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "vpn"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "192.243.228.1"
   ],
   "hosting": "AWS",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "corpcc-exp.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "corpcc-exp.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "corpcc-exp.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "corpcc-msg.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "corpcc-msg.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "corpcc-msg.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "corpcc-payout.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "cc-",
    "pay"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "corpcc-payout.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-",
    "pay"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "corpcc-payout.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "corpcc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "creditcard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "live",
   "ips": [
    "16.4.174.235",
    "13.206.137.234"
   ],
   "hosting": "AWS",
   "vendor": "UltraCash",
   "cname": "ultracash-com-alb-191375313.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "creditcard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "creditcard.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "ctsice.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "ctsice.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "ctsice.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "dashboard-ccm.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "dbox.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "dcvpn.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "vpn"
   ],
   "exposure": "live",
   "ips": [
    "203.112.147.237"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "delivery.milestonebenefit.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "107.178.250.77"
   ],
   "hosting": "GCP",
   "vendor": "Netcore",
   "cname": "eapi.sslworld.netcorecloud.net",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:google:cloud_platform"
   ],
   "behind_cdn": false
  },
  {
   "host": "digibot-livechat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "15.206.50.195"
   ],
   "hosting": "AWS",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "digibot.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "35.154.16.98",
    "13.202.54.77"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "digibot-aubank-loadbalancer-1889797695.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:microsoft:asp.net"
   ],
   "behind_cdn": false
  },
  {
   "host": "digibot.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "digibot.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "digiex-gitlab.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "digiex-gitlab.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "digitrade.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "digitrade.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "digitrade.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "discover.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "discover.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "discover.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "drvpn.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "vpn"
   ],
   "exposure": "live",
   "ips": [
    "180.179.240.97"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "eba.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "eba.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "eba.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "email1.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "mail"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "eman.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "emandate.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "emandate.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.20.112",
    "104.18.21.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "emandateupg.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.20.112",
    "104.18.21.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "emudhra.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "encollect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "encollect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "encollect.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "erp.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "erp.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "eservices.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "eservices.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "159.60.134.138"
   ],
   "hosting": "F5 Distributed Cloud",
   "vendor": "F5 Distributed Cloud",
   "cname": "ves-io-76ad52a2-ad95-4542-bae9-9059fd06f68f.ac.vh.ves.io",
   "ports": [
    80,
    443,
    7001,
    8443
   ],
   "cpes": [
    "cpe:/a:envoyproxy:envoy",
    "cpe:/a:f5:big-ip_application_security_manager"
   ],
   "behind_cdn": true
  },
  {
   "host": "esign.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "esign.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "esign.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "f.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "fapps.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "fastag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "fastag.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "fastaguat.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.20.112",
    "104.18.21.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "feedback.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "feedback.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "feedback.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "fig.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "fig.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "fig.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "fincareapis.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "fixed-deposit.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "forexcard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "live",
   "ips": [
    "45.60.67.75"
   ],
   "hosting": "Imperva",
   "vendor": "Imperva",
   "cname": "newnjkj.ng.impervadns.net",
   "ports": [
    11,
    21,
    25,
    43,
    53,
    80,
    81,
    82,
    83,
    84,
    88,
    93
   ],
   "cpes": [
    "cpe:/a:imperva:incapsula"
   ],
   "behind_cdn": true
  },
  {
   "host": "forexcard.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.20.112",
    "104.18.21.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "forexcards.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "fycb.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "fymedia.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "fymedia1.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "g.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "202.65.151.202"
   ],
   "hosting": "CtrlS",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2323
   ],
   "cpes": [
    "cpe:/a:jquery:jquery:3.6.0",
    "cpe:/a:microsoft:asp.net",
    "cpe:/o:microsoft:windows"
   ],
   "behind_cdn": false
  },
  {
   "host": "gamft.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "180.179.240.79"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "git-dev.au.bank.in",
   "domain": "au.bank.in",
   "env": "dev",
   "sensitive": [
    "git"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "gitlab-ce.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "gitlab.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "gitlab.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "gitlab.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "grafana.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.20.112",
    "104.18.21.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "grafanaagri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "grafana"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "grafanaagri.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "hybrid.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "203.112.147.53"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "imageprod.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "images.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "innait.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "insurance.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "insurance.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "insurance.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "iposmart.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "iposmart.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "iposmart.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "itamagent.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "itamagent.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "itamagent.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "jansuraksha.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "jansuraksha.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "jansuraksha.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "jupisdk.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "jupisdklogs.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "leads.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "202.162.232.240"
   ],
   "hosting": "Tata",
   "vendor": "",
   "cname": "",
   "ports": [
    443
   ],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "locate.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.207.174.131",
    "13.234.184.82"
   ],
   "hosting": "AWS",
   "vendor": "SingleInterface",
   "cname": "si-locations-lb-a-1.singleinterface.com",
   "ports": [
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "locate.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.234.184.82",
    "13.207.174.131"
   ],
   "hosting": "AWS",
   "vendor": "SingleInterface",
   "cname": "si-locations-lb-a-1.singleinterface.com",
   "ports": [
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "m3.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.206.36.9",
    "56.244.0.72"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mkt-prod5-alb-139817117.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:envoyproxy:envoy"
   ],
   "behind_cdn": false
  },
  {
   "host": "m6.connect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "65.1.57.236",
    "13.205.127.122"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mid-prod6-alb-51141133.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "m6.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.205.127.122",
    "65.1.57.236"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mid-prod6-alb-51141133.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "mail.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "mail"
   ],
   "exposure": "live",
   "ips": [
    "103.103.196.76"
   ],
   "hosting": "Zoho",
   "vendor": "Zoho",
   "cname": "zs-in1-lczhost.zohohost.in",
   "ports": [
    80,
    443
   ],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mcare.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mconnect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-admin-merchant.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "admin",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.18.242",
    "104.18.19.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-admin.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "admin",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-admin.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "mib-admin.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-api-merchant.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-api.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-keycloak-merchant.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-keycloak.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-keycloak.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "mib-keycloak.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-logs-merchant.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.18.242",
    "104.18.19.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-merchant.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-so-merchant.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-so.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-so.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "mib-so.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-strapi-merchant.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-strapi.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib-strapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "mib-strapi.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "mib.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "mib.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "motoreportal.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "motorinsurance.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "msahay.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "myvideobanking.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "myvideobanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "myvideobanking.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "nach.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "203.112.147.159"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nach.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "nach.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "netbanking.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "netbanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "netbanking.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "netbanking.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "live",
   "ips": [
    "104.18.18.242",
    "104.18.19.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "netbanking2.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "nimbus-cdcbcc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "mb"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "nimbus-credit-card.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card",
    "mb"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "nps.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "nps.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "nps.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "odr.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "offers.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "offers.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "offers.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "oil-ext.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "oil.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "oil.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.19.242",
    "104.18.18.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "one.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "onedeskiq.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "pivc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "pl.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.21.93.40",
    "172.67.204.101"
   ],
   "hosting": "Cloudflare",
   "vendor": "Salesforce",
   "cname": "pl.au.bank.in.00ddn0000068synua2.live.siteforce.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:hostinger:hostinger",
    "cpe:/a:litespeedtech:litespeed_web_server"
   ],
   "behind_cdn": true
  },
  {
   "host": "pl.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "pl.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "pluat.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.21.81.20",
    "172.67.137.128"
   ],
   "hosting": "-",
   "vendor": "Salesforce",
   "cname": "pluat.auuat.bank.in.00ddn0000068synua2.live.siteforce.com.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "prod-sarevamp.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "prod-sarevamp.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "pwa-cf-credit-card.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "pwa-cf-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "pwa-cf-credit-card.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "refer-a-friend.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.235.140.56",
    "3.6.95.13"
   ],
   "hosting": "AWS",
   "vendor": "ref-r",
   "cname": "aubank.ref-r.com",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "rekyc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ekyc"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "res3.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "18.66.63.58",
    "18.66.63.115",
    "18.66.63.61"
   ],
   "hosting": "AWS",
   "vendor": "AWS CloudFront",
   "cname": "dxs9ch40k64hq.cloudfront.net",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:amazon_cloudfront"
   ],
   "behind_cdn": false
  },
  {
   "host": "res6.connect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "99.86.30.68",
    "99.86.30.39",
    "99.86.30.24"
   ],
   "hosting": "AWS",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:amazon_cloudfront"
   ],
   "behind_cdn": false
  },
  {
   "host": "res6.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "99.86.30.68",
    "99.86.30.39",
    "99.86.30.24"
   ],
   "hosting": "AWS",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:amazon_cloudfront"
   ],
   "behind_cdn": false
  },
  {
   "host": "rewardz.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "65.2.208.37",
    "3.109.37.189"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "prod-banks-alb-1083100023.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:apache:tomcat",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": false
  },
  {
   "host": "rewardz.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "router-ess.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "router-ess.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "s.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "salary-account.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "salary-account.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "salary-account.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "savingsaccount.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "savingsaccount.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "savingsaccount.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "scf.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "scf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "scf.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "servicesfdc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "203.112.147.211"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sfccapi.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "live",
   "ips": [
    "203.112.147.158"
   ],
   "hosting": "NTT (DC/DR)",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sr.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "static-content.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "strapi-netbanking.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "netbanking"
   ],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "strapi-netbanking.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [
    "api",
    "netbanking"
   ],
   "exposure": "live",
   "ips": [
    "104.18.18.242",
    "104.18.19.242"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:oracle:jre"
   ],
   "behind_cdn": true
  },
  {
   "host": "t3.connect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.206.36.9",
    "56.244.0.72"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mkt-prod5-alb-139817117.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:envoyproxy:envoy"
   ],
   "behind_cdn": false
  },
  {
   "host": "t3.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "56.244.0.72",
    "13.206.36.9"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mkt-prod5-alb-139817117.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:envoyproxy:envoy"
   ],
   "behind_cdn": false
  },
  {
   "host": "t6.connect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "65.1.57.236",
    "13.205.127.122"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mid-prod6-alb-51141133.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "t6.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "65.1.57.236",
    "13.205.127.122"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mid-prod6-alb-51141133.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "test1.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.20.112",
    "104.18.21.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "testcms.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.21.112",
    "104.18.20.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "tools-ccm.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "transitncmc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "15.252.94.214",
    "13.202.109.108"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "au-prod-alb-web-01-1026962925.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:expressjs:express",
    "cpe:/a:nodejs:node.js"
   ],
   "behind_cdn": false
  },
  {
   "host": "transitncmc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "transitncmc.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "turn-videobanking.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.234.214.70",
    "15.206.86.60"
   ],
   "hosting": "AWS",
   "vendor": "",
   "cname": "vkyc-prod-turn-nlb-new-f242ab48b617463b.elb.ap-south-1.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "udir.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.21.112",
    "104.18.20.112"
   ],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": false
  },
  {
   "host": "upload2.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "v.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "203.212.70.103"
   ],
   "hosting": "VALUEFIRST-AS-AP - VALUE",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:f5:nginx:1.30.4",
    "cpe:/a:f5:nginx:1.31.9"
   ],
   "behind_cdn": false
  },
  {
   "host": "vbsr.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "vbsr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "vbsr.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "video-bank.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.6.127",
    "104.18.7.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "video-bank.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "video-bank.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "videobanking.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "videobanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "videobanking.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "wa.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "3.7.107.27"
   ],
   "hosting": "AWS",
   "vendor": "",
   "cname": "",
   "ports": [
    443
   ],
   "cpes": [
    "cpe:/a:f5:nginx"
   ],
   "behind_cdn": false
  },
  {
   "host": "web.connect.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "13.206.36.9",
    "56.244.0.72"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mkt-prod5-alb-139817117.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:envoyproxy:envoy"
   ],
   "behind_cdn": false
  },
  {
   "host": "web.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "56.244.0.72",
    "13.206.36.9"
   ],
   "hosting": "AWS",
   "vendor": "AWS ELB",
   "cname": "aubank-mkt-prod5-alb-139817117.ap-south-1.elb.amazonaws.com",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing",
    "cpe:/a:envoyproxy:envoy"
   ],
   "behind_cdn": false
  },
  {
   "host": "weblogic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.236.20",
    "104.19.237.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "weblogic.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "webmail.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "mail"
   ],
   "exposure": "live",
   "ips": [
    "3.33.251.168",
    "15.197.225.128"
   ],
   "hosting": "AWS",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:amazon:elastic_load_balancing"
   ],
   "behind_cdn": false
  },
  {
   "host": "welcomeonboard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "wv.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "203.212.70.103"
   ],
   "hosting": "VALUEFIRST-AS-AP - VALUE",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443
   ],
   "cpes": [
    "cpe:/a:f5:nginx:1.30.4",
    "cpe:/a:f5:nginx:1.31.9"
   ],
   "behind_cdn": false
  },
  {
   "host": "www.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.18.7.127",
    "104.18.6.127"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare",
    "cpe:/a:jquery:jquery",
    "cpe:/a:n8n:n8n",
    "cpe:/a:nodejs:node.js",
    "cpe:/a:nodejs:nodejs"
   ],
   "behind_cdn": true
  },
  {
   "host": "www.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "live",
   "ips": [
    "104.19.237.20",
    "104.19.236.20"
   ],
   "hosting": "Cloudflare",
   "vendor": "",
   "cname": "www.aubank.in.cdn.cloudflare.net",
   "ports": [
    80,
    443,
    2052,
    2053,
    2082,
    2083,
    2086,
    2087,
    2095,
    2096,
    8080,
    8443
   ],
   "cpes": [
    "cpe:/a:cloudflare:cloudflare"
   ],
   "behind_cdn": true
  },
  {
   "host": "0101admin.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "0101admin.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "0101admin.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "0101admincug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "0101admincug2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "0101mobilecug.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "0101mobilecug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "0101mobilecug2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "abhi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "abhiccavenue.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "accops.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "adfs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aeps.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "aeps"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "agri-smf-admin.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "agri-smf-los.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "agri-smf-los.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "agri-smf-reports.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "agri-smf-vendor-portal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "agri-smf-vendor-portal.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "agri-smf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "agri-smf.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "api-aucc-cdcbcc.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "cc-"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "api-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "api-ob-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "api-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "apic.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "apipcsmgmt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "apiservice.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "apm.elastic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "elastic"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "elastic.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "apply.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "assets.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "assetsckyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "kyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "assetsckycuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "kyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "atm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "attendanceapp.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "au-uno.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "au-uno.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "aubank-cug-merchant-static.aubank.in",
   "domain": "aubank.in",
   "env": "cug",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aubusiness-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aubusiness.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aucc-cdcbcc-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aucc-synccbcc-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aucibil.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aucibil.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "audashboards.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "audevportal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "auekyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ekyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aufamily.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aufilecompressor.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "sso"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "auhfstatic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "auinternal-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "auissfastag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aumf1.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aumfops.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aunpsops.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "auremit-inward.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "aurewardz.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ausewadwaar.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ausewadwaar.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "auupi.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "badlaav.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "badlaavhumsehai.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "bbpsbou.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "bbps"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "beta.au.bank.in",
   "domain": "au.bank.in",
   "env": "beta",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "beta.cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "beta",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "billpay.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "pay"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "bimobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "broccoli-backend.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "broccoli-gw.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "broccoli-langgraph.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "broccoli-rag-backend.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "broccoli-studio.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "businesspartners.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "carloan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "carloanuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "cb.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "cbapis.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "cbapis.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "cbs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cbs"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cbsbc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cbs"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cbsreports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cbs"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cc-myearnings.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ccblite-metabase.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ccblite-metabase.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ccm-backend.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "ccm-backend.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "ccm-dashboard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "ccm-dashboard.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "ccm-images.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cconboarding-dc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cconboarding-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cconboarduat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "chatsupport.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cib.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "cib.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "ckyc.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "clbnpci.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "clientengine.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "clientengine.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "clos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "closreg.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "closreports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cloudcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cobrowse-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cobrowse.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "collection.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "corpcc-sandbox-exp-exp.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "corpcc-sandbox-exp.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "corpcc-sandbox-msg.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "corpcc-sandbox-payout.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-",
    "pay"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "corpcc-sandbox.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "corpcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "corpcc.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "corporate.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "creatldaspt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "crm.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "crm"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "crm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "crm"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "crmmobileuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "crm"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "crmpreprod.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "crm"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ctsiceuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cug.au.bank.in",
   "domain": "au.bank.in",
   "env": "cug",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cugcommon.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cugmobilebanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cugnetbanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cugpartners.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "cugsourcing.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "d.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "dashboard-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "dcvpn.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "vpn"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "developer.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue1.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue18.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue28.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue29.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue30.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue33.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue4.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "discontinue43.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "dlms.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "drmobilebanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "drnetbanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "drvpn.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "vpn"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "dsv.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "dtgst.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "dvfsfb.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "e-account.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ebs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "elastic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "elastic"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "elastic.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "eman.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "eman.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "emandate.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "emandate.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "emi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "emiqa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "emudhra.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "emudhra.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "esbdmz.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "esbnpci.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "esbnpci.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "event.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "external-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "fastagau.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "fastagau.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "firewall.elastic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "elastic"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "elastic.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "fisesb.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "fleet.elastic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "elastic"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "elastic.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "gamft.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "gbb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "gitech.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "goldloan-backend.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "goldloan-bank-ui.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "grafanaagri.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "grafana"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "hcm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ib.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "iccw.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "image.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "imageprod.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "images.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "imps.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "imps"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "imt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "innait.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "innait.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "insights-agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "insuranceapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "internal-lb.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "internal-lb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ipm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "itam.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "itammobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "j.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jenkinagri.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jenkinagri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jocata.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jocatacdluat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jocatauat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jsapi.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jupigrafana.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "grafana",
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jupikibana.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "kibana",
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jupilogviewer.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jupimetabase.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "jupiurcs.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "legal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "link.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "lms.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "m3.info.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "manipalapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "maximus.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mb.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "mb"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mcard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "meet-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "meet.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "metaintegration.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mfiapi.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mfreports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mfuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-admincug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-api.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-apicug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-keycloakcug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-logs.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-logs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "mib-logs.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "mib-logscug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-socug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mib-strapicug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mibcug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mlos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mobilebanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "motoreportal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "motoreportal.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "mupi.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "mupiadmin.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "admin",
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "my.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nbblpg-signcert.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nbblpg.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "netbankingcug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "netbankingcug2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nexusagri.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "nexus"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nexusagri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "nexus"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nimbus-cdcbcc-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "cc-",
    "mb"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nimbus-cdcbcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "mb"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "nimbus-cdcbcc.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "nimbus-credit-card-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "card",
    "mb"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "nimbus-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card",
    "mb"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "obpmuatimpspub.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "imps"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "odr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "oil-cug.aubank.in",
   "domain": "aubank.in",
   "env": "cug",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "oil-dev.aubank.in",
   "domain": "aubank.in",
   "env": "dev",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "oil.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "oil.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "onboarding.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "origin.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "osbhcm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "osbuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "partner-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "partners.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "partners.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "partners.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "pivc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ppd0101mobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ppd0101web.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ppdweb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "pulse.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "pwa-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "quickloanpay.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan",
    "pay"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "rdservice.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "rekyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ekyc"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "rekyc.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "res3.info.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "retailwebuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "retailwebuat2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "rlos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "rlosservices.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "rms.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "savingsplus.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sbl-los-agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sbltopup.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sdk.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "search.elastic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "elastic"
   ],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "elastic.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "secondf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "secure.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "securefile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "secureuag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "service.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "servicesfdc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sfdcapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sfdcbridgeapp.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sfdcbridgeapp.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "shakti.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "shaktibc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sihub.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "smtprelay.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "smtp"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "smtprelay.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "smtp"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sourcing.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "sourcing.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "sourcing.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "sso.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "sso"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "static-content.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "survey.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "swift.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "swiftdr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "swiftstby.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "t3.info.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "turn-videobanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "turn-videobankinguat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "twl.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ubl.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "udanbio.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "udir.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "upiac.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "upidashboard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "upiqr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "upiqrintent.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "urva.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "v.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "var.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "vdo.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "vender-portal-agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "videobankinguat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "videokyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "kyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "visualization.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "viya.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "wa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "we-api.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "web-api.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "webcast.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "website-logs.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "welcomeletter.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "welcomeonboard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "cname-only",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "welcomeonboard.aubank.in.cdn.cloudflare.net",
   "ports": [],
   "cpes": [],
   "behind_cdn": true
  },
  {
   "host": "wheels.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "wso2esb.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ww1.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "ww2.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.0101admin.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.0101admincug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.0101admincug2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.0101mobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.0101mobilecug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.0101mobilecug2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.abhi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.abhiccavenue.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.accops.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.adfs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.adselfsupport.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.agri-smf-admin.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.agri-smf-los.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.agri-smf-reports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.agri-smf-vendor-portal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.agri-smf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.api-cf-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.api-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.api-ob-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.api-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.api.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.apic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.apipcsmgmt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.apiservice.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.apply.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.assetsckyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "kyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.assetsckycuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "kyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.atm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.attendanceapp.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.au-uno.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aubank-prod-merchant-static.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aubusiness-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aubusiness.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aucadiy.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aucc-cdcbcc-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aucc-cdcbcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aucc-synccbcc-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aucc-synccbcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.auccpayments.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "pay"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.audashboards.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.audevportal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.auekyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ekyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aufastag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aufilecompressor.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "sso"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.auinternal-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.auinternal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.auissfastag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aulos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aumf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aumfops.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.aunpsops.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.auonboarding.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.auremit.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ausewadwaar.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.axdel.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.axemaildel.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "mail"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.badlaav.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.badlaavhumsehai.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.bbps.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "bbps"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.bimobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.boardpac.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.buie.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.businesspartners.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.carloan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.carloanuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cbapis.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cbdt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cbs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cbs"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cbsbc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cbs"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cbsreports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cbs"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cc-managecard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card",
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ccblite-metabase.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ccm-backend.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ccm-dashboard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ccm-tools.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cconboarding-dc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cconboarding-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cconboarding.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cconboardingurva.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.chatsupport.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cib.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.clientengine.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.clos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.closreg.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.closreports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cloudcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cobrowse-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cobrowse.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.collection.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-exp.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-msg.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-payout.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "cc-",
    "pay"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-sandbox-exp-exp.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-sandbox-exp.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-sandbox-msg.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-sandbox-payout.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-",
    "pay"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc-sandbox.aubank.in",
   "domain": "aubank.in",
   "env": "sandbox",
   "sensitive": [
    "cc-"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.corpcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.creatldaspt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.creditcard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.crm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "crm"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.crmmobileuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "crm"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.crmpreprod.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "crm"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ctsice.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ctsiceuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cugcommon.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cugnetbanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cugpartners.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.cugsourcing.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.dashboard-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.dcvpn.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "vpn"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.digibot-livechat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.digibot.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.digiex-gitlab.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.digitrade.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue1.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue18.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue28.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue29.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue30.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue33.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue4.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discontinue43.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.discover.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.dlms.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.drmobilebanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.drnetbanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.drvpn.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "vpn"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.dsv.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.dtgst.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.e-account.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.eba.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ebs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.elastic.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "elastic"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.eman.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.emandate.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.emi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.emiqa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.emudhra.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.encollect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.esbdmz.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.esbnpci.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.eservices.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.esign.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.event.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.external-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.fastag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.fastagau.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.feedback.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.fig.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.forexcard.au.bank.in",
   "domain": "au.bank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.forexcard.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.gamft.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.gbb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.gitech.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.gitlab.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "git"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.grafanaagri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "grafana"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.hybrid.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.iccw.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.imps.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "imps"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.imt.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.innait.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.insights-agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.insurance.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.insuranceapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.internal-lb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ipm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.iposmart.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.itam.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.itamagent.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.itammobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.jansuraksha.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.jenkinagri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.jocatacdluat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.jocatauat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.leads.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.legal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.link.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.lms.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.locate.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.m3.connect.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.m3.info.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.manipalapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.maximus.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.meet-uat.aubank.in",
   "domain": "aubank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.meet.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mfreports.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-admin.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-admincug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "admin",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-api.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-apicug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-keycloak.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-keycloakcug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-logs.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-logscug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-so.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-socug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-strapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib-strapicug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api",
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mib.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mibcug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mlos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.mobilebanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.motoreportal.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.my.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.myvideobanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.nach.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.netbanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.netbankingcug.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.netbankingcug2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "netbanking"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.nexusagri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "nexus"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.nimbus-cdcbcc-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "cc-",
    "mb"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.nimbus-cdcbcc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "mb"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.nimbus-credit-card-dr.aubank.in",
   "domain": "aubank.in",
   "env": "dr",
   "sensitive": [
    "card",
    "mb"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.nimbus-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card",
    "mb"
   ],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.nps.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.obpmuatimpspub.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "imps"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.odr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.offers.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.oil-cug.aubank.in",
   "domain": "aubank.in",
   "env": "cug",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.oil-dev.aubank.in",
   "domain": "aubank.in",
   "env": "dev",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.oil.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.onboarding.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.osbhcm.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.osbuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.partner-personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.partners.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.personal-loan.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.pivc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.pl.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ppd0101mobile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ppd0101web.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ppdweb.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.pulse.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.pwa-cf-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.pwa-credit-card.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "card"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.quickloanpay.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "loan",
    "pay"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.rdservice.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.rekyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ekyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.retailwebuat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.retailwebuat2.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.rewardz.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.rlos.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.rlosservices.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.rms.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.router-ess.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.sa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.salary-account.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.savingsaccount.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.sbl-los-agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.sbltopup.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.scf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.sdk.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.secondf.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.secure.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.securefile.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.secureuag.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.service.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.servicesfdc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.sfdcapi.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "api"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.shakti.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.shaktibc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "ib"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.sourcing.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.sso.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "sso"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.swift.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.swiftdr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.swiftstby.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.transitncmc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.turn-videobanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.turn-videobankinguat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.twl.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.ubl.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.udanbio.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.udir.auuat.bank.in",
   "domain": "auuat.bank.in",
   "env": "uat",
   "sensitive": [],
   "exposure": "no-A",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.upiqr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.upiqrintent.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "upi"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.urva.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.v.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.var.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.vbsr.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.vdo.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.vender-portal-agri.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "portal"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.video-bank.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.videobanking.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.videobankinguat.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.videokyc.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [
    "kyc"
   ],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.visualization.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.viya.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.wa.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.webcast.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.welcomeletter.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.welcomeonboard.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  },
  {
   "host": "www.wheels.aubank.in",
   "domain": "aubank.in",
   "env": "prod",
   "sensitive": [],
   "exposure": "nxdomain",
   "ips": [],
   "hosting": "-",
   "vendor": "",
   "cname": "",
   "ports": [],
   "cpes": [],
   "behind_cdn": false
  }
 ],
 "vendors": [
  {
   "name": "Salesforce",
   "category": "Onboarding (PII)",
   "where": "ccapply, ccapply-nri, pl (prod+UAT)",
   "controls": "Guest-user config unverified",
   "weight": "critical",
   "note": "Same platform class as the Oct-2026 vehicle-loan data-leak incident."
  },
  {
   "name": "Adobe (AEM / Launch / Campaign)",
   "category": "CMS / Tags / Email",
   "where": "www, offers, connect",
   "controls": "Launch script without SRI",
   "weight": "high",
   "note": "Runs on every page incl. login; Magecart-style risk."
  },
  {
   "name": "UltraCash",
   "category": "Credit cards",
   "where": "creditcard.au.bank.in",
   "controls": "Vendor AWS account",
   "weight": "high",
   "note": "Card journeys in vendor cloud."
  },
  {
   "name": "F5 Distributed Cloud",
   "category": "API WAAP",
   "where": "api, apic, boardpac, eservices",
   "controls": "WAAP present",
   "weight": "positive",
   "note": "Protects main API front door."
  },
  {
   "name": "Cloudflare",
   "category": "DNS / CDN / WAF",
   "where": "106 hosts + authoritative DNS",
   "controls": "CDN + WAF",
   "weight": "positive",
   "note": "Single provider for DNS+edge = concentration."
  },
  {
   "name": "Imperva",
   "category": "WAF",
   "where": "forexcard",
   "controls": "WAF edge",
   "weight": "medium",
   "note": "Vendor-hosted forex card platform (Pure Commerce/EFTAPME)."
  },
  {
   "name": "Setu",
   "category": "BBPS / Bill pay",
   "where": "billpayuat.auuat",
   "controls": "Vendor ELB labelled prod",
   "weight": "medium",
   "note": "Check UAT->prod separation."
  },
  {
   "name": "AppsFlyer",
   "category": "Mobile attribution",
   "where": "app (prod+UAT)",
   "controls": "Vendor-managed CNAME",
   "weight": "medium",
   "note": "Deep-link domain on bank host."
  },
  {
   "name": "SingleInterface",
   "category": "Branch/ATM locator",
   "where": "locate",
   "controls": "Vendor-hosted page",
   "weight": "low",
   "note": "Largest archived URL footprint."
  },
  {
   "name": "Poshvine",
   "category": "Offers / rewards",
   "where": "offers",
   "controls": "SPA on bank host",
   "weight": "low",
   "note": "Vendor-built offers SPA."
  },
  {
   "name": "Netcore",
   "category": "Messaging",
   "where": "delivery.milestonebenefit",
   "controls": "-",
   "weight": "low",
   "note": "Customer messaging vendor."
  },
  {
   "name": "Microsoft 365",
   "category": "Email / Identity",
   "where": "SPF include + MS tokens",
   "controls": "DMARC reject",
   "weight": "medium",
   "note": "Corporate identity; phishing target."
  },
  {
   "name": "Trend Micro Email Security",
   "category": "Mail gateway",
   "where": "MX (both domains)",
   "controls": "Inbound filtering",
   "weight": "positive",
   "note": "All inbound mail transits vendor."
  },
  {
   "name": "Zoho / ZeptoMail",
   "category": "Email sending",
   "where": "SPF + mail CNAME",
   "controls": "DKIM selector present",
   "weight": "medium",
   "note": "Can send as the bank."
  },
  {
   "name": "Amazon SES + raw EC2 IPs",
   "category": "Email sending",
   "where": "aubank.in SPF",
   "controls": "Raw IPs in SPF",
   "weight": "high",
   "note": "Re-allocated EIP could pass SPF."
  },
  {
   "name": "WorkApps",
   "category": "Video banking / V-KYC",
   "where": "turn-videobanking",
   "controls": "-",
   "weight": "high",
   "note": "Handles identity docs + face data."
  },
  {
   "name": "Intellect Design Arena",
   "category": "Corporate banking / AI",
   "where": "iCashPro, Purple Fabric",
   "controls": "-",
   "weight": "medium",
   "note": "Strategic multi-product vendor."
  },
  {
   "name": "CleverTap / Firebase / Amplify",
   "category": "App SDKs",
   "where": "AU 0101 app",
   "controls": "Profiling+location",
   "weight": "medium",
   "note": "Reconcile with 'no data shared' claim."
  }
 ],
 "posture": [
  {
   "name": "DMARC enforced (p=reject)",
   "state": "pass",
   "detail": "p=reject; sp=reject on both domains",
   "weight": "high"
  },
  {
   "name": "DNSSEC signed",
   "state": "pass",
   "detail": "DNSKEY+DS present on both domains",
   "weight": "high"
  },
  {
   "name": "MTA-STS policy",
   "state": "fail",
   "detail": "No _mta-sts record on either domain -> SMTP downgrade risk",
   "weight": "high"
  },
  {
   "name": "TLS-RPT reporting",
   "state": "fail",
   "detail": "No _smtp._tls record -> no mail-TLS failure telemetry",
   "weight": "med"
  },
  {
   "name": "SPF within 10-lookup limit",
   "state": "warn",
   "detail": "au.bank.in at exactly 10/10 -> one more include breaks SPF",
   "weight": "high"
  },
  {
   "name": "SPF without raw cloud IPs",
   "state": "warn",
   "detail": "aubank.in SPF authorises raw AWS EC2 IPs",
   "weight": "high"
  },
  {
   "name": "BIMI on primary domain",
   "state": "warn",
   "detail": "Present on aubank.in, missing on new au.bank.in",
   "weight": "low"
  },
  {
   "name": "CAA issuer restriction",
   "state": "warn",
   "detail": "Present on aubank.in; verify on au.bank.in",
   "weight": "low"
  },
  {
   "name": "Registry lock",
   "state": "pass",
   "detail": "aubank.in locked (delete/transfer/update prohibited)",
   "weight": "med"
  }
 ],
 "funnel": {
  "raw": 107,
  "filtered": 34,
  "confirmed_takeover": 0,
  "salesforce_verify": 6,
  "legacy_hygiene": 28
 },
 "findings": [
  {
   "id": "F1",
   "title": "Third-party SaaS data-leak incident (Salesforce-hosted vehicle-loan onboarding)",
   "workstream": "F",
   "category": "Threat intel",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.6,
    "X": 0.7,
    "E": 1.0,
    "C": 1.0,
    "B": 1.0,
    "K": 0.95
   },
   "risk": 77.0,
   "severity": "critical",
   "evidence": "NSE clarification 02-Nov-2026 + ET report + ransomware.live (ScarlettGroup 29-Oct-2026). ~28.5 lakh customers onboarded via the platform.",
   "action": "Corroborated lead -> confirmed via regulatory filing. Review all Salesforce Experience Cloud sites (ccapply, pl, UAT) for the same exposure."
  },
  {
   "id": "E1",
   "title": "MTA-STS missing on both domains",
   "workstream": "E",
   "category": "Email security",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.5,
    "X": 0.5,
    "E": 1.0,
    "C": 0.8,
    "B": 0.8,
    "K": 1.0
   },
   "risk": 67.5,
   "severity": "critical",
   "evidence": "DoH: no _mta-sts TXT and no policy record on au.bank.in or aubank.in.",
   "action": "Publish an MTA-STS policy in enforce mode + TLS-RPT. Low effort, closes an SMTP TLS-downgrade / MITM path."
  },
  {
   "id": "E4",
   "title": "aubank.in SPF authorises raw AWS EC2 IPs",
   "workstream": "E",
   "category": "Email security",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.5,
    "X": 0.6,
    "E": 1.0,
    "C": 0.8,
    "B": 0.9,
    "K": 0.9
   },
   "risk": 64.3,
   "severity": "critical",
   "evidence": "DoH TXT: ip4:52.8.140.255, 35.169.47.31, 18.217.82.134, 54.164.132.26 ... in SPF.",
   "action": "A released/re-allocated Elastic IP could pass SPF as the bank; DMARC passes on SPF-or-DKIM so p=reject does not stop it. Replace raw IPs with vendor includes."
  },
  {
   "id": "E3",
   "title": "SPF on au.bank.in at the 10-lookup RFC limit",
   "workstream": "E",
   "category": "Email security",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.4,
    "X": 0.4,
    "E": 0.7,
    "C": 0.8,
    "B": 0.9,
    "K": 1.0
   },
   "risk": 57.0,
   "severity": "high",
   "evidence": "Computed from live TXT (spf_count.py): exactly 10 DNS-lookup mechanisms.",
   "action": "Flatten includes now; one more vendor include -> SPF permerror -> mail + DMARC alignment break."
  },
  {
   "id": "D1",
   "title": "Third-party script without SRI on www",
   "workstream": "D",
   "category": "Supply chain",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.5,
    "X": 0.3,
    "E": 1.0,
    "C": 0.8,
    "B": 0.9,
    "K": 0.8
   },
   "risk": 50.0,
   "severity": "high",
   "evidence": "Archived HTML (02-Dec-2026): assets.adobedtm.com/.../launch-*.min.js loaded without integrity attribute.",
   "action": "Add SRI/CSP on login and payment pages; confirm on live pages (authorized)."
  },
  {
   "id": "A1",
   "title": "Undeclared UAT domain auuat.bank.in (shadow asset)",
   "workstream": "A",
   "category": "Asset discovery",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.4,
    "X": 0.4,
    "E": 0.7,
    "C": 0.5,
    "B": 0.7,
    "K": 0.95
   },
   "risk": 48.0,
   "severity": "high",
   "evidence": "RDAP registrant 'AU SMALL FINANCE BANK LIMITED'; 23 CT names incl. grafana, testcms, esbnpci, ckyc.",
   "action": "Add to authorized monitored inventory; non-prod often has weaker auth and realistic data."
  },
  {
   "id": "F2",
   "title": "Historical subdomain-takeover PoC on auinternal-uat.aubank.in",
   "workstream": "F",
   "category": "Threat intel",
   "confidence": "Confirmed (remediated)",
   "inputs": {
    "S": 0.6,
    "X": 0.4,
    "E": 0.2,
    "C": 0.5,
    "B": 0.6,
    "K": 0.9
   },
   "risk": 40.1,
   "severity": "medium",
   "evidence": "Wayback PoC pages Nov-2024..Feb-2025 + CT history; host NXDOMAIN today.",
   "action": "Evidence UAT DNS-decommissioning has failed before. Drives the hygiene programme."
  },
  {
   "id": "C3",
   "title": "Possible ManageEngine ADSelfService Plus internet-facing",
   "workstream": "C",
   "category": "Technology/CVE",
   "confidence": "Likely",
   "inputs": {
    "S": 0.7,
    "X": 0.6,
    "E": 1.0,
    "C": 0.8,
    "B": 0.8,
    "K": 0.5
   },
   "risk": 37.7,
   "severity": "medium",
   "evidence": "Host adselfsupport.au.bank.in + third-party login-URL path /m/mMFA. Version unknown.",
   "action": "Product family has KEV-listed CVEs (e.g. CVE-2021-40539). Authorized version check before any CVE is confirmed. No CVE claimed yet."
  },
  {
   "id": "D3",
   "title": "Mobile app SDK footprint vs Play 'no data shared'",
   "workstream": "D",
   "category": "Supply chain",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.3,
    "X": 0.2,
    "E": 0.7,
    "C": 0.8,
    "B": 0.7,
    "K": 0.8
   },
   "risk": 37.2,
   "severity": "medium",
   "evidence": "Exodus v21.9.200: Adobe, Amplify, AppsFlyer, CleverTap (profiling+location), Firebase, Crashlytics; 66 permissions incl. SMS/contacts.",
   "action": "Reconcile SDK data flows with the Play data-safety declaration (DPDP relevance)."
  },
  {
   "id": "G1",
   "title": "Orphaned Cloudflare-for-SaaS CNAMEs on legacy domain",
   "workstream": "G",
   "category": "Attack surface",
   "confidence": "Confirmed",
   "inputs": {
    "S": 0.3,
    "X": 0.3,
    "E": 0.4,
    "C": 0.5,
    "B": 0.6,
    "K": 0.7
   },
   "risk": 26.6,
   "severity": "medium",
   "evidence": "28 hosts on aubank.in CNAME to <host>.cdn.cloudflare.net with no A record (dangling_refined.json).",
   "action": "DNS hygiene: remove stale records. Cloudflare generally blocks cross-account claims, so NOT a confirmed takeover."
  },
  {
   "id": "C1",
   "title": "DevOps/log tooling names in public DNS",
   "workstream": "C",
   "category": "Technology/CVE",
   "confidence": "Likely",
   "inputs": {
    "S": 0.5,
    "X": 0.4,
    "E": 0.7,
    "C": 0.5,
    "B": 0.7,
    "K": 0.5
   },
   "risk": 26.5,
   "severity": "medium",
   "evidence": "CT names: gitlab, jenkinagri, nexusagri, grafanaagri, jupikibana, ccblite-metabase, mib-keycloak, mib-strapi, wso2esb, weblogic.",
   "action": "Each has its own CVE feed. Authorized exposure + version check before any claim."
  },
  {
   "id": "B2",
   "title": "Possible token in archived API URL",
   "workstream": "B",
   "category": "Web/API intel",
   "confidence": "Lead",
   "inputs": {
    "S": 0.4,
    "X": 0.3,
    "E": 0.2,
    "C": 1.0,
    "B": 0.8,
    "K": 0.3
   },
   "risk": 13.8,
   "severity": "low",
   "evidence": "Wayback: aa.aubank.in/api/open/?r=ACC...&k=<long key> (2025-03-21, HTTP 200).",
   "action": "If an Account-Aggregator consent/statement link, token sits in a public archive. Ask owner to confirm TTL; request Internet Archive removal. Do NOT test the token."
  }
 ],
 "ws_names": {
  "A": "External asset discovery",
  "B": "Web & API intelligence",
  "C": "Technology & vulnerability",
  "D": "Supply chain & dependency",
  "E": "Third-party / email security",
  "F": "Threat intel & dark-web",
  "G": "Risk & remediation",
  "H": "AI/ML & explainability"
 }
};
