
## Endpoints
```
---
get:
```bash
curl --request GET \
  --url http://127.0.0.1:3000/
```
---
global:
```bash
curl --request GET \
  --url http://127.0.0.1:3000/global
```
---
pipes:
```bash
curl --request POST \
  --url http://127.0.0.1:3000/ \
  --header 'content-type: application/json' \
  --data '{
  "key": "123"
}'
```
---
response:
```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```
---

filters:
```bash
curl --request POST \
  --url http://127.0.0.1:3000/filters/errors \
  --header 'content-type: application/json' \
  --data '{
  "key": "123"
}'
```

response:
```json
{
  "statusCode": 401,
  "timestamp": "2025-10-06T01:14:30.849Z",
  "path": "/filters/errors"
}
```
---
Registering interceptors, middlewares pipes, guards and filters can happen in 3 ways:
- at bootstrap method in main.ts: work nice, but don't handle dependencies pretty well
- we can register it globally at app.module.ts: good for shared dependencies.
- at controller level

## Useful commands
lsoft:

```bash
sudo apt-get install lsof


sudo lsof -i :3000
